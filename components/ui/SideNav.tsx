'use client';
import { motion } from 'framer-motion';
import { SECTION_NAMES } from '@/lib/constants';

const SECTION_COLORS = [
  '#4444ff', '#8844ff', '#00ffcc', '#4444ff', '#ffaa44',
  '#ffcc44', '#ffffff', '#8844ff', '#00ffcc', '#ff6644',
];

interface SideNavProps {
  activeSection: number;
  onSectionClick: (index: number) => void;
}

export default function SideNav({ activeSection, onSectionClick }: SideNavProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 5, duration: 0.6 }}
      className="fixed left-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 desktop-only"
    >
      {SECTION_NAMES.map((name, i) => (
        <motion.button
          key={name}
          onClick={() => onSectionClick(i)}
          className="group flex items-center gap-3 cursor-pointer"
          whileHover={{ x: 4 }}
        >
          {/* Dot */}
          <motion.div
            animate={{
              width: activeSection === i ? 20 : 8,
              height: activeSection === i ? 8 : 8,
              opacity: activeSection === i ? 1 : 0.4,
            }}
            transition={{ duration: 0.3 }}
            className="rounded-full flex-shrink-0"
            style={{
              background: SECTION_COLORS[i],
              boxShadow: activeSection === i
                ? `0 0 12px ${SECTION_COLORS[i]}`
                : 'none',
            }}
          />
          {/* Label */}
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{
              opacity: activeSection === i ? 1 : 0,
              x: activeSection === i ? 0 : -10,
            }}
            className="text-xs font-medium text-white tracking-wider whitespace-nowrap"
            style={{ textShadow: `0 0 10px ${SECTION_COLORS[i]}` }}
          >
            {name.toUpperCase()}
          </motion.span>
        </motion.button>
      ))}
    </motion.div>
  );
}
