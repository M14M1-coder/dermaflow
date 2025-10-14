
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Logo } from './logo';
import { cn } from '@/lib/utils';

interface SplashScreenProps {
  useBlueDrops?: boolean;
}


export function SplashScreen({ useBlueDrops = false }: SplashScreenProps) {
    const imageUrl = useBlueDrops ? 'https://i.imgur.com/NdcB1j2.png' : 'https://i.imgur.com/Pg2FACD.png';
    const imageHint = useBlueDrops ? 'blue water drops background' : 'natural plants background';
  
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
          src={imageUrl}
          alt="Fundo natural com plantas"
          fill
          className="object-cover"
          data-ai-hint={imageHint}
          priority
        />
        <div className={cn(
          useBlueDrops ? "bg-background/50" : "bg-background/80",
          "absolute inset-0 backdrop-blur-sm"
        )} />
      </div>
      <div className="relative z-10">
        <Logo width={150} height={150} />
      </div>
    </motion.div>
  );
}
