'use client';
import { Suspense, useRef, useCallback, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, ScrollControls, useScroll } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { EffectComposer, Bloom, ChromaticAberration, Vignette, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { LIGHTS, PHYSICS, POST_PROCESSING, SCROLL_PAGES, SCROLL_DAMPING, SECTION_POSITIONS } from '@/lib/constants';

import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';
import ExperienceSection from './sections/ExperienceSection';
import CertificationsSection from './sections/CertificationsSection';
import ProfilesSection from './sections/ProfilesSection';
import EducationSection from './sections/EducationSection';
import BlogSection from './sections/BlogSection';
import ContactSection from './sections/ContactSection';

// Camera controller that moves based on scroll
function CameraRig({ onSectionChange }: { onSectionChange: (i: number) => void }) {
  const scroll = useScroll();
  const { camera } = useThree();
  const lastSection = useRef(0);

  const sectionZValues = Object.values(SECTION_POSITIONS);
  const totalDepth = Math.abs(sectionZValues[sectionZValues.length - 1]);

  useFrame(() => {
    const t = scroll.offset;
    const sections = sectionZValues.length - 1;
    const scaledT = t * sections;
    
    const i = Math.floor(scaledT);
    const f = scaledT - i;
    
    // Create a scroll stoppage (plateau) near each section
    const pauseZone = 0.35; // 35% of the scroll space is flat
    let fEased = f;
    if (f < pauseZone / 2) {
      fEased = 0;
    } else if (f > 1 - pauseZone / 2) {
      fEased = 1;
    } else {
      // Smooth interpolation between sections
      const midF = (f - pauseZone / 2) / (1 - pauseZone);
      fEased = midF * midF * (3 - 2 * midF);
    }
    
    const snappedT = (i + fEased) / sections;
    // Offset targetZ by +5 so the camera is positioned 5 units IN FRONT of the section
    const targetZ = (-snappedT * totalDepth) + 5;
    
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, Math.sin(snappedT * Math.PI) * 0.3, 0.08);

    // Detect section changes based on raw scroll
    const sectionIndex = Math.min(Math.floor(t * SCROLL_PAGES), sectionZValues.length - 1);
    if (sectionIndex !== lastSection.current) {
      lastSection.current = sectionIndex;
      onSectionChange(sectionIndex);
    }
  });

  return null;
}

// Cursor sphere that follows mouse in 3D
function CursorSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetPos = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(({ mouse, camera }) => {
    if (!meshRef.current) return;
    const vector = new THREE.Vector3(mouse.x, mouse.y, 0.5);
    vector.unproject(camera);
    const dir = vector.sub(camera.position).normalize();
    const dist = 8;
    const pos = camera.position.clone().add(dir.multiplyScalar(dist));
    targetPos.current.lerp(pos, 0.12);
    meshRef.current.position.copy(targetPos.current);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
    </mesh>
  );
}

// Wrapper to hide sections when they are far from the camera
function SectionWrapper({ z, children }: { z: number, children: React.ReactNode }) {
  // Use state to physically unmount the HTML from the DOM
  const [visible, setVisible] = useState(z === 0);
  
  useFrame(({ camera }) => {
    // Show section only if camera is within 30 units of it
    const isVisible = Math.abs(camera.position.z - z) < 30;
    if (visible !== isVisible) {
      setVisible(isVisible);
    }
  });
  
  return visible ? <group>{children}</group> : null;
}

// All 3D content inside ScrollControls
function SceneContent({ onSectionChange }: { onSectionChange: (i: number) => void }) {
  return (
    <>
      <CameraRig onSectionChange={onSectionChange} />
      <CursorSphere />

      {/* Lighting */}
      <ambientLight intensity={LIGHTS.ambient.intensity} color={LIGHTS.ambient.color} />
      <pointLight position={LIGHTS.point1.position} color={LIGHTS.point1.color} intensity={LIGHTS.point1.intensity} />
      <pointLight position={LIGHTS.point2.position} color={LIGHTS.point2.color} intensity={LIGHTS.point2.intensity} />
      <pointLight position={LIGHTS.point3.position} color={LIGHTS.point3.color} intensity={LIGHTS.point3.intensity} />

      {/* Stars */}
      <Stars radius={200} depth={100} count={8000} factor={6} saturation={0.5} fade speed={0.5} />

      {/* Fog */}
      <fog attach="fog" args={['#000000', 50, 300]} />

      {/* Physics world with all sections */}
      <Physics gravity={PHYSICS.gravity} paused={false}>
        <SectionWrapper z={SECTION_POSITIONS.HERO}><HeroSection /></SectionWrapper>
        <SectionWrapper z={SECTION_POSITIONS.ABOUT}><AboutSection /></SectionWrapper>
        <SectionWrapper z={SECTION_POSITIONS.PROJECTS}><ProjectsSection /></SectionWrapper>
        <SectionWrapper z={SECTION_POSITIONS.SKILLS}><SkillsSection /></SectionWrapper>
        <SectionWrapper z={SECTION_POSITIONS.EXPERIENCE}><ExperienceSection /></SectionWrapper>
        <SectionWrapper z={SECTION_POSITIONS.CERTIFICATIONS}><CertificationsSection /></SectionWrapper>
        <SectionWrapper z={SECTION_POSITIONS.PROFILES}><ProfilesSection /></SectionWrapper>
        <SectionWrapper z={SECTION_POSITIONS.EDUCATION}><EducationSection /></SectionWrapper>
        <SectionWrapper z={SECTION_POSITIONS.BLOG}><BlogSection /></SectionWrapper>
        <SectionWrapper z={SECTION_POSITIONS.CONTACT}><ContactSection /></SectionWrapper>
      </Physics>
    </>
  );
}

interface SceneProps {
  onSectionChange: (i: number) => void;
}

export default function Scene({ onSectionChange }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75, near: 0.1, far: 2000 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      style={{ background: '#000000' }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <Suspense fallback={null}>
        <ScrollControls pages={SCROLL_PAGES} damping={SCROLL_DAMPING} infinite={false}>
          <SceneContent onSectionChange={onSectionChange} />
        </ScrollControls>

        {/* Post-processing outside scroll controls */}
        <EffectComposer>
          <Bloom
            intensity={POST_PROCESSING.bloom.intensity}
            luminanceThreshold={POST_PROCESSING.bloom.luminanceThreshold}
            luminanceSmoothing={POST_PROCESSING.bloom.luminanceSmoothing}
            mipmapBlur
          />
          <ChromaticAberration
            offset={new THREE.Vector2(...POST_PROCESSING.ca.offset)}
            blendFunction={BlendFunction.NORMAL}
            radialModulation={false}
            modulationOffset={0}
          />
          <Noise opacity={POST_PROCESSING.noise.opacity} />
          <Vignette
            eskil={false}
            offset={POST_PROCESSING.vignette.offset}
            darkness={POST_PROCESSING.vignette.darkness}
          />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
