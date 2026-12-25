import {
  BoxGeometry,
  BufferGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Mesh,
  MeshLambertMaterial,
  Object3D,
  PlaneGeometry
} from 'three';
import { createRandom } from '@/lib/story/island-layout';

export type Position = readonly [number, number, number];

export function createMesh(geometry: BufferGeometry, color: string, position: Position, hasShadows: boolean): Mesh {
  const mesh = new Mesh(geometry, new MeshLambertMaterial({ color, flatShading: true }));
  mesh.position.set(...position);
  mesh.castShadow = hasShadows;
  return mesh;
}

// Silhouette d'arbre de savane : tronc fin et feuillage en plateaux
export function createTree([x, y, z]: Position, scale: number, foliageColor: string, hasShadows: boolean): Group {
  const tree = new Group();
  const canopy = createMesh(new IcosahedronGeometry(1, 1), foliageColor, [0, 1.95, 0], hasShadows);
  canopy.scale.set(1.15, 0.42, 1.15);
  const crown = createMesh(new IcosahedronGeometry(0.7, 1), foliageColor, [0.25, 2.4, 0.1], hasShadows);
  crown.scale.set(1, 0.45, 1);
  tree.add(createMesh(new CylinderGeometry(0.09, 0.17, 1.8, 6), '#4a23a0', [0, 0.9, 0], hasShadows), canopy, crown);
  tree.position.set(x, y, z);
  tree.scale.setScalar(scale);
  return tree;
}

// Page bombée : un plan dont on relève la courbe près de la reliure
function createPageGeometry(direction: 1 | -1): PlaneGeometry {
  const geometry = new PlaneGeometry(1.7, 2.3, 10, 1);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(direction * 0.85, 0, 0);
  const positions = geometry.getAttribute('position');
  for (let index = 0; index < positions.count; index += 1) {
    const ratio = Math.abs(positions.getX(index)) / 1.7;
    positions.setY(index, Math.sin(Math.sqrt(ratio) * Math.PI) * 0.34 + 0.06);
  }
  geometry.computeVertexNormals();
  return geometry;
}

// Livre ouvert au sommet de l'île, incliné vers le visiteur
export function createOpenBook([x, y, z]: Position, hasShadows: boolean): Group {
  const book = new Group();
  book.add(createMesh(new BoxGeometry(3.6, 0.12, 2.5), '#f26a1b', [0, 0, 0], hasShadows));
  for (const direction of [1, -1] as const) {
    const page = createMesh(createPageGeometry(direction), '#ffffff', [0, 0, 0], hasShadows);
    (page.material as MeshLambertMaterial).side = DoubleSide;
    book.add(page);
    for (let line = 0; line < 5; line += 1) {
      const width = line === 4 ? 0.6 : 1;
      book.add(createMesh(new BoxGeometry(width, 0.02, 0.07), '#b9a4f5', [direction * 0.95, 0.38, -0.7 + line * 0.34], false));
    }
  }
  book.position.set(x, y, z);
  book.rotation.x = 0.42;
  return book;
}

// Nuages à facettes sous les îles : ils donnent l'altitude et la profondeur
export function createClouds(count: number): InstancedMesh {
  const random = createRandom(5);
  const puffsPerCloud = 4;
  const clouds = new InstancedMesh(
    new IcosahedronGeometry(1, 1),
    new MeshLambertMaterial({ color: '#ffffff', flatShading: true, transparent: true, opacity: 0.85 }),
    count * puffsPerCloud
  );
  const dummy = new Object3D();
  for (let cloud = 0; cloud < count; cloud += 1) {
    const x = -26 + random() * 76;
    const y = -9 - random() * 5;
    const z = 4 - random() * 124;
    for (let puff = 0; puff < puffsPerCloud; puff += 1) {
      const size = 1 + random() * 1.3;
      dummy.position.set(x + (puff - 1.5) * 1.6, y + random() * 0.5, z + random() * 1.2);
      dummy.scale.set(size * 1.25, size * 0.6, size);
      dummy.updateMatrix();
      clouds.setMatrixAt(cloud * puffsPerCloud + puff, dummy.matrix);
    }
  }
  return clouds;
}
