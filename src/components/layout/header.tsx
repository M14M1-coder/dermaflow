
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf, BookUser, Home, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MobileNav } from './mobile-nav';

const navLinks = [
  { href: '/home', label: 'Início', icon: Home },
  { href: '/progress', label: 'Meu Progresso', icon: TrendingUp },
  { href: '/diary', label: 'Diário da Pele', icon: BookUser },
];

export function Header() {
  const pathname = usePathname();

  // Do not render header on the login page
  if (pathname === '/') {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/home" className="mr-6 flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-primary" />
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
        <div className="flex flex-1 items-center justify-end">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
