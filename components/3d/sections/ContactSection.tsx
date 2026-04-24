'use client';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SECTION_POSITIONS, COLORS } from '@/lib/constants';
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';
import { Mail, Download, Send, CheckCircle, AlertCircle } from 'lucide-react';

const Z = SECTION_POSITIONS.CONTACT;

// Accretion disk with shader-like gradient effect
function AccretionDisk() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * 0.3;
    ref.current.rotation.x = Math.PI / 2 + Math.sin(Date.now() * 0.0002) * 0.05;
  });

  return (
    <mesh ref={ref} position={[0, 0, Z]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[3.5, 0.8, 32, 128]} />
      <meshBasicMaterial
        color="#ff6600"
        transparent
        opacity={0.6}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Outer lensing ring
function LensingRing() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z -= delta * 0.1;
  });
  return (
    <mesh ref={ref} position={[0, 0, Z]} rotation={[Math.PI / 2.5, 0, 0]}>
      <torusGeometry args={[5, 0.15, 8, 100]} />
      <meshBasicMaterial color="#ff3300" transparent opacity={0.2} />
    </mesh>
  );
}

// Particle jets from poles
function ParticleJets() {
  const count = 60;
  const posRef = useRef<Float32Array>(
    new Float32Array(
      Array.from({ length: count }, (_, i) => {
        const t = (i / count) * 10;
        return [
          (Math.random() - 0.5) * 0.3,
          t + (Math.random() - 0.5) * 0.5,
          Z + (Math.random() - 0.5) * 0.3,
        ];
      }).flat()
    )
  );
  const geomRef = useRef<THREE.BufferGeometry>(null);

  useFrame((state) => {
    if (!geomRef.current) return;
    const pos = geomRef.current.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += 0.03;
      if (pos[i * 3 + 1] > 10) pos[i * 3 + 1] = 0;
    }
    geomRef.current.attributes.position.needsUpdate = true;
  });

  return (
    <points>
      <bufferGeometry ref={geomRef}>
        <bufferAttribute
          attach="attributes-position"
          args={[posRef.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#ffffff" transparent opacity={0.6} />
    </points>
  );
}

// Black hole center
function BlackHole() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    // Very subtle breathing
    ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02);
  });
  return (
    <>
      <mesh ref={ref} position={[0, 0, Z]}>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
      {/* Innermost glow ring */}
      <mesh position={[0, 0, Z]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.85, 0.1, 8, 64]} />
        <meshBasicMaterial color="#ff8800" transparent opacity={0.9} />
      </mesh>
    </>
  );
}

