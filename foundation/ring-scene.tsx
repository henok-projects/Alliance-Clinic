"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import {
  BufferGeometry,
  Color,
  MathUtils,
  Float32BufferAttribute,
  Vector3,
  DoubleSide,
  type Group,
  type Mesh,
} from "three";
import { stethoscope, microscope, calendar } from "./instruments";
import type { StageProps } from "./ring";

const segments = 360,
  sides = 24,
  turn = 2 * Math.PI;
function point(t: number) {
  const a = -1.87 - turn * t,
    x = 2.36 * Math.cos(a),
    y = 1.84 * Math.sin(a);
  return new Vector3(
    x * 0.92 - y * 0.39,
    x * 0.39 + y * 0.92 + 0.08,
    0.62 * Math.sin(2 * a + 0.5),
  );
}
// A flattened, rounded cross-section twists around the tangent of a closed curve.
function ribbon() {
  const positions: number[] = [],
    line: number[] = [],
    indices: number[] = [];
  for (let i = 0; i < segments; i++) {
    const t = i / segments,
      center = point(t);
    const tangent = point(t + 0.0001)
      .sub(point(t - 0.0001))
      .normalize();
    const normal = new Vector3(0, 0, 1).cross(tangent).normalize();
    const width = normal
      .clone()
      .applyAxisAngle(tangent, 1.18 * Math.sin(turn * t * 2 + 0.45) + 0.2);
    const depth = tangent.clone().cross(width);
    for (let j = 0; j < sides; j++) {
      const a = (turn * j) / sides;
      const round = (n: number) => Math.sign(n) * Math.pow(Math.abs(n), 0.54);
      const p = center
        .clone()
        .addScaledVector(width, 0.258 * round(Math.cos(a)))
        .addScaledVector(depth, 0.052 * round(Math.sin(a)));
      positions.push(...p.toArray());
      line.push(...p.lerp(center, 0.95).toArray());
      const b = i * sides + j,
        c = i * sides + ((j + 1) % sides),
        d = (b + sides) % (segments * sides),
        e = (c + sides) % (segments * sides);
      indices.push(b, c, d, d, c, e);
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.morphAttributes.position = [new Float32BufferAttribute(line, 3)];
  geo.setAttribute(
    "color",
    new Float32BufferAttribute(new Float32Array(positions.length), 3),
  );
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
// Start and finish on the poster colours. Trace the satin over a lighter
// silhouette so the complete ring never disappears during the handoff.
const blue = new Color("#183B84"),
  muted = new Color("#93a9cf");
function trace(geometry: BufferGeometry, t: number) {
  const color = geometry.getAttribute("color");
  const fade = MathUtils.smoothstep(t, 0, 0.13);
  for (let i = 0; i < segments; i++) {
    const weight = fade * MathUtils.smoothstep(i / segments - t, 0, 0.045);
    const r = MathUtils.lerp(blue.r, muted.r, weight),
      g = MathUtils.lerp(blue.g, muted.g, weight),
      b = MathUtils.lerp(blue.b, muted.b, weight);
    for (let j = 0; j < sides; j++) color.setXYZ(i * sides + j, r, g, b);
  }
  color.needsUpdate = true;
}
function Sculpture({ host, onFail }: StageProps) {
  const geometry = useMemo(ribbon, []),
    instruments = useMemo(() => [stethoscope(), microscope(), calendar()], []);
  const band = useRef<Mesh>(null),
    root = useRef<Group>(null),
    models = useRef<Group>(null),
    dot = useRef<Mesh>(null);
  const { camera, size, gl, invalidate } = useThree();
  const anim = useRef({
    start: 0,
    duration: 4000,
    queued: false,
    lastTrace: -1,
    visible: false,
    scroll: 0,
    x: 0,
    y: 0,
  });
  useEffect(() => {
    camera.zoom = size.width / 5.85;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);
  useEffect(() => {
    const a = anim.current,
      hero = host.closest<HTMLElement>("[data-ring-hero]")!,
      target = document.querySelector<HTMLElement>("[data-visit-path] li")!,
      path = host.querySelector("path")!;
    function begin() {
      a.start = performance.now();
      a.duration = Number(host.dataset.duration || 4000);
      a.lastTrace = -1;
      a.queued = false;
      invalidate();
    }
    function replay() {
      a.queued = true;
      if (a.scroll < 0.04) begin();
    }
    function update() {
      const rect = host.getBoundingClientRect();
      a.visible = rect.bottom > 0 && rect.top < innerHeight && !document.hidden;
      if (!a.visible) return;
      const travel = Math.max(0, -hero.getBoundingClientRect().top - 40);
      const progress = Math.max(
        0,
        Math.min(
          1,
          Math.min(travel, rect.height * 0.68 - rect.top) /
            (rect.height * 0.84),
        ),
      );
      a.scroll = Math.min(1, progress * 1.25);
      if (a.queued && a.scroll < 0.04) begin();
      const dest = target.getBoundingClientRect(),
        x = dest.left + 24 - rect.left,
        y = dest.top - rect.top;
      const start = point(0),
        sx = (0.5 + start.x / 5.85) * rect.width,
        sy =
          (0.5 - start.y / 5.85) * rect.height -
          Math.max(0, progress - 0.8) * 5 * rect.height;
      const mid = rect.height + (y - rect.height) * 0.5;
      const narrow = innerWidth <= 760;
      path.setAttribute(
        "d",
        narrow
          ? `M${sx} ${sy} C${sx} ${rect.height + 42} ${x} ${rect.height - 18} ${x} ${rect.height + 70} V${y}`
          : `M${sx} ${sy} C${sx} ${mid} ${x} ${mid} ${x} ${y}`,
      );
      path.style.strokeDashoffset = String(1 - Math.min(1, a.scroll * 1.25));
      host.style.setProperty("--shadow", String(1 - a.scroll));
      invalidate();
    }
    function pointer(e: PointerEvent) {
      if (e.pointerType !== "mouse" || !a.visible || a.lastTrace < 1) return;
      a.x = (e.clientY / innerHeight - 0.5) * 0.16;
      a.y = (e.clientX / innerWidth - 0.5) * 0.22;
      invalidate();
    }
    a.start = Number(host.dataset.sweep || 0);
    a.duration = Number(host.dataset.duration || 4000);
    host.addEventListener("sweep", replay);
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    document.addEventListener("visibilitychange", update);
    window.addEventListener("pointermove", pointer);
    gl.domElement.addEventListener("webglcontextlost", onFail);
    return () => {
      host.removeEventListener("sweep", replay);
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pointermove", pointer);
      gl.domElement.removeEventListener("webglcontextlost", onFail);
      delete host.dataset.live;
      delete hero.dataset.step;
      geometry.dispose();
      instruments.forEach((mesh) => mesh.dispose());
    };
  }, [host, invalidate, gl, onFail, geometry, instruments]);
  useFrame(() => {
    const a = anim.current;
    if (!a.visible) return;
    // Share the poster timeline. A slow chunk must not start a second intro.
    const t = a.start
        ? Math.min(1, (performance.now() - a.start) / a.duration)
        : 1,
      u = a.scroll;
    const head = Math.max(a.lastTrace, t, MathUtils.smoothstep(u, 0, 0.65));
    if (head !== a.lastTrace) {
      trace(geometry, head);
      a.lastTrace = head;
    }
    const offset = Math.floor(u * segments);
    band.current!.morphTargetInfluences![0] = 1 - (1 - u) ** 2;
    geometry.setDrawRange(offset * sides * 6, (segments - offset) * sides * 6);
    const step = head >= 1 ? 0 : head < 0.34 ? 1 : head < 0.66 ? 2 : 3;
    host.parentElement!.dataset.step = String(step);
    root.current!.rotation.set(a.x * (1 - u), a.y * (1 - u), 0);
    dot.current!.visible = u < 1;
    dot.current!.scale.setScalar(
      (1 - u) *
        (1 + 0.22 * Math.sin(Math.PI * MathUtils.smoothstep(head, 0.89, 1))),
    );
    models.current!.children.forEach((m, i) => {
      const k = Math.max(0.001, 1 - u * 1.6);
      m.scale.setScalar(
        k *
          (1 +
            0.1 * Math.exp(-Math.pow((head - [0.19, 0.47, 0.77][i]) * 13, 2))),
      );
    });
    if (head < 1) invalidate();
  });
  return (
    <>
      <hemisphereLight args={["#fffaf5", "#dedff2", 1.65]} />
      <directionalLight position={[-4, 6, 5]} intensity={2.25} />
      <directionalLight position={[4, 3, -3]} intensity={2.8} />
      <directionalLight position={[2, -3, 4]} intensity={0.6} />
      <group ref={root}>
        <mesh
          ref={band}
          args={[geometry]}
          onAfterRender={() => {
            if (anim.current.lastTrace >= 0 && host.dataset.live === undefined) {
              host.dataset.live = "";
              host.dispatchEvent(new Event("ring-frame"));
            }
          }}
        >
          <meshStandardMaterial
            vertexColors
            roughness={0.39}
            metalness={0.32}
            side={DoubleSide}
          />
        </mesh>
        <group ref={models}>
          <mesh
            geometry={instruments[0]}
            position={point(0.19).add(new Vector3(0.14, 0.08, 0.51))}
            rotation={[0.14, -0.18, 0.22]}
          >
            <meshStandardMaterial
              vertexColors
              metalness={0.24}
              roughness={0.39}
            />
          </mesh>
          <mesh
            geometry={instruments[1]}
            position={point(0.47).add(new Vector3(0.03, -0.07, 0.48))}
            rotation={[0.18, -0.34, -0.06]}
          >
            <meshStandardMaterial
              vertexColors
              metalness={0.18}
              roughness={0.4}
            />
          </mesh>
          <mesh
            geometry={instruments[2]}
            position={point(0.77).add(new Vector3(-0.14, 0, 0.47))}
            rotation={[0.16, -0.32, -0.17]}
          >
            <meshStandardMaterial
              vertexColors
              metalness={0.1}
              roughness={0.46}
            />
          </mesh>
        </group>
        <mesh ref={dot} position={point(0).add(new Vector3(0, 0, 0.19))}>
          <sphereGeometry args={[0.132, 36, 24]} />
          <meshStandardMaterial color="#A7192D" roughness={0.37} />
        </mesh>
      </group>
    </>
  );
}
export function RingScene(props: StageProps) {
  return (
    <>
      <Canvas
        orthographic
        camera={{ position: [0, 0, 8], near: 0.1, far: 30 }}
        dpr={[1, 1.75]}
        frameloop="demand"
        gl={{ antialias: true, alpha: true }}
      >
        <Sculpture {...props} />
      </Canvas>
      <svg>
        <path
          fill="none"
          stroke="#183B84"
          strokeWidth="2"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
      </svg>
    </>
  );
}
