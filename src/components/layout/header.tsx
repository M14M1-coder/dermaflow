
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookUser, Home, TrendingUp, Flower, Bot, Youtube } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MobileNav } from './mobile-nav';
import { Button } from '../ui/button';
import { Logo } from './logo';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navLinks = [
  { href: '/home', label: 'Início', icon: Home },
  { href: '/diary', label: 'Diário da Pele', icon: BookUser },
  { href: '/skincares', label: 'Skincares e Dicas', icon: Youtube },
  { href: '/relax', label: 'Modo Relaxar', icon: Flower },
  { href: '/about', label: 'Sobre o Aplicativo', icon: Bot },
];

export function Header() {
  const pathname = usePathname();

  // Do not render header on the login page
  if (pathname === '/') {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 max-w-screen-2xl items-center px-4 sm:px-6 lg:px-8">
        <div className="flex items-center flex-1">
          <Link href="/home" className="flex items-center space-x-2">
            <Logo />
          </Link>
          <TooltipProvider delayDuration={0}>
            <nav className="hidden md:flex items-center gap-4 text-sm ml-6">
              {navLinks.map((link) => (
                <Tooltip key={link.href}>
                  <TooltipTrigger asChild>
                    <Link
                      href={link.href}
                      className={cn(
                        'transition-colors hover:text-foreground/80 flex items-center justify-center rounded-full h-9 w-9',
                        pathname === link.href ? 'text-foreground bg-accent' : 'text-foreground/60'
                      )}
                    >
                      <link.icon className="h-5 w-5" />
                      <span className="sr-only">{link.label}</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>{link.label}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </nav>
          </TooltipProvider>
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
