'use client';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SECTION_POSITIONS, COLORS } from '@/lib/constants';
import blogsData from '@/data/blogs.json';
import { ExternalLink, Heart, Eye, Clock } from 'lucide-react';

const Z = SECTION_POSITIONS.BLOG;

const PLATFORM_COLORS: Record<string, string> = {
  'Dev.to': '#08090a',
  Medium: '#00ab6c',
  Hashnode: '#2962ff',
  Personal: '#4444ff',
};

function BlogCard({ blog, position, index }: {
  blog: typeof blogsData.blogs[0];
  position: [number, number, number];
  index: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const openRef = useRef(0);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Book open effect on hover
    openRef.current = THREE.MathUtils.lerp(openRef.current, hovered ? 1 : 0, 0.05);
    // Left page rotates open
    const leftPage = groupRef.current.children[0] as THREE.Mesh;
    if (leftPage) leftPage.rotation.y = -openRef.current * 0.3;
    // Floating
    groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + index) * 0.12;
  });

  const platformColor = PLATFORM_COLORS[blog.platform] || '#4444ff';

  return (
    <group ref={groupRef} position={position}>
      {/* Book left page */}
      <mesh
        position={[-0.75, 0, 0]}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => window.open(blog.url, '_blank')}
      >
        <boxGeometry args={[1.4, 1.9, 0.06]} />
        <meshPhysicalMaterial
          color="#1a1a1a"
          metalness={0.05}
          roughness={0.6}
          emissive={platformColor}
          emissiveIntensity={0.05}
        />
      </mesh>
      {/* Book right page */}
      <mesh
        position={[0.75, 0, 0]}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => window.open(blog.url, '_blank')}
      >
        <boxGeometry args={[1.4, 1.9, 0.06]} />
        <meshPhysicalMaterial
          color="#141414"
          metalness={0.05}
          roughness={0.6}
        />
      </mesh>
      {/* Spine */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.08, 1.9, 0.06]} />
        <meshPhysicalMaterial color={platformColor} emissive={platformColor} emissiveIntensity={0.3} />
      </mesh>

      <Html transform center distanceFactor={5} style={{ pointerEvents: 'all' }}>
        <div
          style={{ display: 'flex', gap: 0, cursor: 'pointer' }}
          onClick={() => window.open(blog.url, '_blank')}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Left page — cover */}
          <div style={{ width: 130, height: 180, background: '#111', padding: 12, borderRadius: '4px 0 0 4px', border: `1px solid ${platformColor}33`, borderRight: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 4, background: platformColor, color: '#fff', fontWeight: 700 }}>{blog.platform}</span>
              <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {blog.tags.slice(0, 2).map((t) => (
                  <span key={t} className="skill-badge" style={{ fontSize: 8, padding: '1px 4px' }}>{t}</span>
                ))}
              </div>
            </div>
            <div style={{ fontSize: 11, color: '#fff', fontWeight: 700, lineHeight: 1.4 }}>{blog.title}</div>
          </div>
          {/* Right page — stats */}
          <div style={{ width: 130, height: 180, background: '#0d0d0d', padding: 12, borderRadius: '0 4px 4px 0', border: `1px solid rgba(255,255,255,0.08)`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: 9, color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Stats</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#ccc' }}>
                  <Heart size={10} color="#ff4444" /> {blog.likes} likes
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#ccc' }}>
                  <Eye size={10} color="#4444ff" /> {blog.views} views
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#ccc' }}>
                  <Clock size={10} color="#888" /> {blog.readTime}
                </div>
              </div>
            </div>
            <div>
              <p style={{ fontSize: 9, color: '#666', marginBottom: 4 }}>{blog.publishDate}</p>
              {hovered && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, color: platformColor }}>
                  <ExternalLink size={10} /> Read article
                </div>
              )}
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
}

export default function BlogSection() {
  const blogs = blogsData.blogs;
  const getPosition = (i: number, total: number): [number, number, number] => {
    const angle = ((i - (total - 1) / 2) / Math.max(total - 1, 1)) * (Math.PI * 0.6);
    const r = 5;
    return [Math.sin(angle) * r, 0, Z - Math.cos(angle) * 2];
  };

  return (
    <group>
      <Html transform position={[0, 4.5, Z]} center>
        <div style={{ textAlign: 'center', pointerEvents: 'none' }}>
          <p style={{ fontSize: 10, color: COLORS.neonTeal, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 4 }}>09</p>
          <h2 style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #00ffcc, #4444ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Articles & Writing
          </h2>
        </div>
      </Html>

      {blogs.map((blog, i) => (
        <Float key={blog.title} speed={0.6 + i * 0.15} floatIntensity={0.1} rotationIntensity={0.05}>
          <BlogCard blog={blog} position={getPosition(i, blogs.length)} index={i} />
        </Float>
      ))}

      <Html transform position={[0, -4, Z]} center>
        <div className="glass px-4 py-2" style={{ pointerEvents: 'none' }}>
          <p style={{ fontSize: 12, color: '#888' }}>
            Hover to preview • Click to read
          </p>
        </div>
      </Html>
    </group>
  );
}
