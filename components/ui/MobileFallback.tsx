'use client';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';
import { Download, Mail, MapPin, ExternalLink, Star } from 'lucide-react';
import profile from '@/data/profile.json';
import projectsData from '@/data/projects.json';
import skillsData from '@/data/skills.json';
import { categoryColor, statusColor } from '@/lib/utils';
import { COLORS } from '@/lib/constants';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export default function MobileFallback() {
  return (
    <div style={{ background: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'var(--font-geist), system-ui' }}>
      {/* Hero */}
      <section style={{ padding: '80px 20px 60px', textAlign: 'center', background: 'radial-gradient(ellipse at top, rgba(68,68,255,0.1) 0%, transparent 70%)' }}>
        <motion.div {...fadeInUp}>
          <div style={{ fontSize: 11, letterSpacing: '0.3em', color: '#666', textTransform: 'uppercase', marginBottom: 16 }}>
            Full Stack Developer
          </div>
          <h1 style={{ fontSize: 48, fontWeight: 900, marginBottom: 8, background: 'linear-gradient(135deg, #fff, #aaaaff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.02em' }}>
            Devansh<br />Singh
          </h1>
          <p style={{ fontSize: 14, color: '#aaa', maxWidth: 300, margin: '0 auto 24px', lineHeight: 1.7 }}>
            {profile.philosophy}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 24 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00ffcc', boxShadow: '0 0 8px #00ffcc' }} />
            <span style={{ fontSize: 13, color: '#00ffcc', fontWeight: 600 }}>{profile.availabilityText}</span>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.a href="https://github.com/Devansh1974" target="_blank" rel="noreferrer" whileTap={{ scale: 0.95 }}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 999, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', textDecoration: 'none', fontSize: 13, fontWeight: 600 }}>
              <FaGithub /> GitHub
            </motion.a>
            <motion.a href="https://www.linkedin.com/in/devanshsingh2006/" target="_blank" rel="noreferrer" whileTap={{ scale: 0.95 }}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 999, background: '#0077b5', color: '#fff', textDecoration: 'none', fontSize: 13, fontWeight: 600 }}>
              <FaLinkedin /> LinkedIn
            </motion.a>
            <motion.a href="/resume.pdf" download whileTap={{ scale: 0.95 }}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 999, background: 'linear-gradient(135deg, #4444ff, #8844ff)', color: '#fff', textDecoration: 'none', fontSize: 13, fontWeight: 600 }}>
              <Download size={14} /> Resume
            </motion.a>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 32, flexWrap: 'wrap' }}
        >
          {[['12+', 'Projects'], ['6+', 'Certifications'], ['2+', 'Yrs Exp']].map(([n, l]) => (
            <div key={l} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '12px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 800, background: 'linear-gradient(135deg,#4444ff,#00ffcc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{n}</div>
              <div style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{l}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Projects */}
      <section style={{ padding: '60px 20px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <p style={{ fontSize: 10, color: COLORS.neonTeal, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 8 }}>03 — Projects</p>
            <h2 style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #00ffcc, #4444ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Featured Work</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {projectsData.filter(p => p.featured).concat(projectsData.filter(p => !p.featured)).slice(0, 6).map((project, i) => (
              <motion.div key={project.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${categoryColor(project.category)}33`, borderRadius: 16, padding: 20, borderLeft: `3px solid ${categoryColor(project.category)}` }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 10, color: categoryColor(project.category), fontWeight: 700, textTransform: 'uppercase' }}>{project.category}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: statusColor(project.status) }} />
                    <span style={{ fontSize: 10, color: statusColor(project.status) }}>{project.status}</span>
                  </div>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 6 }}>
                  {project.featured && <Star size={12} style={{ display: 'inline', marginRight: 4, color: COLORS.starGold }} />}
                  {project.title}
                </h3>
                <p style={{ fontSize: 12, color: '#888', lineHeight: 1.6, marginBottom: 12 }}>{project.tagline}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 12 }}>
                  {project.techStack.slice(0, 4).map(t => (
                    <span key={t} className="skill-badge" style={{ fontSize: 9 }}>{t}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer"
                    style={{ flex: 1, padding: '7px 0', textAlign: 'center', borderRadius: 8, background: categoryColor(project.category), color: '#fff', fontSize: 11, fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                    <ExternalLink size={11} /> Demo
                  </a>
                  <a href={project.githubUrl} target="_blank" rel="noreferrer"
                    style={{ flex: 1, padding: '7px 0', textAlign: 'center', borderRadius: 8, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: 11, fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                    <FaGithub /> Code
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Skills */}
      <section style={{ padding: '60px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'radial-gradient(ellipse at center, rgba(68,68,255,0.05) 0%, transparent 70%)' }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <p style={{ fontSize: 10, color: COLORS.electricIndigo, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 8 }}>04 — Skills</p>
            <h2 style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #4444ff, #8844ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Tech Arsenal</h2>
          </div>
          {skillsData.categories.map((cat) => (
            <div key={cat.name} style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: 12, fontWeight: 700, color: cat.color, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>{cat.name}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ fontSize: 12, color: '#ccc' }}>{skill.name}</span>
                      <span style={{ fontSize: 11, color: cat.color, fontWeight: 700 }}>{skill.level}%</span>
                    </div>
                    <div style={{ height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                        style={{ height: '100%', background: `linear-gradient(90deg, ${cat.color}, ${cat.color}88)`, borderRadius: 2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Contact */}
      <section style={{ padding: '60px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <p style={{ fontSize: 10, color: '#ff6644', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 8 }}>10 — Contact</p>
          <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Let&apos;s Connect</h2>
          <p style={{ fontSize: 13, color: '#888', marginBottom: 28, lineHeight: 1.7 }}>Open to job opportunities, freelance projects, and collaborations.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 300, margin: '0 auto' }}>
            <a href="mailto:devanshsingh1974@gmail.com"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px 0', borderRadius: 12, background: 'linear-gradient(135deg, #4444ff, #8844ff)', color: '#fff', textDecoration: 'none', fontSize: 14, fontWeight: 700 }}>
              <Mail size={16} /> Email Me
            </a>
            <div style={{ display: 'flex', gap: 12 }}>
              <a href="https://github.com/Devansh1974" target="_blank" rel="noreferrer"
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '10px 0', borderRadius: 10, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', textDecoration: 'none', fontSize: 13, fontWeight: 600 }}>
                <FaGithub /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/devanshsingh2006/" target="_blank" rel="noreferrer"
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '10px 0', borderRadius: 10, background: '#0077b5', color: '#fff', textDecoration: 'none', fontSize: 13, fontWeight: 600 }}>
                <FaLinkedin /> LinkedIn
              </a>
            </div>
            <a href="/resume.pdf" download
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '10px 0', borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', color: '#aaa', textDecoration: 'none', fontSize: 13, fontWeight: 600 }}>
              <Download size={14} /> Download Resume
            </a>
          </div>
        </motion.div>
      </section>

      <footer style={{ padding: '20px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <p style={{ fontSize: 11, color: '#555' }}>© 2024 Devansh Singh. Built with Next.js & ❤️</p>
      </footer>
    </div>
  );
}
