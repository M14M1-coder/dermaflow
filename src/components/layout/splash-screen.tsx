
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Logo } from './logo';

export function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      <div className="absolute inset-0">
        <Image
          src="https://i.imgur.com/A0zlq8x.png"
          alt="Fundo natural com plantas"
          fill
          className="object-cover"
          data-ai-hint="natural plants background"
        />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      </div>
      <div className="relative z-10">
        <Logo width={150} height={150} />
      </div>
    </motion.div>
  );
}
