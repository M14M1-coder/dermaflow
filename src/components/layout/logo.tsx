'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export function Logo({ className, width = 40, height = 40, ...props }: LogoProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 0, 1] }}
      transition={{
        duration: 3,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatType: 'loop',
      }}
      className={cn('relative', className)}
      {...props}
    >
      <Image
        src="https://i.imgur.com/PjUjvEn.png"
        alt="Pele Livre Logo"
        width={width}
        height={height}
        className="object-contain"
      />
    </motion.div>
  );
}
