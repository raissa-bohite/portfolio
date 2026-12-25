import {
  Color,
  DirectionalLight,
  Fog,
  Group,
  HemisphereLight,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
  type CanvasTexture
} from 'three';
import { BRIDGE_WORD, CODE_GLYPHS } from '@/lib/story/glyphs';
import { getTerrainHeight } from '@/lib/story/island-layout';
import { getStaggeredProgress, getStoryState, smoothstep } from '@/lib/story/story-timeline';
import type { Theme } from '@/scripts/theme';
import { createGlyphAtlas, GlyphBlocks } from './glyph-blocks';
import { LetterIsland, WordBlocks } from './letter-island';
import { createClouds, createOpenBook, createTree } from './scenery';

const HILL_HEIGHT = 2.8;
const NEXT_ISLAND_POSITION = new Vector3(18, -1, -19);
const BRIDGE_START = new Vector3(7.6, -0.4, -4.6);
const COMPACT_ASPECT = 0.85;
const COMPACT_WIDTH = 1024;

// Le fond est transparent : le ciel est un dégradé CSS, seul le brouillard doit s'accorder au thème
const atmospheres: Record<Theme, { fog: string; sky: string; ground: string; ambient: number; sun: number }> = {
  light: { fog: '#e6dcff', sky: '#ffffff', ground: '#cdbcf8', ambient: 2.3, sun: 1.9 },
  dark: { fog: '#1c1040', sky: '#b7a2ff', ground: '#2a1466', ambient: 2.3, sun: 2.1 }
};

export type StorySceneOptions = { canvas: HTMLCanvasElement; theme: Theme; isCompact: boolean };

export class StoryScene {
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(36, 1, 0.5, 120);
  private readonly hemisphere = new HemisphereLight();
  private readonly sun = new DirectionalLight('#fff3e8');
  private readonly fog = new Fog('#ffffff', 26, 62);
  private readonly target = new Vector3();
  private readonly world = new Group();
  private readonly island: LetterIsland;
  private readonly word: WordBlocks;
  private readonly bridge: GlyphBlocks;
  private distanceScale = 1;

  static async create(options: StorySceneOptions): Promise<StoryScene> {
    return new StoryScene(options, await createGlyphAtlas());
  }

  private constructor({ canvas, theme, isCompact }: StorySceneOptions, atlas: CanvasTexture) {
    const hasShadows = !isCompact;
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, isCompact ? 1.5 : 2));
    this.renderer.shadowMap.enabled = hasShadows;
    this.renderer.shadowMap.type = PCFShadowMap;

    this.island = new LetterIsland({ radius: 7.4, hillHeight: HILL_HEIGHT, scatterRatio: 0.16, seed: 21, atlas, hasShadows });
    this.word = new WordBlocks(atlas, hasShadows);
    this.bridge = this.createBridge(atlas);
    const nextIsland = new LetterIsland({ radius: 5.4, hillHeight: 2.1, scatterRatio: 0, seed: 8, atlas, hasShadows: false, glyphs: CODE_GLYPHS });
    nextIsland.group.position.copy(NEXT_ISLAND_POSITION);

    this.world.add(
      this.island.group,
      this.word.blocks.group,
      createOpenBook([0, getTerrainHeight(0, -2, HILL_HEIGHT) + 0.62, -2], hasShadows),
      createTree([-5, 0, 0], 1.15, '#8b63ea', hasShadows),
      createTree([5, 0, -1], 1.35, '#6d3fd6', hasShadows),
      createTree([-4, 0, -4], 0.95, '#f58540', hasShadows)
    );
    this.scene.fog = this.fog;
    this.scene.add(this.world, nextIsland.group, this.bridge.group, createClouds(isCompact ? 9 : 15), this.hemisphere, this.sun);
    this.setupSun(hasShadows);
    this.setTheme(theme);
  }

  private setupSun(hasShadows: boolean): void {
    this.sun.position.set(-8, 16, 11);
    this.sun.castShadow = hasShadows;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.radius = 3;
    this.sun.shadow.normalBias = 0.04;
    Object.assign(this.sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 40 });
  }

  private createBridge(atlas: CanvasTexture): GlyphBlocks {
    const bridge = new GlyphBlocks({ count: BRIDGE_WORD.length, size: 1, face: 'top', atlas, hasShadows: false });
    [...BRIDGE_WORD].forEach((glyph, index) => {
      bridge.setGlyph(index, glyph);
      bridge.setColors(index, '#f58540', '#1e0f45');
    });
    return bridge;
  }

  setTheme(theme: Theme): void {
    const atmosphere = atmospheres[theme];
    this.fog.color = new Color(atmosphere.fog);
    this.hemisphere.color.set(atmosphere.sky);
    this.hemisphere.groundColor.set(atmosphere.ground);
    this.hemisphere.intensity = atmosphere.ambient;
    this.sun.intensity = atmosphere.sun;
  }

  resize(width: number, height: number): void {
    const aspect = width / height;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = aspect;
    // Le texte occupe la gauche sur grand écran et le haut sur petit écran : la scène se décale dans l'espace libre
    const isStacked = width < COMPACT_WIDTH;
    this.camera.setViewOffset(width, height, isStacked ? 0 : -width * 0.21, isStacked ? -height * 0.2 : 0, width, height);
    // Sur un écran étroit, la caméra recule pour garder toute l'île dans le cadre
    this.distanceScale = isStacked ? Math.max(1.1, (COMPACT_ASPECT / aspect) * 1.24) : Math.max(1.12, 1.9 / aspect);
    this.fog.near = 26 * this.distanceScale;
    this.fog.far = 62 * this.distanceScale;
  }

  render(progress: number, time: number): void {
    const state = getStoryState(progress);
    this.island.update(state.assembly, state.conversion, time);
    this.word.update(state.assembly, state.conversion, time);
    this.updateBridge(state.bridge, time);
    this.world.position.y = Math.sin(time * 0.6) * 0.14;
    this.target.set(...state.camera.target);
    this.camera.position
      .set(...state.camera.position)
      .sub(this.target)
      .multiplyScalar(this.distanceScale)
      .add(this.target);
    this.camera.lookAt(this.target);
    this.renderer.render(this.scene, this.camera);
  }

  private updateBridge(bridge: number, time: number): void {
    const lastIndex = BRIDGE_WORD.length - 1;
    [...BRIDGE_WORD].forEach((_, index) => {
      const rank = index / lastIndex;
      const appearance = smoothstep(getStaggeredProgress(bridge, rank));
      this.bridge.setPlacement(
        index,
        {
          x: BRIDGE_START.x + (NEXT_ISLAND_POSITION.x - 4.4 - BRIDGE_START.x) * rank,
          y: BRIDGE_START.y + (NEXT_ISLAND_POSITION.y - BRIDGE_START.y) * rank + Math.sin(rank * Math.PI) * 1.3 - (1 - appearance) * 3 + Math.sin(time + index) * 0.07,
          z: BRIDGE_START.z + (NEXT_ISLAND_POSITION.z + 4.4 - BRIDGE_START.z) * rank,
          rotationX: 0.35,
          rotationY: 0,
          rotationZ: 0
        },
        appearance
      );
    });
  }
}
