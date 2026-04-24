'use client';
import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SECTION_POSITIONS, COLORS } from '@/lib/constants';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Download, ChevronDown } from 'lucide-react';

const Z = SECTION_POSITIONS.HERO;

// Floating ring that rotates
function BackgroundRing({ radius, color, rotationSpeed, tiltX = 0, tiltZ = 0 }: {
  radius: number; color: string; rotationSpeed: number; tiltX?: number; tiltZ?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * rotationSpeed;
    ref.current.rotation.x += delta * rotationSpeed * 0.3;
  });
  return (
    <mesh ref={ref} position={[0, 0, Z]} rotation={[tiltX, 0, tiltZ]}>
      <torusGeometry args={[radius, 0.015, 8, 100]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

// Floating name display using HTML
function FloatingName({ visible }: { visible: boolean }) {
  return (
    <Html transform position={[0, 1.2, Z]} center>
      <div style={{
        textAlign: 'center',
        pointerEvents: 'none',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.8s ease',
      }}>
        <h1 style={{
          fontSize: 72,
          fontWeight: 900,
          letterSpacing: '-0.02em',
          lineHeight: 0.9,
          margin: 0,
          background: 'linear-gradient(135deg, #ffffff 0%, #aaaaff 50%, #ffffff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: 'none',
          filter: 'drop-shadow(0 0 30px rgba(68,68,255,0.5))',
        }}>
          DEVANSH<br />SINGH
        </h1>
      </div>
    </Html>
  );
}

// Action orb (GitHub / LinkedIn / Resume)
function ActionOrb({
  orbitRadius,
  orbitSpeed,
  orbitOffset,
  color,
  label,
  icon,
  onClick,
}: {
  orbitRadius: number;
  orbitSpeed: number;
  orbitOffset: number;
  color: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const scaleRef = useRef(1);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * orbitSpeed + orbitOffset;
    ref.current.position.x = Math.cos(t) * orbitRadius;
    ref.current.position.y = Math.sin(t * 0.5) * 0.8;
    ref.current.position.z = Z + Math.sin(t) * orbitRadius * 0.3;
    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, hovered ? 1.3 : 1, 0.1);
    ref.current.scale.setScalar(scaleRef.current);
  });

  return (
    <group ref={ref}>
      <mesh
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={onClick}
      >
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.8}
          roughness={0.1}
          emissive={color}
          emissiveIntensity={hovered ? 0.8 : 0.3}
        />
      </mesh>
      <Html transform center distanceFactor={4} style={{ pointerEvents: 'none' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: '#fff' }}>
          <div style={{ fontSize: 18 }}>{icon}</div>
          {hovered && (
            <span style={{ fontSize: 10, whiteSpace: 'nowrap', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', background: 'rgba(0,0,0,0.8)', padding: '2px 6px', borderRadius: 4 }}>
              {label}
            </span>
          )}
        </div>
      </Html>
    </group>
  );
}

// Particle field in hero
function HeroParticles() {
  const count = 200;
  const positions = useRef<Float32Array>(
    new Float32Array(
      Array.from({ length: count }, () => [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 12,
        Z + (Math.random() - 0.5) * 10,
      ]).flat()
    )
  );
  const geomRef = useRef<THREE.BufferGeometry>(null);

  useFrame((state) => {
    if (!geomRef.current) return;
    const pos = geomRef.current.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += 0.005 * Math.sin(state.clock.elapsedTime * 0.3 + i);
    }
    geomRef.current.attributes.position.needsUpdate = true;
  });

  return (
    <points>
      <bufferGeometry ref={geomRef}>
        <bufferAttribute attach="attributes-position" args={[positions.current, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#4444ff" transparent opacity={0.6} />
    </points>
  );
}

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 500);
    const t2 = setTimeout(() => setShowScroll(true), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <group>
      {/* Background rings */}
      <BackgroundRing radius={4} color={COLORS.electricIndigo} rotationSpeed={0.15} />
      <BackgroundRing radius={5.5} color={COLORS.deepPurple} rotationSpeed={-0.1} tiltX={Math.PI / 4} />
      <BackgroundRing radius={3.5} color={COLORS.neonTeal} rotationSpeed={0.08} tiltZ={Math.PI / 6} />
      <BackgroundRing radius={6.5} color="#222244" rotationSpeed={0.05} tiltX={Math.PI / 3} tiltZ={Math.PI / 5} />

      {/* Floating particles in hero */}
      <HeroParticles />

      {/* Central glow sphere */}
      <mesh position={[0, 0, Z]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshPhysicalMaterial
          color="#4444ff"
          emissive="#4444ff"
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* 3D Name (HTML-based, no font file needed) */}
      <FloatingName visible={visible} />

      {/* Floating badges */}
      {visible && (
        <>
          {/* Role badge */}
          <Float speed={1.5} floatIntensity={0.3} rotationIntensity={0.1}>
            <Html transform position={[0, -1.5, Z]} center>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 20px',
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(68,68,255,0.4)',
                borderRadius: 999,
              }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00ffcc', boxShadow: '0 0 8px #00ffcc' }} />
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.15em', color: '#fff', textTransform: 'uppercase' }}>
                  Full Stack Developer
                </span>
              </div>
            </Html>
          </Float>

          {/* Location */}
          <Float speed={1.2} floatIntensity={0.25} rotationIntensity={0.05}>
            <Html transform position={[-3.5, 0.5, Z]} center>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 999, fontSize: 12, color: '#aaa' }}>
                <span>📍</span> India
              </div>
            </Html>
          </Float>

          {/* Available badge */}
          <Float speed={1.8} floatIntensity={0.2} rotationIntensity={0.1}>
            <Html transform position={[3.5, 0.5, Z]} center>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: 'rgba(0,255,204,0.08)', border: '1px solid rgba(0,255,204,0.3)', borderRadius: 999, fontSize: 12 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00ffcc', boxShadow: '0 0 8px #00ffcc', animation: 'pulse-glow 2s infinite' }} />
                <span style={{ color: '#00ffcc', fontWeight: 600 }}>Open to opportunities</span>
              </div>
            </Html>
          </Float>

          {/* Stats row */}
          <Float speed={1} floatIntensity={0.15} rotationIntensity={0.05}>
            <Html transform position={[0, -2.8, Z]} center>
              <div style={{ display: 'flex', gap: 12 }}>
                {[['12+', 'Projects'], ['6+', 'Certifications'], ['2+', 'Yrs Exp']].map(([num, label]) => (
                  <div key={label} style={{
                    padding: '10px 14px',
                    textAlign: 'center',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 12,
                    minWidth: 70,
                  }}>
                    <div style={{ fontSize: 20, fontWeight: 800, background: 'linear-gradient(135deg,#4444ff,#00ffcc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{num}</div>
                    <div style={{ fontSize: 9, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 2 }}>{label}</div>
                  </div>
                ))}
              </div>
            </Html>
          </Float>
        </>
      )}

      {/* Action orbs */}
      {visible && (
        <>
          <ActionOrb
            orbitRadius={3}
            orbitSpeed={0.4}
            orbitOffset={0}
            color="#444"
            label="GitHub"
            icon={<FaGithub />}
            onClick={() => window.open('https://github.com/Devansh1974', '_blank')}
          />
          <ActionOrb
            orbitRadius={3}
            orbitSpeed={0.4}
            orbitOffset={2.094}
            color="#0077b5"
            label="LinkedIn"
            icon={<FaLinkedin />}
            onClick={() => window.open('https://www.linkedin.com/in/devanshsingh2006/', '_blank')}
          />
          <ActionOrb
            orbitRadius={3}
            orbitSpeed={0.4}
            orbitOffset={4.189}
            color="#4444ff"
            label="Resume"
            icon={<Download size={16} />}
            onClick={() => window.open('/resume.pdf', '_blank')}
          />
        </>
      )}

      {/* Scroll hint */}
      {showScroll && (
        <Html transform position={[0, -4.5, Z]} center style={{ pointerEvents: 'none' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: 0.8, pointerEvents: 'none' }}>
            <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.3em', color: '#fff', textTransform: 'uppercase', textShadow: '0 0 10px rgba(68,68,255,0.8)' }}>Scroll Down to Explore</span>
            <ChevronDown size={28} color="#fff" style={{ animation: 'float 2s ease-in-out infinite', filter: 'drop-shadow(0 0 8px rgba(68,68,255,0.8))' }} />
          </div>
        </Html>
      )}
    </group>
  );
}
