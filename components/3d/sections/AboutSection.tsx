'use client';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SECTION_POSITIONS, COLORS } from '@/lib/constants';
import profile from '@/data/profile.json';

const Z = SECTION_POSITIONS.ABOUT;

// Electron-like orbit sphere
function OrbitSphere({ radius, speed, offset, color, size = 0.08 }: {
  radius: number; speed: number; offset: number; color: string; size?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.y = Math.sin(t * 0.7) * radius * 0.5;
    ref.current.position.z = Z + Math.sin(t) * radius * 0.5;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshPhysicalMaterial color={color} emissive={color} emissiveIntensity={0.8} metalness={0.5} roughness={0.1} />
    </mesh>
  );
}

// Wireframe overlay for icosahedron hover
function IcosahedronMesh() {
  const ref = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const opacityRef = useRef(0);

  useFrame((_, delta) => {
    if (!ref.current || !wireRef.current) return;
    ref.current.rotation.x += delta * 0.15;
    ref.current.rotation.y += delta * 0.2;
    ref.current.rotation.z += delta * 0.05;
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, hovered ? 0.7 : 0, 0.08);
    (wireRef.current.material as THREE.MeshBasicMaterial).opacity = opacityRef.current;
  });

  return (
    <>
      <mesh
        ref={ref}
        position={[-3.5, 0, Z]}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <icosahedronGeometry args={[1.5, 1]} />
        <meshPhysicalMaterial
          color="#1a1a2e"
          metalness={0.3}
          roughness={0.4}
          transmission={0.1}
          emissive={COLORS.deepPurple}
          emissiveIntensity={0.05}
        />
      </mesh>
      <mesh ref={wireRef} position={[-3.5, 0, Z]}>
        <icosahedronGeometry args={[1.52, 1]} />
        <meshBasicMaterial
          color={COLORS.deepPurple}
          wireframe
          transparent
          opacity={0}
        />
      </mesh>
    </>
  );
}

export default function AboutSection() {
  return (
    <group>
      {/* Central icosahedron */}
      <IcosahedronMesh />

      {/* Electron orbits */}
      {[
        { radius: 2.2, speed: 0.6, offset: 0, color: COLORS.electricIndigo },
        { radius: 2.5, speed: 0.4, offset: 2.1, color: COLORS.deepPurple },
        { radius: 2.0, speed: 0.8, offset: 4.2, color: COLORS.neonTeal },
        { radius: 2.8, speed: 0.35, offset: 1.05, color: COLORS.starGold },
        { radius: 2.1, speed: 0.55, offset: 3.14, color: COLORS.warmAmber },
        { radius: 2.4, speed: 0.45, offset: 5.2, color: '#ff8844' },
        { radius: 1.9, speed: 0.7, offset: 0.7, color: '#44aaff' },
        { radius: 2.6, speed: 0.3, offset: 2.8, color: '#ff4488' },
      ].map((o, i) => (
        <OrbitSphere key={i} {...o} />
      ))}

      {/* Bio card */}
      <Float speed={1.2} floatIntensity={0.3} rotationIntensity={0.1}>
        <Html transform position={[2.5, 0.5, Z]} center>
          <div className="glass" style={{ width: 320, padding: '24px', maxHeight: 400, overflow: 'hidden' }}>
            <div style={{ marginBottom: 16 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 4 }}>
                Devansh Singh
              </h2>
              <p style={{ fontSize: 12, color: COLORS.neonTeal, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Full Stack Developer
              </p>
            </div>
            <p style={{ fontSize: 13, color: '#ccc', lineHeight: 1.7, marginBottom: 16 }}>
              {profile.bio}
            </p>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 12 }}>
              <p style={{ fontSize: 12, color: COLORS.electricIndigo, fontStyle: 'italic', fontWeight: 500 }}>
                &quot;{profile.philosophy}&quot;
              </p>
            </div>
          </div>
        </Html>
      </Float>

      {/* Quick fact cards */}
      {[
        { pos: [-5.5, 2.5, Z], icon: '📍', label: 'Location', value: 'India' },
        { pos: [-5.5, 0.8, Z], icon: '🎓', label: 'Pursuing', value: 'B.Tech CSE (2026)' },
        { pos: [-5.5, -0.8, Z], icon: '💼', label: 'Experience', value: '2+ Years' },
        { pos: [-5.5, -2.5, Z], icon: '🚀', label: 'Status', value: 'Open to Opportunities' },
      ].map(({ pos, icon, label, value }) => (
        <Float key={label} speed={1} floatIntensity={0.2} rotationIntensity={0.05}>
          <Html transform position={pos as [number, number, number]} center>
            <div className="glass px-3 py-2 flex items-center gap-3" style={{ minWidth: 180, fontSize: 12 }}>
              <span style={{ fontSize: 18 }}>{icon}</span>
              <div>
                <div style={{ color: '#888', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</div>
                <div style={{ color: '#fff', fontWeight: 600 }}>{value}</div>
              </div>
            </div>
          </Html>
        </Float>
      ))}

      {/* Interest tags */}
      {profile.interests.map((interest, i) => {
        const angle = (i / profile.interests.length) * Math.PI * 2;
        const r = 5.5;
        const x = Math.cos(angle) * r * 0.7;
        const y = Math.sin(angle) * 1.5;
        return (
          <Float key={interest} speed={0.8 + i * 0.1} floatIntensity={0.2} rotationIntensity={0.1}>
            <Html transform position={[x - 3.5, y + (i % 2 === 0 ? 3.5 : -3.5), Z]} center>
              <div
                className="skill-badge"
                style={{
                  background: `rgba(${i % 2 === 0 ? '68,68,255' : '136,68,255'},0.2)`,
                  borderColor: i % 2 === 0 ? 'rgba(68,68,255,0.5)' : 'rgba(136,68,255,0.5)',
                  color: i % 2 === 0 ? '#aaaaff' : '#cc88ff',
                  fontSize: 10,
                }}
              >
                {interest}
              </div>
            </Html>
          </Float>
        );
      })}

      {/* Section label */}
      <Html transform position={[0, 4, Z]} center>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 10, color: COLORS.deepPurple, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 4 }}>02</p>
          <h2 style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #8844ff, #4444ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            About Me
          </h2>
        </div>
      </Html>
    </group>
  );
}
