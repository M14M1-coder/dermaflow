'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export function Logo({ className, ...props }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('h-6 w-6 text-primary', className)}
      {...props}
    >
      <path d="M11 20A7 7 0 0 1 4 13H2a9 9 0 0 0 9 9z" />
      <path d="M13 4a7 7 0 0 1 7 7h2a9 9 0 0 0-9-9z" />
      <path d="M4 13a3 3 0 0 1 3-3h1" />
      <path d="M17 10a3 3 0 0 1 3 3v1" />
      <motion.path
        d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0"
        fill="currentColor"
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{
          duration: 2,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'loop',
        }}
      />
    </svg>
  );
}
