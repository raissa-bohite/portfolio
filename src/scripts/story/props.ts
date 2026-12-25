import {
  BoxGeometry,
  CylinderGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  TextureLoader,
  TorusGeometry,
  Vector2
} from 'three';
import { getStaggeredProgress, smoothstep } from '@/lib/story/story-timeline';
import { createMesh, type Position } from './scenery';

const CODE_LINE_COLORS = ['#c4b2ff', '#f58540', '#8be0c0', '#ffffff'];
// Lignes de code fictives : retrait et longueur, en part de la largeur de l'écran
const CODE_LINES = [
  [0, 0.42], [0.08, 0.6], [0.16, 0.36], [0.16, 0.54], [0.08, 0.28], [0, 0.18], [0, 0.5], [0.08, 0.44]
] as const;
const SCREEN_COLOR = '#1e0f45';

// Ordinateur dont le code s'écrit ligne à ligne
export class Laptop {
  readonly group = new Group();
  private readonly lines: Mesh[];

  constructor([x, y, z]: Position, hasShadows: boolean) {
    const lid = new Group();
    lid.add(createMesh(new BoxGeometry(5, 3.2, 0.16), '#cfc0fb', [0, 1.6, 0], hasShadows));
    lid.add(createMesh(new BoxGeometry(4.7, 2.9, 0.04), SCREEN_COLOR, [0, 1.6, 0.09], false));
    this.lines = CODE_LINES.map(([indent, length], index) => {
      const width = length * 4;
      const geometry = new BoxGeometry(width, 0.16, 0.03);
      // Origine à gauche : la ligne s'étire comme un texte que l'on tape
      geometry.translate(width / 2, 0, 0);
      const material = new MeshBasicMaterial({ color: CODE_LINE_COLORS[index % CODE_LINE_COLORS.length] ?? '#ffffff' });
      const line = new Mesh(geometry, material);
      line.position.set(-2 + indent * 4, 2.72 - index * 0.32, 0.13);
      lid.add(line);
      return line;
    });
    lid.rotation.x = -0.18;
    this.group.add(createMesh(new BoxGeometry(5, 0.18, 3), '#e9e2f8', [0, 0, 1.5], hasShadows), lid);
    this.group.add(createMesh(new BoxGeometry(4.3, 0.04, 1.4), '#a58cf0', [0, 0.1, 1.1], false));
    this.group.add(createMesh(new BoxGeometry(1.4, 0.04, 0.7), '#cfc0fb', [0, 0.1, 2.35], false));
    this.group.position.set(x, y, z);
  }

  update(progress: number): void {
    this.lines.forEach((line, index) => {
      line.scale.x = Math.max(0.001, getStaggeredProgress(progress, index / (this.lines.length - 1), 0.2));
    });
  }
}

const TROPHY_PROFILE = [[0, 0], [0.42, 0], [0.42, 0.14], [0.12, 0.24], [0.1, 0.62], [0.3, 0.78], [0.5, 1.12], [0.54, 1.5], [0.46, 1.5], [0.36, 1.1], [0, 0.86]] as const;

function createTrophy(color: string, plinthHeight: number, hasShadows: boolean): Group {
  const trophy = new Group();
  const cup = createMesh(new LatheGeometry(TROPHY_PROFILE.map(([x, y]) => new Vector2(x, y)), 14), color, [0, plinthHeight, 0], hasShadows);
  trophy.add(cup, createMesh(new BoxGeometry(1.5, plinthHeight, 1.3), '#4a23a0', [0, plinthHeight / 2, 0], hasShadows));
  for (const side of [-1, 1]) {
    trophy.add(createMesh(new TorusGeometry(0.24, 0.055, 6, 12), color, [side * 0.56, plinthHeight + 1.16, 0], hasShadows));
  }
  return trophy;
}

// Même ordre que la liste des distinctions : le troisième est le 4e prix, en lilas sur un socle plus bas
const TROPHIES = [
  { x: -3, color: '#f58540', plinth: 0.8 },
  { x: -1, color: '#f58540', plinth: 0.8 },
  { x: 1, color: '#c9b8fa', plinth: 0.45 },
  { x: 3, color: '#f58540', plinth: 0.8 }
];

export class TrophyRow {
  readonly group = new Group();
  private readonly trophies: Group[];

  constructor(z: number, hasShadows: boolean) {
    this.trophies = TROPHIES.map(({ x, color, plinth }) => {
      const trophy = createTrophy(color, plinth, hasShadows);
      trophy.position.set(x, 0, z);
      this.group.add(trophy);
      return trophy;
    });
  }

