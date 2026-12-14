"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const N = 6;
const GAP = 0.36;
const CYCLE = 14; // seconds for one scatter → recover loop

const C_INTACT = new THREE.Color("#5046e5");
const C_LOST = new THREE.Color("#ff7a3d");
const C_FOUND = new THREE.Color("#2fe6ff");

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

// deterministic pseudo-random so the layout is stable between renders
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Block = { home: THREE.Vector3; away: THREE.Vector3; lost: boolean; order: number; spin: number };

function Blocks({ animate }: { animate: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  const blocks = useMemo<Block[]>(() => {
    const rand = rng(7);
    const list: Block[] = [];
    const half = ((N - 1) * GAP) / 2;
    for (let x = 0; x < N; x++)
      for (let y = 0; y < N; y++)
        for (let z = 0; z < N; z++) {
          const home = new THREE.Vector3(x * GAP - half, y * GAP - half, z * GAP - half);
          const shell = x === 0 || y === 0 || z === 0 || x === N - 1 || y === N - 1 || z === N - 1;
          const lost = shell && rand() < 0.42;
          const dir = home.clone().normalize().add(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(0.9)).normalize();
          const away = home.clone().add(dir.multiplyScalar(1.1 + rand() * 1.9));
          list.push({ home, away, lost, order: rand(), spin: (rand() - 0.5) * 5 });
        }
    return list;
  }, []);

  useFrame((state, delta) => {
    const m = mesh.current;
    const g = group.current;
    if (!m || !g) return;

    const t = animate ? (state.clock.elapsedTime % CYCLE) / CYCLE : 0.7;
    // 0 – .08 hold scattered · .08 – .62 recover · .62 – .88 hold whole · .88 – 1 scatter
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      let k = 1; // 1 = home, 0 = scattered
      if (b.lost) {
        if (t < 0.62) k = smooth(clamp01((t - 0.08 - b.order * 0.4) / 0.14));
        else if (t > 0.88) k = 1 - smooth(clamp01((t - 0.88 - b.order * 0.05) / 0.07));
      }
      dummy.position.lerpVectors(b.away, b.home, k);
      dummy.rotation.set((1 - k) * b.spin, (1 - k) * b.spin * 0.7, 0);
      dummy.scale.setScalar(b.lost ? 0.62 + 0.38 * k : 1);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      if (b.lost) color.copy(C_LOST).lerp(C_FOUND, k);
      else color.copy(C_INTACT);
      m.setColorAt(i, color);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;

    if (animate) {
      g.rotation.y += delta * 0.16;
      const tx = 0.42 + state.pointer.y * -0.22;
      const tz = state.pointer.x * 0.16;
      g.rotation.x += (tx - g.rotation.x) * 0.05;
      g.rotation.z += (tz - g.rotation.z) * 0.05;
    }
  });

  return (
    <group ref={group} rotation={[0.42, 0.7, 0]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, blocks.length]}>
        <boxGeometry args={[0.29, 0.29, 0.29]} />
        <meshStandardMaterial roughness={0.32} metalness={0.25} />
      </instancedMesh>
    </group>
  );
}

export default function DataCube() {
  const [animate, setAnimate] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setAnimate(!mq.matches);
    apply();
    mq.addEventListener("change", apply);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (wrap.current) io.observe(wrap.current);
    return () => {
      mq.removeEventListener("change", apply);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 7.2], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
        frameloop={animate && visible ? "always" : "demand"}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[4, 6, 5]} intensity={3.2} />
        <directionalLight position={[-5, -2, -3]} intensity={2.6} color="#b07bff" />
        <pointLight position={[0, 0, 4]} intensity={14} color="#22d3ee" distance={9} />
        <Blocks animate={animate} />
      </Canvas>
    </div>
  );
}