// Social planet orbiting black hole
function SocialPlanet({ angle, radius, speed, color, icon, label, url }: {
  angle: number; radius: number; speed: number; color: string; icon: React.ReactNode;
  label: string; url: string;
}) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const timeOffset = useRef(angle);

  useFrame((state, delta) => {
    if (!ref.current) return;
    timeOffset.current += delta * speed;
    ref.current.position.x = Math.cos(timeOffset.current) * radius;
    ref.current.position.y = Math.sin(timeOffset.current * 0.3) * 0.5;
    ref.current.position.z = Z + Math.sin(timeOffset.current) * radius * 0.3;
  });

  return (
    <group ref={ref}>
      <mesh
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => window.open(url, '_blank')}
      >
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshPhysicalMaterial color={color} emissive={color} emissiveIntensity={hovered ? 0.8 : 0.3} metalness={0.6} roughness={0.2} />
      </mesh>
      {/* Orbital ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.35, 0.01, 4, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </mesh>
      <Html transform center distanceFactor={3} style={{ pointerEvents: 'none' }}>
        <div style={{ color, fontSize: 14, marginBottom: 2 }}>{icon}</div>
        {hovered && (
          <div style={{ fontSize: 9, color: '#fff', background: 'rgba(0,0,0,0.8)', padding: '2px 6px', borderRadius: 4, whiteSpace: 'nowrap', marginTop: 4 }}>
            {label}
          </div>
        )}
      </Html>
    </group>
  );
}

// Contact form
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'Job Opportunity', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: 'Job Opportunity', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div style={{ textAlign: 'center', padding: '40px 20px' }}>
        <CheckCircle size={48} color="#00ffcc" style={{ marginBottom: 16 }} />
        <h3 style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 8 }}>Message Received!</h3>
        <p style={{ fontSize: 13, color: '#888', lineHeight: 1.6 }}>
          Your message has been launched into the void.<br />
          I&apos;ll get back to you across the universe soon.
        </p>
        <button onClick={() => setStatus('idle')} style={{ marginTop: 16, padding: '8px 20px', borderRadius: 8, background: 'rgba(0,255,204,0.1)', border: '1px solid rgba(0,255,204,0.3)', color: '#00ffcc', fontSize: 12, cursor: 'pointer' }}>
          Send another message
        </button>
      </div>
    );
  }

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 8,
    padding: '10px 14px',
    color: '#fff',
    fontSize: 13,
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s',
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <label style={{ fontSize: 10, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 4 }}>Name</label>
          <input
            style={inputStyle}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            required
          />
        </div>
        <div>
          <label style={{ fontSize: 10, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 4 }}>Email</label>
          <input
            type="email"
            style={inputStyle}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="your@email.com"
            required
          />
        </div>
      </div>
      <div>
        <label style={{ fontSize: 10, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 4 }}>Subject</label>
        <select
          style={{ ...inputStyle, cursor: 'pointer' }}
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
        >
          <option value="Job Opportunity">💼 Job Opportunity</option>
          <option value="Freelance Project">🚀 Freelance Project</option>
          <option value="Collaboration">🤝 Collaboration</option>
          <option value="Just saying hi">👋 Just saying hi</option>
        </select>
      </div>
      <div>
        <label style={{ fontSize: 10, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 4 }}>Message</label>
        <textarea
          style={{ ...inputStyle, minHeight: 100, resize: 'vertical' }}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell me about your project, opportunity, or just say hello..."
          required
        />
      </div>
      {status === 'error' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#ff4444' }}>
          <AlertCircle size={14} /> Failed to send. Please try again or email directly.
        </div>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        style={{
          padding: '12px 0',
          borderRadius: 8,
          background: status === 'sending' ? 'rgba(68,68,255,0.3)' : 'linear-gradient(135deg, #4444ff, #8844ff)',
          border: 'none',
          color: '#fff',
          fontSize: 14,
          fontWeight: 800,
          cursor: status === 'sending' ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          letterSpacing: '0.05em',
          boxShadow: '0 0 20px rgba(68,68,255,0.3)',
          transition: 'all 0.3s',
        }}
      >
        <Send size={16} />
        {status === 'sending' ? 'Launching into the void...' : 'Launch into the Void →'}
      </button>
    </form>
  );
}

export default function ContactSection() {
  const socials = [
    { angle: 0, radius: 7, speed: 0.3, color: '#ffffff', icon: <FaGithub />, label: 'GitHub', url: 'https://github.com/Devansh1974' },
    { angle: 2.09, radius: 7, speed: 0.3, color: '#0077b5', icon: <FaLinkedin />, label: 'LinkedIn', url: 'https://www.linkedin.com/in/devanshsingh2006/' },
    { angle: 4.19, radius: 7, speed: 0.3, color: '#ffaa00', icon: <FaCode />, label: 'LeetCode', url: 'https://leetcode.com/devansh1974' },
    { angle: 1.05, radius: 8, speed: 0.2, color: '#ff6644', icon: <Mail size={14} />, label: 'Email', url: 'mailto:devanshsingh1974@gmail.com' },
    { angle: 3.14, radius: 8, speed: 0.2, color: '#4444ff', icon: <Download size={14} />, label: 'Resume', url: '/resume.pdf' },
  ];

  return (
    <group>
      {/* Section header */}
      <Html transform position={[0, 6, Z]} center>
        <div style={{ textAlign: 'center', pointerEvents: 'none' }}>
          <p style={{ fontSize: 10, color: '#ff6644', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 4 }}>10</p>
          <h2 style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #ff6644, #ff3300)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Contact
          </h2>
          <p style={{ fontSize: 13, color: '#888', marginTop: 6 }}>Reach out from across the cosmos</p>
        </div>
      </Html>

      {/* Black hole */}
      <BlackHole />
      <AccretionDisk />
      <LensingRing />
      <ParticleJets />

      {/* Social planets */}
      {socials.map((s) => (
        <SocialPlanet key={s.label} {...s} />
      ))}

      {/* Contact form */}
      <Float speed={0.5} floatIntensity={0.1} rotationIntensity={0.03}>
        <Html transform position={[-7, 0, Z]} center>
          <div className="glass" style={{ width: 360, padding: 24 }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#fff', marginBottom: 4 }}>
              Start a Conversation
            </h3>
            <p style={{ fontSize: 12, color: '#888', marginBottom: 16, lineHeight: 1.6 }}>
              Whether it&apos;s a job opportunity, freelance project, or just a hello — I&apos;d love to hear from you.
            </p>
            <ContactForm />
          </div>
        </Html>
      </Float>

      {/* Direct contact info */}
      <Float speed={0.6} floatIntensity={0.15} rotationIntensity={0.03}>
        <Html transform position={[7, 0, Z]} center>
          <div className="glass" style={{ width: 240, padding: 20 }}>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginBottom: 14 }}>Direct Contact</h4>
            {[
              { icon: <Mail size={14} />, label: 'Email', value: 'devanshsingh1974@gmail.com', url: 'mailto:devanshsingh1974@gmail.com', color: '#ff6644' },
              { icon: <FaGithub />, label: 'GitHub', value: 'Devansh1974', url: 'https://github.com/Devansh1974', color: '#fff' },
              { icon: <FaLinkedin />, label: 'LinkedIn', value: 'devanshsingh2006', url: 'https://www.linkedin.com/in/devanshsingh2006/', color: '#0077b5' },
            ].map(({ icon, label, value, url, color }) => (
              <a key={label} href={url} target="_blank" rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', textDecoration: 'none' }}>
                <span style={{ color, fontSize: 16 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 9, color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</div>
                  <div style={{ fontSize: 11, color: '#ccc', fontFamily: 'monospace' }}>{value}</div>
                </div>
              </a>
            ))}
            <div style={{ marginTop: 14 }}>
              <a href="/resume.pdf" download
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px 0', borderRadius: 8, background: 'linear-gradient(135deg, #4444ff, #8844ff)', color: '#fff', fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>
                <Download size={12} /> Download Resume
              </a>
            </div>
          </div>
        </Html>
      </Float>
    </group>
  );
}
