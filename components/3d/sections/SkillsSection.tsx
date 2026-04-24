'use client';
import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { SECTION_POSITIONS, COLORS } from '@/lib/constants';
import skillsData from '@/data/skills.json';

const Z = SECTION_POSITIONS.SKILLS;

interface Skill { name: string; level: number; yearsExp: number; icon: string; }
interface Category { name: string; color: string; skills: Skill[]; }

interface SkillNodeProps {
  skill: Skill;
  position: [number, number, number];
  color: string;
  categoryName: string;
}

function SkillNode({ skill, position, color, categoryName }: SkillNodeProps) {
  const ref = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const radius = (skill.level / 100) * 0.3 + 0.08;
  const emissiveRef = useRef(0);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const pulse = Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.1 + 0.9;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0] * 2) * 0.1;
    emissiveRef.current = THREE.MathUtils.lerp(
      emissiveRef.current,
      hovered ? 0.8 : (skill.level / 100) * 0.3,
      0.05
    );
    const mat = ref.current.material as THREE.MeshPhysicalMaterial;
    mat.emissiveIntensity = emissiveRef.current * pulse;
  });

  return (
    <group>
      <mesh
        ref={ref}
        position={position}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <sphereGeometry args={[radius, 16, 16]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          metalness={0.3}
          roughness={0.5}
          transparent
          opacity={0.85}
        />
      </mesh>
      {hovered && (
        <Html transform position={[position[0], position[1] + radius + 0.3, position[2]]} center>
          <div className="glass" style={{ padding: '10px 14px', minWidth: 140, pointerEvents: 'none' }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{skill.name}</div>
            <div style={{ fontSize: 10, color: '#888', marginBottom: 6 }}>{categoryName} • {skill.yearsExp}y exp</div>
            <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 4, height: 4, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${skill.level}%`, background: `linear-gradient(90deg, ${color}, ${color}88)`, borderRadius: 4 }} />
            </div>
            <div style={{ fontSize: 10, color, fontWeight: 700, marginTop: 2, textAlign: 'right' }}>{skill.level}%</div>
          </div>
        </Html>
      )}
    </group>
  );
}

function CategoryCenter({ name, color, position }: { name: string; color: string; position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.5;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });
  return (
    <group>
      <mesh ref={ref} position={position}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshPhysicalMaterial color={color} emissive={color} emissiveIntensity={0.6} metalness={0.5} roughness={0.2} />
      </mesh>
      <Html transform position={[position[0], position[1] + 0.6, position[2]]} center>
        <div style={{ fontSize: 11, fontWeight: 800, color, textTransform: 'uppercase', letterSpacing: '0.1em', textShadow: `0 0 10px ${color}`, whiteSpace: 'nowrap', pointerEvents: 'none' }}>
          {name}
        </div>
      </Html>
    </group>
  );
}

export default function SkillsSection() {
  const categories = skillsData.categories as Category[];

  // Position categories in a ring
  const categoryPositions = useMemo(() => {
    return categories.map((_, i) => {
      const angle = (i / categories.length) * Math.PI * 2;
      const r = 4;
      return [Math.cos(angle) * r, Math.sin(angle * 0.5) * 1, Z + Math.sin(angle) * r * 0.5] as [number, number, number];
    });
  }, [categories]);

  // Skill node positions around each category center
  const skillPositions = useMemo(() => {
    return categories.map((cat, ci) => {
      const cPos = categoryPositions[ci];
      return cat.skills.map((_, si) => {
        const angle = (si / cat.skills.length) * Math.PI * 2;
        const r = 1.4;
        return [
          cPos[0] + Math.cos(angle) * r,
          cPos[1] + Math.sin(angle) * r * 0.4,
          cPos[2] + Math.sin(angle) * r * 0.4,
        ] as [number, number, number];
      });
    });
  }, [categories, categoryPositions]);

  const totalSkills = categories.reduce((sum, c) => sum + c.skills.length, 0);

  return (
    <group>
      {/* Section header */}
      <Html transform position={[0, 5, Z]} center>
        <div style={{ textAlign: 'center', pointerEvents: 'none' }}>
          <p style={{ fontSize: 10, color: COLORS.electricIndigo, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 4 }}>04</p>
          <h2 style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #4444ff, #8844ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Skills
          </h2>
        </div>
      </Html>

      {/* Category centers and skill nodes */}
      {categories.map((cat, ci) => (
        <group key={cat.name}>
          <CategoryCenter name={cat.name} color={cat.color} position={categoryPositions[ci]} />

          {cat.skills.map((skill, si) => {
            const sPos = skillPositions[ci][si];
            return (
              <group key={skill.name}>
                {/* Edge line from category center to skill */}
                <Line
                  points={[categoryPositions[ci], sPos]}
                  color={cat.color}
                  lineWidth={Math.max(0.5, (skill.level / 100) * 2)}
                  transparent
                  opacity={0.3}
                />
                <SkillNode
                  skill={skill}
                  position={sPos}
                  color={cat.color}
                  categoryName={cat.name}
                />
              </group>
            );
          })}
        </group>
      ))}

      {/* Legend */}
      <Html transform position={[-7, -3.5, Z]} center>
        <div className="glass" style={{ padding: '16px 20px', minWidth: 220 }}>
          <p style={{ fontSize: 10, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>
            {totalSkills} technologies across {categories.length} categories
          </p>
          {categories.map((cat) => (
            <div key={cat.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: cat.color, boxShadow: `0 0 6px ${cat.color}`, flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: '#ccc' }}>{cat.name}</span>
              <span style={{ fontSize: 10, color: '#666', marginLeft: 'auto' }}>{cat.skills.length} skills</span>
            </div>
          ))}
        </div>
      </Html>
    </group>
  );
}
