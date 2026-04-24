'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SECTION_POSITIONS, COLORS, GITHUB_USERNAME, LEETCODE_USERNAME } from '@/lib/constants';
import { useGitHubStats } from '@/hooks/useGitHubStats';
import { useLeetCodeStats } from '@/hooks/useLeetCodeStats';
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';
import { Star, GitFork, Users, ExternalLink } from 'lucide-react';

const Z = SECTION_POSITIONS.PROFILES;

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6', JavaScript: '#f7df1e', Python: '#3776ab',
  Java: '#ed8b00', CSS: '#563d7c', HTML: '#e34c26', Go: '#00add8',
  Rust: '#dea584', Other: '#888',
};

function SkeletonBar({ width = '100%' }: { width?: string }) {
  return (
    <div style={{ height: 12, width, borderRadius: 6, background: 'linear-gradient(90deg, #1a1a1a, #2a2a2a, #1a1a1a)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s linear infinite' }} />
  );
}

function GitHubPanel() {
  const { user, repos, totalStars, totalForks, languages, loading, error } = useGitHubStats(GITHUB_USERNAME);
  const panelRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!panelRef.current) return;
    panelRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
  });

  const topLangs = Object.entries(languages).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const totalLangCount = topLangs.reduce((s, [, v]) => s + v, 0);

  return (
    <group ref={panelRef} position={[-5, 0, Z]}>
      <mesh>
        <boxGeometry args={[4.5, 6, 0.05]} />
        <meshPhysicalMaterial color="#0d0d1a" metalness={0.1} roughness={0.1} transmission={0.3} transparent opacity={0.9} />
      </mesh>
      <Html transform center distanceFactor={6} style={{ pointerEvents: 'all' }}>
        <div style={{ width: 320, padding: 20, background: 'rgba(0,0,0,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, backdropFilter: 'blur(10px)' }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <FaGithub size={28} color="#fff" />
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>GitHub</h3>
              <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noreferrer" style={{ fontSize: 11, color: '#888', textDecoration: 'none' }}>@{GITHUB_USERNAME}</a>
            </div>
            {user?.avatar_url && (
              <img src={user.avatar_url} alt="avatar" style={{ width: 40, height: 40, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)', marginLeft: 'auto' }} />
            )}
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[...Array(4)].map((_, i) => <SkeletonBar key={i} width={`${80 - i * 10}%`} />)}
            </div>
          ) : error ? (
            <p style={{ color: '#ff4444', fontSize: 12 }}>Failed to load stats. Check username in constants.ts</p>
          ) : (
            <>
              {/* Stats grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
                {[
                  { icon: <FaGithub size={12} />, label: 'Repos', value: user?.public_repos || 0 },
                  { icon: <Star size={12} />, label: 'Stars', value: totalStars },
                  { icon: <GitFork size={12} />, label: 'Forks', value: totalForks },
                  { icon: <Users size={12} />, label: 'Followers', value: user?.followers || 0 },
                ].map(({ icon, label, value }) => (
                  <div key={label} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: '8px 10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#888', fontSize: 10, marginBottom: 2 }}>{icon}{label}</div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: '#fff' }}>{value}</div>
                  </div>
                ))}
              </div>

              {/* Language breakdown */}
              {topLangs.length > 0 && (
                <div style={{ marginBottom: 14 }}>
                  <p style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Top Languages</p>
                  <div style={{ display: 'flex', height: 6, borderRadius: 4, overflow: 'hidden', marginBottom: 8 }}>
                    {topLangs.map(([lang, count]) => (
                      <div key={lang} style={{ flex: count / totalLangCount, background: LANGUAGE_COLORS[lang] || '#888' }} />
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {topLangs.map(([lang]) => (
                      <div key={lang} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, color: '#aaa' }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: LANGUAGE_COLORS[lang] || '#888' }} />
                        {lang}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Top repos */}
              <div>
                <p style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Top Repos</p>
                {repos.slice(0, 4).map((repo) => (
                  <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" style={{ display: 'block', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', textDecoration: 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#4444ff' }}>{repo.name}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, color: '#666' }}>
                        <Star size={10} />{repo.stargazers_count}
                      </div>
                    </div>
                    {repo.description && <p style={{ fontSize: 10, color: '#666', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 240 }}>{repo.description}</p>}
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </Html>
      {/* Platform icon floating above */}
      <Html transform position={[0, 3.5, 0.1]} center style={{ pointerEvents: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <FaGithub size={20} color="#fff" />
          <span style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em' }}>GitHub</span>
        </div>
      </Html>
    </group>
  );
}

function LeetCodePanel() {
  const stats = useLeetCodeStats(LEETCODE_USERNAME);

  return (
    <group position={[0, 0, Z - 2]}>
      <mesh>
        <boxGeometry args={[4.5, 6, 0.05]} />
        <meshPhysicalMaterial color="#0d1a0d" metalness={0.1} roughness={0.1} transmission={0.3} transparent opacity={0.9} />
      </mesh>
      <Html transform center distanceFactor={6} style={{ pointerEvents: 'all' }}>
        <div style={{ width: 300, padding: 20, background: 'rgba(0,0,0,0.9)', border: '1px solid rgba(255,170,0,0.2)', borderRadius: 16, backdropFilter: 'blur(10px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <FaCode size={24} color="#ffaa00" />
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>LeetCode</h3>
              <span style={{ fontSize: 11, color: '#888' }}>@{LEETCODE_USERNAME}</span>
            </div>
          </div>

          {stats.loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[...Array(4)].map((_, i) => <SkeletonBar key={i} />)}
            </div>
          ) : (
            <>
              {/* Total solved ring */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <div style={{ position: 'relative', width: 100, height: 100 }}>
                  <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1a1a1a" strokeWidth="10" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#ffaa00" strokeWidth="10"
                      strokeDasharray={`${(stats.totalSolved / stats.totalQuestions) * 251} 251`}
                      strokeLinecap="round" />
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>{stats.totalSolved}</span>
                    <span style={{ fontSize: 9, color: '#666' }}>/ {stats.totalQuestions}</span>
                  </div>
                </div>
              </div>

              {/* Difficulty breakdown */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                {[
                  { label: 'Easy', count: stats.easySolved, color: '#00ffcc' },
                  { label: 'Medium', count: stats.mediumSolved, color: '#ffaa44' },
                  { label: 'Hard', count: stats.hardSolved, color: '#ff4444' },
                ].map(({ label, count, color }) => (
                  <div key={label} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: '8px 0', textAlign: 'center' }}>
                    <div style={{ fontSize: 16, fontWeight: 800, color }}>{count}</div>
                    <div style={{ fontSize: 9, color: '#666', textTransform: 'uppercase' }}>{label}</div>
                  </div>
                ))}
              </div>

              {/* More stats */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 12 }}>
                {[
                  { label: 'Global Rank', value: stats.ranking ? `#${stats.ranking.toLocaleString()}` : 'N/A' },
                  { label: 'Acceptance', value: `${stats.acceptanceRate.toFixed(1)}%` },
                ].map(({ label, value }) => (
                  <div key={label} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: '8px 10px' }}>
                    <div style={{ fontSize: 9, color: '#666', textTransform: 'uppercase', marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{value}</div>
                  </div>
                ))}
              </div>

              <a href={`https://leetcode.com/${LEETCODE_USERNAME}`} target="_blank" rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px 0', borderRadius: 8, background: 'rgba(255,170,0,0.1)', border: '1px solid rgba(255,170,0,0.3)', color: '#ffaa00', fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>
                <ExternalLink size={12} /> View Profile
              </a>
            </>
          )}
        </div>
      </Html>
      <Html transform position={[0, 3.5, 0.1]} center style={{ pointerEvents: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <FaCode size={20} color="#ffaa00" />
          <span style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em' }}>LeetCode</span>
        </div>
      </Html>
    </group>
  );
}

function LinkedInPanel() {
  return (
    <group position={[5, 0, Z]}>
      <mesh>
        <boxGeometry args={[4.5, 6, 0.05]} />
        <meshPhysicalMaterial color="#0d1520" metalness={0.1} roughness={0.1} transmission={0.3} transparent opacity={0.9} />
      </mesh>
      <Html transform center distanceFactor={6} style={{ pointerEvents: 'all' }}>
        <div style={{ width: 300, padding: 20, background: 'rgba(0,0,0,0.9)', border: '1px solid rgba(0,119,181,0.3)', borderRadius: 16, backdropFilter: 'blur(10px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <FaLinkedin size={28} color="#0077b5" />
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>LinkedIn</h3>
              <span style={{ fontSize: 11, color: '#888' }}>Devansh Singh</span>
            </div>
          </div>

          <div style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 12 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 4 }}>Devansh Singh</p>
            <p style={{ fontSize: 11, color: '#888', lineHeight: 1.5 }}>Full Stack Developer | React • Node.js • Cloud | Building scalable systems at the edge</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
            {[
              { label: 'Connections', value: '200+' },
              { label: 'Profile Views', value: '1K+' },
            ].map(({ label, value }) => (
              <div key={label} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: '8px 10px' }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#0077b5' }}>{value}</div>
                <div style={{ fontSize: 9, color: '#666' }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 14 }}>
            <p style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Top Skills</p>
            {['React.js', 'Node.js', 'TypeScript'].map((skill) => (
              <div key={skill} style={{ fontSize: 11, color: '#ccc', padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                ✓ {skill}
              </div>
            ))}
          </div>

          <a href="https://www.linkedin.com/in/devanshsingh2006/" target="_blank" rel="noreferrer"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px 0', borderRadius: 8, background: '#0077b5', color: '#fff', fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>
            <ExternalLink size={12} /> View Profile
          </a>
        </div>
      </Html>
      <Html transform position={[0, 3.5, 0.1]} center style={{ pointerEvents: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <FaLinkedin size={20} color="#0077b5" />
          <span style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em' }}>LinkedIn</span>
        </div>
      </Html>
    </group>
  );
}

export default function ProfilesSection() {
  return (
    <group>
      <Html transform position={[0, 5, Z]} center>
        <div style={{ textAlign: 'center', pointerEvents: 'none' }}>
          <p style={{ fontSize: 10, color: COLORS.cosmicWhite, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 4 }}>07</p>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: '#fff' }}>Coding Profiles</h2>
        </div>
      </Html>
      <GitHubPanel />
      <LeetCodePanel />
      <LinkedInPanel />
    </group>
  );
}
