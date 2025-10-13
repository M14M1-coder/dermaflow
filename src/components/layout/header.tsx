
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookUser, Home, TrendingUp, Flower, Menu, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MobileNav } from './mobile-nav';
import { Button } from '../ui/button';
import { AnimatePresence, motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Logo } from './logo';

const navLinks = [
  { href: '/home', label: 'Início', icon: Home },
  { href: '/diary', label: 'Diário da Pele', icon: BookUser },
  { href: '/routine-generator', label: 'Gerador de Rotina', icon: Flower },
];

const motivationalPhrases = [
    'Sua pele reflete o cuidado que você tem com você 💧',
    'Um dia de cuidado é um passo pra pele dos seus sonhos 🌿',
    'A constância é o segredo da transformação ✨',
    'Você está cuidando do que realmente importa.',
    'Beleza natural vem de dentro pra fora.',
];

export function Header() {
  const pathname = usePathname();
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

  useEffect(() => {
    const phraseInterval = setInterval(() => {
        setCurrentPhraseIndex((prevIndex) => (prevIndex + 1) % motivationalPhrases.length);
    }, 7000); // Change phrase every 7 seconds

    return () => clearInterval(phraseInterval);
  }, []);


  // Do not render header on the login page
  if (pathname === '/') {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="flex items-center flex-1">
            <Link href="/home" className="mr-6 flex items-center space-x-2">
                <Logo />
                <span className="hidden font-bold sm:inline-block font-headline">
                Pele Livre
                </span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
                {navLinks.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                    'transition-colors hover:text-foreground/80 flex items-center gap-2',
                    pathname === link.href ? 'text-foreground' : 'text-foreground/60'
                    )}
                >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                </Link>
                ))}
            </nav>
        </div>

        <div className="flex-1 justify-center hidden lg:flex">
             <div className="h-6 text-center text-xs text-foreground/70">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={currentPhraseIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.7, ease: 'easeInOut' }}
                        className="italic"
                    >
                        {motivationalPhrases[currentPhraseIndex]}
                    </motion.p>
                </AnimatePresence>
            </div>
        </div>

        <div className="flex items-center justify-end gap-2 flex-1">
           <Button asChild variant="outline" size="sm" className="hidden md:inline-flex">
              <Link href="/progress">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Meu Progresso
              </Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
