import {
  Quaternion,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  Euler,
  Float32BufferAttribute,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type XYZ = [number, number, number];
const ivory = "#ebe7de",
  navy = "#132b52",
  steel = "#a1b0c1",
  red = "#a7192d",
  ink = "#101b2c",
  white = "#fffdf7";

// Bake each instrument into a single vertex-coloured mesh, including its fittings.
function model() {
  const positions: number[] = [],
    normals: number[] = [],
    colors: number[] = [];
  function add(
    shape: BufferGeometry,
    hex: string,
    at: XYZ,
    rotation: XYZ = [0, 0, 0],
  ) {
    const color = new Color(hex);
    shape.applyQuaternion(
      new Quaternion().setFromEuler(new Euler(...rotation)),
    );
    shape.translate(...at);
    const { position, normal } = shape.attributes;
    const index = shape.index;
    for (let i = 0; i < (index?.count ?? position.count); i++) {
      const v = index ? index.getX(i) : i;
      positions.push(position.getX(v), position.getY(v), position.getZ(v));
      normals.push(normal.getX(v), normal.getY(v), normal.getZ(v));
      colors.push(color.r, color.g, color.b);
    }
    shape.dispose();
  }
  function box(at: XYZ, size: XYZ, r: number, color: string, rotation?: XYZ) {
    add(new RoundedBoxGeometry(...size, 2, r), color, at, rotation);
  }
  function cylinder(
    at: XYZ,
    r: number,
    h: number,
    color: string,
    rotation?: XYZ,
    base = r,
  ) {
    add(new CylinderGeometry(r, base, h, 32), color, at, rotation);
  }
  function tube(points: XYZ[], r: number, color: string) {
    const curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
    add(new TubeGeometry(curve, points.length * 6, r, 12), color, [0, 0, 0]);
  }
  function finish() {
    const mesh = new BufferGeometry();
    mesh.setAttribute("position", new Float32BufferAttribute(positions, 3));
    mesh.setAttribute("normal", new Float32BufferAttribute(normals, 3));
    mesh.setAttribute("color", new Float32BufferAttribute(colors, 3));
    return mesh;
  }
  return { add, box, cylinder, tube, finish };
}
const front: XYZ = [Math.PI / 2, 0, 0];
export function stethoscope() {
  const { add, box, cylinder, tube, finish } = model();
  for (const sign of [-1, 1]) {
    const x = (v: number) => sign * v - 0.19;
    tube(
      [
        [x(0.13), 0.71, 0],
        [x(0.31), 0.74, 0],
        [x(0.38), 0.62, 0],
        [x(0.33), 0.31, 0],
        [x(0.29), 0.23, 0],
      ],
      0.035,
      steel,
    );
    box([x(0.145), 0.708, 0], [0.165, 0.107, 0.116], 0.05, navy, [
      0,
      0,
      sign * 0.28,
    ]);
    tube(
      [
        [x(0.32), 0.3, 0],
        [x(0.24), 0.135, 0],
        [x(0.11), 0.05, 0],
        [x(0), 0.02, 0],
      ],
      0.058,
      red,
    );
  }
  tube(
    [
      [-0.19, 0.02, 0],
      [-0.19, -0.3, 0.04],
      [-0.08, -0.52, 0.1],
      [0.19, -0.57, 0.14],
      [0.42, -0.39, 0.16],
      [0.42, -0.08, 0.16],
      [0.37, 0.04, 0.16],
    ],
    0.057,
    red,
  );
  cylinder([-0.19, -0.035, 0.01], 0.075, 0.15, red);
  cylinder([0.37, 0.06, 0.16], 0.065, 0.19, steel);
  cylinder([0.37, 0.23, 0.17], 0.218, 0.12, navy, front, 0.18);
  cylinder([0.37, 0.23, 0.25], 0.21, 0.055, steel, front);
  add(new TorusGeometry(0.188, 0.026, 10, 40), ink, [0.37, 0.23, 0.289]);
  cylinder([0.37, 0.23, 0.284], 0.158, 0.02, ivory, front);
  cylinder([0.37, 0.23, 0.303], 0.07, 0.022, steel, front);
  return finish();
}
export function microscope() {
  const { box, cylinder, tube, finish } = model();
  box([0, -0.61, 0], [1.05, 0.14, 0.57], 0.06, navy);
  box([0, -0.55, 0], [1.02, 0.13, 0.56], 0.06, ivory);
  tube(
    [
      [0.2, -0.53, 0],
      [0.36, -0.23, 0],
      [0.36, 0.15, 0],
      [0.22, 0.39, 0],
      [-0.13, 0.4, 0],
    ],
    0.115,
    ivory,
  );
  box([-0.13, -0.237, 0.035], [0.78, 0.075, 0.43], 0.022, ink);
  box([-0.17, -0.19, 0.07], [0.39, 0.021, 0.19], 0.008, steel);
  cylinder([-0.16, -0.452, 0], 0.13, 0.09, navy);
  cylinder([-0.16, -0.39, 0], 0.09, 0.046, steel);
  for (const [z, r, color] of [
    [0.135, 0.162, navy],
    [0.215, 0.125, steel],
    [0.25, 0.075, navy],
  ] as const)
    cylinder([0.33, -0.105, z], r, 0.075, color, front);
  const tilt: XYZ = [0, 0, 0.42];
  cylinder([-0.252, 0.5, 0], 0.096, 0.42, navy, tilt);
  cylinder([-0.332, 0.684, 0], 0.124, 0.122, ink, tilt);
  cylinder([-0.35, 0.724, 0], 0.126, 0.023, steel, tilt);
  cylinder([-0.187, 0.344, 0], 0.14, 0.28, ivory, tilt);
  cylinder([-0.13, 0.19, 0], 0.122, 0.145, steel);
  cylinder([-0.13, 0.115, 0], 0.188, 0.07, navy);
  for (const i of [-1, 0, 1]) {
    const rot: XYZ = [0, 0, i * 0.41];
    cylinder(
      [-0.13 + i * 0.143, 0.009, 0.025],
      0.057,
      0.162,
      steel,
      rot,
      0.042,
    );
    cylinder(
      [-0.13 + i * 0.168, -0.054, 0.025],
      0.046,
      0.034,
      i === 0 ? red : ink,
      rot,
    );
  }
  return finish();
}
export function calendar() {
  const { add, box, cylinder, finish } = model();
  box([0, -0.015, -0.05], [1.12, 1, 0.2], 0.085, navy);
  box([0, 0, 0.027], [1.09, 0.95, 0.15], 0.065, white);
  box([0, 0.323, 0.044], [1.11, 0.303, 0.16], 0.055, red);
  for (const x of [-0.31, 0.31]) {
    cylinder([x, 0.375, 0.128], 0.065, 0.018, navy, front);
    add(
      new TorusGeometry(0.108, 0.029, 10, 28),
      steel,
      [x, 0.455, 0.051],
      [0, Math.PI / 2, 0],
    );
  }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.216,
        y = 0.05 - j * 0.18;
      if (i === 2 && j === 1) {
        cylinder([x, y, 0.121], 0.102, 0.035, red, front);
        box(
          [x - 0.031, y - 0.014, 0.147],
          [0.072, 0.022, 0.018],
          0.008,
          white,
          [0, 0, -0.76],
        );
        box(
          [x + 0.02, y, 0.147],
          [0.113, 0.022, 0.018],
          0.008,
          white,
          [0, 0, 0.86],
        );
      } else
        box(
          [x, y, 0.114],
          [0.112, 0.081, 0.026],
          0.012,
          j === 2 && i > 1 ? steel : navy,
        );
    }
  return finish();
}
