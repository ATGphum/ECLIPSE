'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { fadeBlurVariants } from '@/lib/motion';

const navItems = [
  { label: 'Universe', href: '/universe' },
  { label: 'Focus', href: '/universe/focus' },
  { label: 'Rituals', href: '/universe/rituals' },
  { label: 'Dreams', href: '/universe/dreams' },
  { label: 'Archive', href: '/universe/archive' },
  { label: 'Chronicle', href: '/universe/chronicle' },
  { label: 'Themes', href: '/universe/themes' },
];

export function NavigationBar() {
  const pathname = usePathname();

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center px-6 py-4"
      variants={fadeBlurVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex items-center gap-1 px-4 py-2 rounded-full bg-obsidian/80 backdrop-blur-md border border-midnight">
        {navItems.map((item) => {
          const isActive =
            item.href === '/universe'
              ? pathname === '/universe'
              : pathname?.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                relative px-3 py-1.5 text-xs tracking-wide rounded-full
                transition-colors duration-200
                ${isActive
                  ? 'text-aurora'
                  : 'text-champagne/50 hover:text-champagne'
                }
              `}
            >
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-aurora/8 border border-aurora/20"
                  layoutId="nav-indicator"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
