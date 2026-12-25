import {
  Color,
  DirectionalLight,
  Fog,
  HemisphereLight,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
  type CanvasTexture
} from 'three';
import { BRIDGE_WORDS } from '@/lib/story/glyphs';
import { getStoryState, ISLAND_POSITIONS, islandIds, type IslandId } from '@/lib/story/story-timeline';
import type { Theme } from '@/scripts/theme';
import { Bridge } from './bridge';
import { createGlyphAtlas } from './glyph-blocks';
import { createClouds } from './scenery';
import { createStoryIslands, type StoryContent, type StoryIsland } from './story-islands';

const SUN_OFFSET = new Vector3(-8, 16, 11);
const MINIMUM_PIXEL_RATIO = 0.75;
const COMPACT_ASPECT = 0.85;
const COMPACT_WIDTH = 1024;

// Le fond est transparent : le ciel est un dégradé CSS, seul le brouillard doit s'accorder au thème
const atmospheres: Record<Theme, { fog: string; sky: string; ground: string; ambient: number; sun: number }> = {
  light: { fog: '#e6dcff', sky: '#ffffff', ground: '#cdbcf8', ambient: 2.3, sun: 1.9 },
  dark: { fog: '#1c1040', sky: '#b7a2ff', ground: '#2a1466', ambient: 2.3, sun: 2.1 }
};

export type StorySceneOptions = { canvas: HTMLCanvasElement; theme: Theme; isCompact: boolean; content: StoryContent };

export class StoryScene {
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(36, 1, 0.5, 120);
  private readonly hemisphere = new HemisphereLight();
  private readonly sun = new DirectionalLight('#fff3e8');
  private readonly fog = new Fog('#ffffff', 26, 62);
  private readonly target = new Vector3();
  private readonly islands: StoryIsland[];
  private readonly bridges: Bridge[];
  private distanceScale = 1;

  static async create(options: StorySceneOptions): Promise<StoryScene> {
    return new StoryScene(options, await createGlyphAtlas());
  }

  private constructor({ canvas, theme, isCompact, content }: StorySceneOptions, atlas: CanvasTexture) {
    const hasShadows = !isCompact;
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, isCompact ? 1.5 : 2));
    this.renderer.shadowMap.enabled = hasShadows;
    this.renderer.shadowMap.type = PCFShadowMap;

    this.islands = createStoryIslands({ ...content, atlas, hasShadows });
    this.bridges = BRIDGE_WORDS.map((word, index) => {
      const [from, to] = [islandIds[index], islandIds[index + 1]] as [IslandId, IslandId];
      return new Bridge(word, ISLAND_POSITIONS[from], ISLAND_POSITIONS[to], atlas);
    });
    this.scene.fog = this.fog;
    this.scene.add(
      ...this.islands.map((island) => island.group),
      ...this.bridges.map((bridge) => bridge.blocks.group),
      createClouds(isCompact ? 22 : 40),
      this.hemisphere,
      this.sun,
      this.sun.target
    );
    this.setupSun(hasShadows);
    this.setTheme(theme);
  }

  private setupSun(hasShadows: boolean): void {
    this.sun.castShadow = hasShadows;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.radius = 3;
    this.sun.shadow.normalBias = 0.04;
    Object.assign(this.sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 40 });
  }

  setTheme(theme: Theme): void {
    const atmosphere = atmospheres[theme];
    this.fog.color = new Color(atmosphere.fog);
    this.hemisphere.color.set(atmosphere.sky);
    this.hemisphere.groundColor.set(atmosphere.ground);
    this.hemisphere.intensity = atmosphere.ambient;
    this.sun.intensity = atmosphere.sun;
  }

  // Allège le rendu sur un appareil trop lent ; renvoie false quand la limite de netteté est atteinte
  lowerResolution(): boolean {
    const ratio = this.renderer.getPixelRatio();
    if (ratio <= MINIMUM_PIXEL_RATIO) return false;
    this.renderer.setPixelRatio(Math.max(MINIMUM_PIXEL_RATIO, ratio * 0.75));
    return true;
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
    this.islands.forEach((island, index) => {
      island.group.visible = state.visibleIslands[island.id];
      if (!island.group.visible) return;
      island.update(state, time);
      island.group.position.y = ISLAND_POSITIONS[island.id][1] + Math.sin(time * 0.6 + index) * 0.14;
    });
    this.bridges.forEach((bridge, index) => bridge.update(state.bridges[index] ?? 0, time));
    this.target.set(...state.camera.target);
    this.camera.position
      .set(...state.camera.position)
      .sub(this.target)
      .multiplyScalar(this.distanceScale)
      .add(this.target);
    this.camera.lookAt(this.target);
    // Le soleil suit le voyage : la carte d'ombres ne couvre que l'île regardée
    this.sun.target.position.copy(this.target);
    this.sun.position.copy(this.target).add(SUN_OFFSET);
    this.renderer.render(this.scene, this.camera);
  }
}
