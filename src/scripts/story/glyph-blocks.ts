import {
  BoxGeometry,
  CanvasTexture,
  Color,
  DynamicDrawUsage,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Object3D,
  PlaneGeometry,
  type BufferGeometry
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { ATLAS_COLUMNS, ATLAS_GLYPHS, getGlyphIndex, getGlyphOffset } from '@/lib/story/glyphs';
import type { Placement } from '@/lib/story/island-layout';

const ATLAS_SIZE = 1024;
const GLYPH_FONT = "800 92px 'Bricolage Grotesque Variable', sans-serif";

export type GlyphFace = 'top' | 'front';

// Tous les caractères dans une seule texture : des centaines de blocs se dessinent en deux appels graphiques
export async function createGlyphAtlas(): Promise<CanvasTexture> {
  await document.fonts.load(GLYPH_FONT, 'Aß');
  const canvas = document.createElement('canvas');
  canvas.width = ATLAS_SIZE;
  canvas.height = ATLAS_SIZE;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('2D canvas is not available');
  const cellSize = ATLAS_SIZE / ATLAS_COLUMNS;
  context.fillStyle = '#000000';
  context.fillRect(0, 0, ATLAS_SIZE, ATLAS_SIZE);
  context.fillStyle = '#ffffff';
  context.font = GLYPH_FONT;
  context.textAlign = 'center';
  context.textBaseline = 'alphabetic';
  ATLAS_GLYPHS.forEach((glyph, index) => {
    const column = index % ATLAS_COLUMNS;
    const row = Math.floor(index / ATLAS_COLUMNS);
    context.fillText(glyph, (column + 0.5) * cellSize, (row + 0.75) * cellSize);
  });
  const texture = new CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
}

function createGlyphMaterial(atlas: CanvasTexture): MeshBasicMaterial {
  const material = new MeshBasicMaterial({ alphaMap: atlas, transparent: true, depthWrite: false });
  // Chaque instance lit sa propre case de la texture
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 glyphOffset;')
      .replace('#include <uv_vertex>', `#include <uv_vertex>\nvAlphaMapUv = vAlphaMapUv / ${ATLAS_COLUMNS.toFixed(1)} + glyphOffset;`);
  };
  return material;
}

function createGlyphGeometry(size: number, face: GlyphFace): BufferGeometry {
  const geometry = new PlaneGeometry(size * 0.86, size * 0.86);
  // Légèrement décollé de la face pour éviter le scintillement
  geometry.translate(0, 0, size / 2 + 0.012);
  if (face === 'top') geometry.rotateX(-Math.PI / 2);
  return geometry;
}

type GlyphBlocksOptions = {
  count: number;
  size: number;
  face: GlyphFace;
  atlas: CanvasTexture;
  hasShadows: boolean;
};

// Groupe de blocs gravés : les cubes et leurs caractères partagent les mêmes matrices
export class GlyphBlocks {
  readonly group = new Group();
  private readonly cubes: InstancedMesh;
  private readonly glyphs: InstancedMesh;
  private readonly offsets: InstancedBufferAttribute;
  private readonly currentGlyphs: string[];
  private readonly dummy = new Object3D();
  private readonly color = new Color();

  constructor({ count, size, face, atlas, hasShadows }: GlyphBlocksOptions) {
    const glyphGeometry = createGlyphGeometry(size, face);
    this.offsets = new InstancedBufferAttribute(new Float32Array(count * 2), 2);
    this.offsets.setUsage(DynamicDrawUsage);
    glyphGeometry.setAttribute('glyphOffset', this.offsets);
    this.currentGlyphs = new Array<string>(count).fill('');
    this.cubes = new InstancedMesh(new RoundedBoxGeometry(size, size, size, 2, size * 0.09), new MeshLambertMaterial(), count);
    this.glyphs = new InstancedMesh(glyphGeometry, createGlyphMaterial(atlas), count);
    this.cubes.instanceMatrix.setUsage(DynamicDrawUsage);
    this.glyphs.instanceMatrix = this.cubes.instanceMatrix;
    this.cubes.castShadow = hasShadows;
    this.cubes.receiveShadow = hasShadows;
    // Les blocs voyagent loin de leur position d'origine : la sphère englobante calculée au départ serait fausse
    this.cubes.frustumCulled = false;
    this.glyphs.frustumCulled = false;
    this.group.add(this.cubes, this.glyphs);
  }

  setPlacement(index: number, placement: Placement, scale = 1): void {
    this.dummy.position.set(placement.x, placement.y, placement.z);
    this.dummy.rotation.set(placement.rotationX, placement.rotationY, placement.rotationZ);
    this.dummy.scale.setScalar(scale);
    this.dummy.updateMatrix();
    this.cubes.setMatrixAt(index, this.dummy.matrix);
    this.cubes.instanceMatrix.needsUpdate = true;
  }

  setGlyph(index: number, glyph: string): void {
    if (this.currentGlyphs[index] === glyph) return;
    this.currentGlyphs[index] = glyph;
    const { u, v } = getGlyphOffset(getGlyphIndex(glyph));
    this.offsets.setXY(index, u, v);
    this.offsets.needsUpdate = true;
  }

  setColors(index: number, surface: string, ink: string): void {
    this.cubes.setColorAt(index, this.color.set(surface));
    this.glyphs.setColorAt(index, this.color.set(ink));
    if (this.cubes.instanceColor) this.cubes.instanceColor.needsUpdate = true;
    if (this.glyphs.instanceColor) this.glyphs.instanceColor.needsUpdate = true;
  }
}

// Colonnes sous les blocs : la masse suspendue de l'île
export function createColumns(columns: { x: number; z: number; top: number; depth: number }[], color: string, deepColor: string): InstancedMesh {
  const mesh = new InstancedMesh(new BoxGeometry(0.94, 1, 0.94), new MeshLambertMaterial(), columns.length);
  const dummy = new Object3D();
  const surface = new Color(color);
  const deep = new Color(deepColor);
  const mixed = new Color();
  const maxDepth = Math.max(...columns.map((column) => column.depth));
  columns.forEach((column, index) => {
    const height = column.top + column.depth;
    dummy.position.set(column.x, column.top - height / 2, column.z);
    dummy.scale.set(1, height, 1);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
    mesh.setColorAt(index, mixed.copy(surface).lerp(deep, column.depth / maxDepth));
  });
  return mesh;
}
