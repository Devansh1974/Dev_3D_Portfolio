'use client';
import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { SECTION_POSITIONS, COLORS } from '@/lib/constants';
import experienceData from '@/data/experience.json';

const Z = SECTION_POSITIONS.EXPERIENCE;

interface Experience {
  id: string;
  company: string;
  role: string;
  type: string;
  startDate: string;
  endDate: string;
  duration: string;
  location: string;
  description: string;
  techStack: string[];
  achievements: string[];
  color: string;
}

function ExperienceNode({
  exp,
  position,
  index,
}: {
  exp: Experience;
  position: [number, number, number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const scaleRef = useRef(1);
  const isCurrent = exp.endDate === 'Present';

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const target = expanded ? 1.25 : hovered ? 1.1 : 1;
    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, target, 0.08);
    groupRef.current.scale.setScalar(scaleRef.current);
    // Pulsing for current role
    if (isCurrent) {
      const pulse = Math.sin(state.clock.elapsedTime * 3) * 0.5 + 0.5;
      const mat = (groupRef.current.children[0] as THREE.Mesh)?.material as THREE.MeshPhysicalMaterial;
      if (mat) mat.emissiveIntensity = 0.1 + pulse * 0.2;
    }
  });

  const typeColor = exp.type === 'Full Time' ? COLORS.neonTeal : exp.type === 'Internship' ? COLORS.warmAmber : COLORS.deepPurple;

  return (
    <group ref={groupRef} position={position}>
      <mesh
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => setExpanded(!expanded)}
        castShadow
      >
        <boxGeometry args={[3, 0.1, 0.1]} />
        <meshPhysicalMaterial
          color={exp.color}
          emissive={exp.color}
          emissiveIntensity={isCurrent ? 0.2 : 0.05}
          metalness={0.5}
          roughness={0.3}
          transparent
          opacity={0.6}
        />
      </mesh>

      <Html transform center distanceFactor={8} style={{ pointerEvents: 'all' }}>
        <div
          style={{
            width: expanded ? 380 : 300,
            background: 'rgba(0,0,0,0.9)',
            border: `1px solid ${exp.color}44`,
            borderRadius: 12,
            padding: expanded ? 20 : 14,
            backdropFilter: 'blur(10px)',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}
          onClick={() => setExpanded(!expanded)}
        >
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                {isCurrent && <div style={{ width: 6, height: 6, borderRadius: '50%', background: COLORS.neonTeal, boxShadow: `0 0 8px ${COLORS.neonTeal}`, animation: 'pulse-glow 2s infinite' }} />}
                <span style={{ fontSize: 10, color: typeColor, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{exp.type}</span>
              </div>
              <h3 style={{ fontSize: expanded ? 16 : 14, fontWeight: 800, color: '#fff', marginBottom: 2 }}>{exp.role}</h3>
              <p style={{ fontSize: 12, color: exp.color, fontWeight: 600 }}>{exp.company}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: 10, color: '#666' }}>{exp.startDate} — {exp.endDate}</p>
              <p style={{ fontSize: 10, color: '#555' }}>{exp.duration}</p>
              <p style={{ fontSize: 10, color: '#555' }}>{exp.location}</p>
            </div>
          </div>

          <p style={{ fontSize: 12, color: '#bbb', lineHeight: 1.7, marginBottom: expanded ? 12 : 8 }}>
            {exp.description}
          </p>

          {expanded && (
            <>
              <div style={{ marginBottom: 12 }}>
                <p style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Key Achievements</p>
                {exp.achievements.map((a) => (
                  <div key={a} style={{ fontSize: 11, color: '#ccc', marginBottom: 4, paddingLeft: 8, borderLeft: `2px solid ${exp.color}`, lineHeight: 1.5 }}>
                    {a}
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Tech stack */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {exp.techStack.map((t) => (
              <span key={t} className="skill-badge" style={{ fontSize: 9, padding: '2px 6px' }}>{t}</span>
            ))}
          </div>
        </div>
      </Html>
    </group>
  );
}

export default function ExperienceSection() {
  const experiences = experienceData.experiences as Experience[];

  // Helix-like positions
  const positions = useMemo(() =>
    experiences.map((_, i): [number, number, number] => {
      const t = i / Math.max(experiences.length - 1, 1);
      return [
        Math.cos(t * Math.PI * 1.5) * 4,
        (t - 0.5) * -4,
        Z + Math.sin(t * Math.PI * 1.5) * 2,
      ];
    }), [experiences]);

  // Helix curve points
  const helixPoints = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      pts.push(new THREE.Vector3(
        Math.cos(t * Math.PI * 1.5) * 4,
        (t - 0.5) * -4,
        Z + Math.sin(t * Math.PI * 1.5) * 2
      ));
    }
    return pts;
  }, []);

  return (
    <group>
      {/* Section header */}
      <Html transform position={[0, 5, Z]} center>
        <div style={{ textAlign: 'center', pointerEvents: 'none' }}>
          <p style={{ fontSize: 10, color: COLORS.warmAmber, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 4 }}>05</p>
          <h2 style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #ffaa44, #ff8844)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Experience
          </h2>
        </div>
      </Html>

      {/* Helix line */}
      <Line points={helixPoints} color={COLORS.warmAmber} lineWidth={1} transparent opacity={0.2} />

      {/* Experience nodes */}
      {experiences.map((exp, i) => (
        <ExperienceNode key={exp.id} exp={exp} position={positions[i]} index={i} />
      ))}

      {/* Timeline labels */}
      {experiences.map((exp, i) => (
        <Html transform key={`label-${exp.id}`} position={[positions[i][0] + 2.5, positions[i][1], positions[i][2]]} center>
          <div style={{ fontSize: 10, color: '#555', whiteSpace: 'nowrap', pointerEvents: 'none' }}>
            {exp.startDate}
          </div>
        </Html>
      ))}
    </group>
  );
}
