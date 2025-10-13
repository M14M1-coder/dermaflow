'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
}

export function Logo({ className, ...props }: LogoProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 0.7, 1] }}
      transition={{
        duration: 2.5,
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
        width={40}
        height={40}
        className="object-contain"
      />
    </motion.div>
  );
}
