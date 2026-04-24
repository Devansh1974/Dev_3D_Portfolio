'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SECTION_POSITIONS, COLORS } from '@/lib/constants';
import educationData from '@/data/education.json';
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';

const Z = SECTION_POSITIONS.EDUCATION;

function BuildingMesh() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.1;
  });
  return (
    <group ref={ref} position={[-3, 0, Z]}>
      {/* Main building body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 2.5, 1]} />
        <meshPhysicalMaterial color="#1a1a2e" metalness={0.3} roughness={0.4} emissive={COLORS.deepPurple} emissiveIntensity={0.05} />
      </mesh>
      {/* Roof triangle */}
      <mesh position={[0, 1.5, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[1, 0.8, 4]} />
        <meshPhysicalMaterial color="#2a1a3e" metalness={0.4} roughness={0.3} emissive={COLORS.deepPurple} emissiveIntensity={0.1} />
      </mesh>
      {/* Columns */}
      {[-0.5, 0, 0.5].map((x) => (
        <mesh key={x} position={[x, -0.5, 0.55]}>
          <cylinderGeometry args={[0.05, 0.05, 1.5, 8]} />
          <meshPhysicalMaterial color="#2a2a4e" metalness={0.5} roughness={0.2} />
        </mesh>
      ))}
      {/* Windows */}
      {[[-0.4, 0.4], [0.4, 0.4], [-0.4, -0.3], [0.4, -0.3]].map(([wx, wy], i) => (
        <mesh key={i} position={[wx, wy, 0.51]}>
          <boxGeometry args={[0.2, 0.25, 0.01]} />
          <meshBasicMaterial color={COLORS.electricIndigo} transparent opacity={0.7} />
        </mesh>
      ))}
      {/* Door */}
      <mesh position={[0, -0.85, 0.51]}>
        <boxGeometry args={[0.3, 0.5, 0.01]} />
        <meshBasicMaterial color="#0a0a1a" />
      </mesh>
      <pointLight color={COLORS.deepPurple} intensity={0.5} distance={5} />
    </group>
  );
}

function CGPARing({ cgpa }: { cgpa: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const value = parseFloat(cgpa.split('/')[0]);
  const max = parseFloat(cgpa.split('/')[1]);
  const pct = value / max;
  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.z -= delta * 0.3;
  });
  return (
    <group position={[-3, 0, Z]}>
      <mesh>
        <torusGeometry args={[2, 0.04, 8, 100]} />
        <meshBasicMaterial color="#1a1a1a" />
      </mesh>
      <mesh ref={meshRef}>
        <torusGeometry args={[2, 0.08, 8, Math.max(3, Math.round(100 * pct))]} />
        <meshBasicMaterial color={COLORS.deepPurple} />
      </mesh>
      <Html transform position={[0, 0, 0]} center style={{ pointerEvents: 'none' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#fff' }}>{cgpa}</div>
          <div style={{ fontSize: 9, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em' }}>CGPA</div>
        </div>
      </Html>
    </group>
  );
}

export default function EducationSection() {
  const edu = educationData.education[0];

  return (
    <group>
      <Html transform position={[0, 5, Z]} center>
        <div style={{ textAlign: 'center', pointerEvents: 'none' }}>
          <p style={{ fontSize: 10, color: COLORS.deepPurple, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 4 }}>08</p>
          <h2 style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #8844ff, #4444ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Education
          </h2>
        </div>
      </Html>

      <BuildingMesh />
      <CGPARing cgpa={edu.cgpa} />

      {/* Main education card */}
      <Float speed={1} floatIntensity={0.2} rotationIntensity={0.05}>
        <Html transform position={[3, 0.5, Z]} center>
          <div className="glass" style={{ width: 320, padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
              <GraduationCap size={28} color={COLORS.deepPurple} />
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{edu.institution}</h3>
                <p style={{ fontSize: 13, color: COLORS.deepPurple, fontWeight: 600 }}>{edu.degree} in {edu.field}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginBottom: 14, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#888' }}>
                <Calendar size={12} />{edu.startYear} — {edu.endYear}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#888' }}>
                <MapPin size={12} />{edu.location}
              </div>
            </div>

            {/* CGPA badge */}
            <div style={{ background: 'rgba(136,68,255,0.1)', border: '1px solid rgba(136,68,255,0.3)', borderRadius: 8, padding: '8px 12px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Award size={14} color={COLORS.deepPurple} />
              <span style={{ fontSize: 13, fontWeight: 800, color: COLORS.deepPurple }}>CGPA: {edu.cgpa}</span>
            </div>

            {/* Achievements */}
            <div style={{ marginBottom: 14 }}>
              <p style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Achievements</p>
              {edu.achievements.map((a) => (
                <div key={a} style={{ fontSize: 11, color: '#ccc', marginBottom: 4, paddingLeft: 8, borderLeft: `2px solid ${COLORS.deepPurple}`, lineHeight: 1.5 }}>
                  {a}
                </div>
              ))}
            </div>

            {/* Activities */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {edu.activities.map((act) => (
                <span key={act} className="skill-badge" style={{ fontSize: 9 }}>{act}</span>
              ))}
            </div>
          </div>
        </Html>
      </Float>

      {/* Relevant courses orbiting */}
      {edu.relevantCourses.map((course, i) => {
        const angle = (i / edu.relevantCourses.length) * Math.PI * 2;
        const r = 6;
        return (
          <Float key={course} speed={0.5 + i * 0.05} floatIntensity={0.15} rotationIntensity={0.05}>
            <Html transform position={[Math.cos(angle) * r - 3, Math.sin(angle) * r * 0.4, Z + Math.sin(angle) * r * 0.3]} center>
              <div className="skill-badge" style={{ fontSize: 9, background: 'rgba(136,68,255,0.15)', borderColor: 'rgba(136,68,255,0.3)', color: '#bb88ff', pointerEvents: 'none' }}>
                {course}
              </div>
            </Html>
          </Float>
        );
      })}
    </group>
  );
}
