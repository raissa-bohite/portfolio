import { getScrollProgress } from '@/lib/story/story-timeline';
import { prefersReducedMotion } from '@/scripts/motion';
import { whenPageReady } from '@/scripts/page-transition';
import { readCurrentTheme } from '@/scripts/theme';
import type { StoryContent } from './story-islands';
import type { StoryScene } from './story-scene';

const COMPACT_QUERY = '(max-width: 1023px), (pointer: coarse)';
const SCROLL_DAMPING = 7;
// Après une pause (onglet masqué), un pas de temps trop long ferait sauter l'animation
const MAXIMUM_FRAME_SECONDS = 0.05;
// En dessous d'environ 36 images par seconde sur un échantillon, la résolution baisse d'un cran
const SAMPLE_FRAMES = 45;
const SLOW_FRAME_MILLISECONDS = 28;

type NetworkNavigator = Navigator & { connection?: { saveData?: boolean } };

// L'image fixe suffit quand la 3D gênerait : mouvement réduit, économie de données ou WebGL absent
function canPlayScene(): boolean {
  if (prefersReducedMotion() || (navigator as NetworkNavigator).connection?.saveData) return false;
  return Boolean(window.WebGL2RenderingContext);
}

function setupPauseButton(section: HTMLElement, onToggle: (isPaused: boolean) => void): void {
  const button = section.querySelector<HTMLButtonElement>('[data-story-pause]');
  if (!button) return;
  button.addEventListener('click', () => {
    const isPaused = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(isPaused));
    onToggle(isPaused);
  });
}

function runScene(section: HTMLElement, stage: HTMLElement, canvas: HTMLCanvasElement, scene: StoryScene): void {
  let isVisible = false;
  let isPaused = false;
  let isContextLost = false;
  let frameId = 0;
  let previousTimestamp = 0;
  let idleSeconds = 0;
  let sampledFrames = 0;
  let sampledMilliseconds = 0;
  let canLowerResolution = true;
  const readProgress = (): number => getScrollProgress(section.getBoundingClientRect().top, section.offsetHeight, stage.clientHeight);
  let progress = readProgress();

  const adaptResolution = (frameMilliseconds: number): void => {
    if (!canLowerResolution) return;
    sampledFrames += 1;
    sampledMilliseconds += frameMilliseconds;
    if (sampledFrames < SAMPLE_FRAMES) return;
    if (sampledMilliseconds / sampledFrames > SLOW_FRAME_MILLISECONDS) canLowerResolution = scene.lowerResolution();
    sampledFrames = 0;
    sampledMilliseconds = 0;
  };

  const renderFrame = (timestamp: number): void => {
    adaptResolution(timestamp - previousTimestamp);
    const seconds = Math.min((timestamp - previousTimestamp) / 1000, MAXIMUM_FRAME_SECONDS);
    previousTimestamp = timestamp;
    if (!isPaused) idleSeconds += seconds;
    progress += (readProgress() - progress) * (1 - Math.exp(-SCROLL_DAMPING * seconds));
    scene.render(progress, idleSeconds);
    frameId = requestAnimationFrame(renderFrame);
  };
  // Aucune image calculée quand la scène est hors de l'écran : batterie et processeur préservés
  const updateLoop = (): void => {
    cancelAnimationFrame(frameId);
    if (!isVisible || isContextLost) return;
    previousTimestamp = performance.now();
    frameId = requestAnimationFrame(renderFrame);
  };

  new IntersectionObserver(([entry]) => {
    isVisible = entry?.isIntersecting ?? false;
    updateLoop();
  }).observe(section);
  new ResizeObserver(() => {
    scene.resize(stage.clientWidth, stage.clientHeight);
    // Le redimensionnement efface le canevas : une image immédiate évite un clignotement
    scene.render(progress, idleSeconds);
  }).observe(stage);
  new MutationObserver(() => scene.setTheme(readCurrentTheme())).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  setupPauseButton(section, (paused) => (isPaused = paused));

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    isContextLost = true;
    section.removeAttribute('data-story-live');
    updateLoop();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    isContextLost = false;
    section.setAttribute('data-story-live', '');
    updateLoop();
  });

  scene.resize(stage.clientWidth, stage.clientHeight);
  scene.render(progress, idleSeconds);
  section.setAttribute('data-story-live', '');
}

// Le repère de l'île en cours fonctionne aussi sans la 3D
function setupIslandNavigation(section: HTMLElement): void {
  const links = Array.from(section.querySelectorAll<HTMLAnchorElement>('[data-story-stop]'));
  const markCurrent = (islandId: string | undefined): void => {
    for (const link of links) {
      if (link.dataset['storyStop'] === islandId) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    }
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) markCurrent((entry.target as HTMLElement).dataset['storyIsland']);
    },
    // Une ligne au milieu de l'écran : un seul chapitre peut la croiser
    { rootMargin: '-50% 0px -50% 0px' }
  );
  for (const chapter of section.querySelectorAll('[data-story-island]')) observer.observe(chapter);
}

function readContent(section: HTMLElement): StoryContent {
  return {
    greeting: section.dataset['storyGreeting'] ?? '',
    projectImageUrls: (section.dataset['storyImages'] ?? '').split(' ').filter(Boolean)
  };
}

export async function setupStoryVoyage(section: HTMLElement): Promise<void> {
  setupIslandNavigation(section);
  const stage = section.querySelector<HTMLElement>('[data-story-stage]');
  const canvas = section.querySelector<HTMLCanvasElement>('[data-story-canvas]');
  if (!stage || !canvas || !canPlayScene()) return;
  await whenPageReady();
  try {
    // Three.js n'est téléchargé que par les appareils qui vont l'utiliser
    const { StoryScene } = await import('./story-scene');
    const scene = await StoryScene.create({
      canvas,
      theme: readCurrentTheme(),
      isCompact: window.matchMedia(COMPACT_QUERY).matches,
      content: readContent(section)
    });
    runScene(section, stage, canvas, scene);
  } catch (error) {
    // L'image fixe reste en place : le récit se lit sans la 3D
    console.warn('3D story unavailable, static image kept', error);
  }
}
