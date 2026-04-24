'use client';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SECTION_POSITIONS, COLORS } from '@/lib/constants';
import { certLevelColor } from '@/lib/utils';
import certsData from '@/data/certifications.json';
import { ExternalLink, Shield, Award } from 'lucide-react';

const Z = SECTION_POSITIONS.CERTIFICATIONS;

interface Cert {
  id: string; name: string; issuer: string; issueDate: string; expiryDate: string;
  credentialId: string; verifyUrl: string; category: string; level: string;
  description: string; skills: string[]; badgeColor: string;
}

function MedalMesh({ cert, position }: { cert: Cert; position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const rotRef = useRef(0);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    rotRef.current += delta * (hovered ? 0.5 : 0.2);
    groupRef.current.rotation.y = rotRef.current;
    groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.15;
  });

  const levelColor = certLevelColor(cert.level);

  return (
    <group position={position}>
      {/* Medal geometry */}
      <group
        ref={groupRef}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => setExpanded(!expanded)}
      >
        {/* Medal body (cylinder) */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.08, 32]} />
          <meshPhysicalMaterial
            color={cert.badgeColor}
            metalness={0.8}
            roughness={0.1}
            emissive={cert.badgeColor}
            emissiveIntensity={hovered ? 0.5 : 0.15}
          />
        </mesh>
        {/* Inner circle */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.02, 32]} />
          <meshPhysicalMaterial color="#1a1a1a" metalness={0.3} roughness={0.5} />
        </mesh>
        {/* Ribbon top */}
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[0.15, 0.7, 0.05]} />
          <meshPhysicalMaterial color={cert.badgeColor} metalness={0.6} roughness={0.2} />
        </mesh>
        {/* Star on ribbon */}
        <mesh position={[0, 0.9, 0.03]}>
          <icosahedronGeometry args={[0.08, 0]} />
          <meshPhysicalMaterial color={COLORS.starGold} emissive={COLORS.starGold} emissiveIntensity={0.8} />
        </mesh>
        {/* Point light for glow */}
        <pointLight color={cert.badgeColor} intensity={hovered ? 1 : 0.3} distance={2} />
      </group>

      {/* Always-visible label */}
      <Html transform position={[0, -0.8, 0]} center style={{ pointerEvents: 'none' }}>
        <div style={{ textAlign: 'center', maxWidth: 120 }}>
          <p style={{ fontSize: 9, fontWeight: 700, color: '#fff', textAlign: 'center', lineHeight: 1.3 }}>{cert.name}</p>
          <p style={{ fontSize: 8, color: cert.badgeColor, marginTop: 2 }}>{cert.issuer}</p>
        </div>
      </Html>

      {/* Expanded detail */}
      {expanded && (
        <Html transform position={[0, 2, 0]} center style={{ pointerEvents: 'all' }}>
          <div className="glass" style={{ width: 300, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <span style={{ fontSize: 9, padding: '2px 8px', borderRadius: 999, background: `${levelColor}22`, color: levelColor, fontWeight: 700, textTransform: 'uppercase' }}>
                  {cert.level}
                </span>
                <h3 style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginTop: 6, lineHeight: 1.3 }}>{cert.name}</h3>
                <p style={{ fontSize: 12, color: cert.badgeColor, fontWeight: 600, marginTop: 2 }}>{cert.issuer}</p>
              </div>
              <Award size={24} color={cert.badgeColor} />
            </div>
            <p style={{ fontSize: 11, color: '#aaa', lineHeight: 1.6, marginBottom: 12 }}>{cert.description}</p>
            <div style={{ display: 'flex', gap: 12, marginBottom: 12, fontSize: 10, color: '#666' }}>
              <div><span style={{ color: '#888' }}>Issued:</span> {cert.issueDate}</div>
              <div><span style={{ color: '#888' }}>Expires:</span> {cert.expiryDate}</div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 12 }}>
              {cert.skills.map((s) => (
                <span key={s} className="skill-badge" style={{ fontSize: 9 }}>{s}</span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={() => window.open(cert.verifyUrl, '_blank')}
                style={{ flex: 1, padding: '7px 0', borderRadius: 6, background: cert.badgeColor, border: 'none', color: '#fff', fontSize: 11, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}
              >
                <ExternalLink size={11} /> Verify Credential
              </button>
              <button
                onClick={() => setExpanded(false)}
                style={{ padding: '7px 12px', borderRadius: 6, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#888', fontSize: 11, cursor: 'pointer' }}
              >✕</button>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

export default function CertificationsSection() {
  const [filter, setFilter] = useState('All');
  const certs = certsData.certifications as Cert[];
  const categories = ['All', 'Cloud', 'Development', 'AI/ML', 'Database', 'DevOps'];
  const filtered = filter === 'All' ? certs : certs.filter((c) => c.category === filter);

  // Circular trophy room layout
  const getPosition = (index: number, total: number): [number, number, number] => {
    const angle = (index / total) * Math.PI * 2;
    const r = 4;
    return [Math.cos(angle) * r, Math.sin(angle * 0.5) * 0.5, Z + Math.sin(angle) * r * 0.5];
  };

  return (
    <group>
      {/* Section header */}
      <Html transform position={[0, 5, Z]} center>
        <div style={{ textAlign: 'center', pointerEvents: 'none' }}>
          <p style={{ fontSize: 10, color: COLORS.starGold, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 4 }}>06</p>
          <h2 style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #ffcc44, #ff8844)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Certifications
          </h2>
        </div>
      </Html>

      {/* Filter tabs */}
      <Html transform position={[0, 3.8, Z]} center>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '5px 12px',
                borderRadius: 999,
                fontSize: 10,
                fontWeight: 700,
                cursor: 'pointer',
                border: `1px solid ${filter === cat ? COLORS.starGold : 'rgba(255,255,255,0.15)'}`,
                background: filter === cat ? 'rgba(255,204,68,0.15)' : 'rgba(255,255,255,0.05)',
                color: filter === cat ? COLORS.starGold : '#888',
                transition: 'all 0.2s',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </Html>

      {/* Medal display */}
      {filtered.map((cert, i) => (
        <Float key={cert.id} speed={0.8 + i * 0.1} floatIntensity={0.2} rotationIntensity={0}>
          <MedalMesh cert={cert} position={getPosition(i, filtered.length)} />
        </Float>
      ))}

      {/* Count badge */}
      <Html transform position={[0, -4.5, Z]} center>
        <div className="glass px-4 py-2" style={{ display: 'flex', alignItems: 'center', gap: 8, pointerEvents: 'none' }}>
          <Shield size={14} color={COLORS.starGold} />
          <span style={{ fontSize: 12, color: '#ccc' }}>
            <span style={{ color: COLORS.starGold, fontWeight: 800 }}>{certs.length}</span> Professional Certifications
          </span>
        </div>
      </Html>
    </group>
  );
}
