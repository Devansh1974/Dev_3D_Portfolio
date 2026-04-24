import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return inputs.join(' ');
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin;
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

export function getRandomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function isMobile(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768;
}

export function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function shouldUseFallback(): boolean {
  return isMobile() || !supportsWebGL();
}

export function categoryColor(category: string): string {
  const colors: Record<string, string> = {
    'Full Stack': '#00ffcc',
    Frontend: '#8844ff',
    Backend: '#4444ff',
    'AI/ML': '#ffaa44',
    DevOps: '#44aaff',
    Mobile: '#ff8844',
    Cloud: '#FF9900',
    Development: '#8844ff',
    Security: '#ff4444',
    Database: '#ff8844',
    Other: '#aaaaaa',
  };
  return colors[category] || '#aaaaaa';
}

export function statusColor(status: string): string {
  const colors: Record<string, string> = {
    Live: '#00ffcc',
    'In Progress': '#ffaa44',
    Archived: '#aaaaaa',
  };
  return colors[status] || '#aaaaaa';
}

export function certLevelColor(level: string): string {
  const colors: Record<string, string> = {
    Foundational: '#44aaff',
    Associate: '#8844ff',
    Professional: '#4444ff',
    Expert: '#ffcc44',
  };
  return colors[level] || '#aaaaaa';
}
