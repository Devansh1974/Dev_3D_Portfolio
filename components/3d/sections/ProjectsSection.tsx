'use client';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SECTION_POSITIONS, COLORS } from '@/lib/constants';
import { categoryColor, statusColor } from '@/lib/utils';
import projectsData from '@/data/projects.json';
import { ExternalLink, GitBranch, X as XIcon, Star } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Z = SECTION_POSITIONS.PROJECTS;

interface Project {
  id: string;
  title: string;
  tagline: string;
  fullDescription: string;
  thumbnail: string;
  liveUrl: string;
  githubUrl: string;
  techStack: string[];
  category: string;
  status: string;
  highlights: string[];
  metrics: string;
  year: string;
  featured: boolean;
}

function ProjectCard({
  project,
  position,
  index,
}: {
  project: Project;
  position: [number, number, number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const scaleRef = useRef(1);
  const accent = categoryColor(project.category);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const target = expanded ? 1.3 : hovered ? 1.1 : 1;
    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, target, 0.08);
    groupRef.current.scale.setScalar(scaleRef.current);
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Glass card mesh */}
      <mesh
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => setExpanded(!expanded)}
        castShadow
      >
        <boxGeometry args={[2.8, 1.9, 0.08]} />
        <meshPhysicalMaterial
          color={new THREE.Color(accent).multiplyScalar(0.15)}
          metalness={0.1}
          roughness={0.05}
          transmission={0.6}
          thickness={0.5}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Edge glow */}
      <mesh>
        <boxGeometry args={[2.85, 1.95, 0.06]} />
        <meshBasicMaterial color={accent} transparent opacity={hovered ? 0.3 : 0.1} wireframe />
      </mesh>

      {/* Card HTML content */}
      <Html transform center distanceFactor={8} style={{ pointerEvents: 'all' }}>
        <div
          style={{
            width: expanded ? 360 : 260,
            background: 'rgba(0,0,0,0.85)',
            border: `1px solid ${accent}44`,
            borderRadius: 12,
            padding: expanded ? 20 : 14,
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
          }}
          onClick={() => setExpanded(!expanded)}
        >
          {/* Top badges */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 999, background: `${accent}33`, color: accent, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {project.category}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: statusColor(project.status), boxShadow: `0 0 6px ${statusColor(project.status)}` }} />
              <span style={{ fontSize: 10, color: statusColor(project.status), fontWeight: 600 }}>{project.status}</span>
            </div>
          </div>

          {/* Title */}
          <h3 style={{ fontSize: expanded ? 18 : 15, fontWeight: 800, color: '#fff', marginBottom: 4, lineHeight: 1.2 }}>
            {project.featured && <Star size={12} style={{ display: 'inline', marginRight: 4, color: COLORS.starGold }} />}
            {project.title}
          </h3>
          <p style={{ fontSize: 11, color: '#888', marginBottom: 8, lineHeight: 1.5 }}>{project.tagline}</p>

          {/* Expanded content */}
          {expanded && (
            <>
              <p style={{ fontSize: 12, color: '#bbb', lineHeight: 1.7, marginBottom: 12 }}>{project.fullDescription}</p>
              <div style={{ marginBottom: 10 }}>
                <p style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Highlights</p>
                {project.highlights.map((h) => (
                  <div key={h} style={{ fontSize: 11, color: '#ccc', marginBottom: 3, paddingLeft: 8, borderLeft: `2px solid ${accent}` }}>
                    {h}
                  </div>
                ))}
              </div>
              {project.metrics && (
                <div style={{ background: `${accent}11`, border: `1px solid ${accent}33`, borderRadius: 8, padding: '8px 12px', marginBottom: 12 }}>
                  <p style={{ fontSize: 11, color: accent, fontWeight: 600 }}>📊 {project.metrics}</p>
                </div>
              )}
            </>
          )}

          {/* Tech stack */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: hovered || expanded ? 10 : 0 }}>
            {project.techStack.slice(0, expanded ? 99 : 3).map((tech) => (
              <span key={tech} className="skill-badge" style={{ fontSize: 9, padding: '2px 6px', background: 'rgba(255,255,255,0.06)' }}>
                {tech}
              </span>
            ))}
            {!expanded && project.techStack.length > 3 && (
              <span style={{ fontSize: 9, color: '#666' }}>+{project.techStack.length - 3} more</span>
            )}
          </div>

          {/* Action buttons */}
          {(hovered || expanded) && (
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button
                onClick={(e) => { e.stopPropagation(); window.open(project.liveUrl, '_blank'); }}
                style={{ flex: 1, padding: '6px 0', borderRadius: 6, background: accent, border: 'none', color: '#fff', fontSize: 11, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}
              >
                <ExternalLink size={11} /> Live Demo
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); window.open(project.githubUrl, '_blank'); }}
                style={{ flex: 1, padding: '6px 0', borderRadius: 6, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: 11, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}
              >
                <FaGithub /> GitHub
              </button>
              {expanded && (
                <button
                  onClick={(e) => { e.stopPropagation(); setExpanded(false); }}
                  style={{ padding: '6px 8px', borderRadius: 6, background: 'rgba(255,0,0,0.1)', border: '1px solid rgba(255,0,0,0.2)', color: '#ff4444', fontSize: 11, cursor: 'pointer' }}
                >
                  <XIcon size={11} />
                </button>
              )}
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Full Stack', 'Frontend', 'Backend', 'AI/ML', 'DevOps'];

  const filtered = filter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === filter);

  // Arc layout
  const getPosition = (index: number, total: number): [number, number, number] => {
    const angle = ((index - (total - 1) / 2) / Math.max(total - 1, 1)) * (Math.PI * 0.8);
    const r = total <= 3 ? 4 : 5.5;
    return [Math.sin(angle) * r, Math.cos(angle) * 0.5 - 0.5, Z - Math.cos(angle) * 1.5];
  };

  return (
    <group>
      {/* Section header */}
      <Html transform position={[0, 4.5, Z]} center>
        <div style={{ textAlign: 'center', pointerEvents: 'none' }}>
          <p style={{ fontSize: 10, color: COLORS.neonTeal, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 4 }}>03</p>
          <h2 style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #00ffcc, #4444ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Projects
          </h2>
        </div>
      </Html>

      {/* Filter bar */}
      <Html transform position={[0, 3.5, Z]} center>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '5px 14px',
                borderRadius: 999,
                fontSize: 11,
                fontWeight: 700,
                cursor: 'pointer',
                border: `1px solid ${filter === cat ? COLORS.neonTeal : 'rgba(255,255,255,0.15)'}`,
                background: filter === cat ? 'rgba(0,255,204,0.15)' : 'rgba(255,255,255,0.05)',
                color: filter === cat ? COLORS.neonTeal : '#888',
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

      {/* Project cards in arc */}
      {filtered.map((project, i) => (
        <Float key={project.id} speed={0.8 + i * 0.1} floatIntensity={0.15 + (i % 3) * 0.05} rotationIntensity={0.05}>
          <ProjectCard
            project={project}
            position={getPosition(i, filtered.length)}
            index={i}
          />
        </Float>
      ))}
    </group>
  );
}