  update(progress: number): void {
    this.trophies.forEach((trophy, index) => {
      const appearance = smoothstep(getStaggeredProgress(progress, index / (this.trophies.length - 1)));
      trophy.visible = appearance > 0;
      trophy.scale.setScalar(Math.max(0.001, appearance));
      trophy.rotation.y = (1 - appearance) * Math.PI;
    });
  }
}

// Le projet principal au centre, les autres en éventail autour
const SCREEN_PLACES = [
  { x: 0, y: 3.9, z: 2.2, turn: 0, width: 5 },
  { x: -4.7, y: 5.5, z: 0.6, turn: 0.32, width: 3.7 },
  { x: 4.7, y: 5.5, z: 0.6, turn: -0.32, width: 3.7 },
  { x: -4.6, y: 2.3, z: 2.3, turn: 0.36, width: 3.5 },
  { x: 4.6, y: 2.3, z: 2.3, turn: -0.36, width: 3.5 }
] as const;
const SCREEN_RATIO = 0.625;

// Écrans flottants qui montrent les projets réels
export class ProjectScreens {
  readonly group = new Group();
  private readonly screens: Group[];
  private readonly materials: MeshBasicMaterial[] = [];
  private isLoading = false;

  constructor(private readonly imageUrls: readonly string[], hasShadows: boolean) {
    this.screens = SCREEN_PLACES.slice(0, imageUrls.length).map(({ x, y, z, turn, width }) => {
      const height = width * SCREEN_RATIO;
      const screen = new Group();
      const material = new MeshBasicMaterial({ color: '#cfc0fb' });
      const picture = new Mesh(new PlaneGeometry(width, height), material);
      picture.position.z = 0.09;
      screen.add(createMesh(new BoxGeometry(width + 0.24, height + 0.24, 0.16), '#36188a', [0, 0, 0], hasShadows), picture);
      screen.position.set(x, y, z);
      screen.rotation.y = turn;
      this.materials.push(material);
      this.group.add(screen);
      return screen;
    });
  }

  // Les images ne sont demandées qu'à l'approche de l'île
  load(): void {
    if (this.isLoading) return;
    this.isLoading = true;
    const loader = new TextureLoader();
    this.materials.forEach((material, index) => {
      const url = this.imageUrls[index];
      if (!url) return;
      loader.load(url, (texture) => {
        texture.colorSpace = SRGBColorSpace;
        texture.anisotropy = 4;
        material.map = texture;
        material.color.set('#ffffff');
        material.needsUpdate = true;
      });
    });
  }

  update(progress: number, time: number): void {
    this.screens.forEach((screen, index) => {
      const place = SCREEN_PLACES[index];
      if (!place) return;
      const appearance = smoothstep(getStaggeredProgress(progress, index / (SCREEN_PLACES.length - 1)));
      screen.visible = appearance > 0;
      screen.scale.setScalar(Math.max(0.001, appearance));
      screen.position.y = place.y - (1 - appearance) * 3 + Math.sin(time * 0.8 + index * 1.4) * 0.09;
    });
  }
}

// Grue qui pose le prochain bloc : le parcours est encore en construction
export class Crane {
  readonly group = new Group();
  private readonly arm = new Group();

  constructor([x, y, z]: Position, hasShadows: boolean) {
    for (const [offsetX, offsetZ] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]] as const) {
      this.group.add(createMesh(new CylinderGeometry(0.06, 0.06, 6, 5), '#4a23a0', [offsetX, 3, offsetZ], hasShadows));
    }
    for (let level = 0; level < 6; level += 1) {
      this.group.add(createMesh(new BoxGeometry(0.72, 0.07, 0.72), '#6d3fd6', [0, 0.5 + level, 0], hasShadows));
    }
    this.arm.position.y = 6.1;
    this.arm.add(
      createMesh(new BoxGeometry(7.4, 0.26, 0.3), '#f26a1b', [1.9, 0, 0], hasShadows),
      createMesh(new BoxGeometry(1, 0.8, 0.7), '#36188a', [-1.5, -0.3, 0], hasShadows),
      createMesh(new BoxGeometry(0.8, 0.7, 0.8), '#c9b8fa', [0, 0.3, 0], hasShadows),
      createMesh(new CylinderGeometry(0.025, 0.025, 2, 4), '#4a23a0', [4.9, -1.1, 0], false),
      createMesh(new BoxGeometry(1, 1, 1), '#f58540', [4.9, -2.5, 0], hasShadows)
    );
    this.group.add(this.arm);
    this.group.position.set(x, y, z);
  }

  update(time: number): void {
    this.arm.rotation.y = Math.sin(time * 0.35) * 0.4 + 0.1;
  }
}
