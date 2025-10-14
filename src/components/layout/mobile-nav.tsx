
'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, LogOut, BookUser, Home, TrendingUp, Flower, Bot, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { Logo } from './logo';

const navLinks = [
    { href: '/home', label: 'Início', icon: Home},
    { href: '/progress', label: 'Meu Progresso', icon: TrendingUp },
    { href: '/diary', label: 'Diário da Pele', icon: BookUser },
    { href: '/skincares', label: 'Skincares e Dicas', icon: Youtube },
    { href: '/relax', label: 'Modo Relaxar', icon: Flower },
    { href: '/about', label: 'Sobre o Aplicativo', icon: Bot },
];

export function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    try {
        sessionStorage.removeItem('username');
    } catch (error) {
        console.error("Could not clear session storage", error);
    }
    setOpen(false);
    router.push('/');
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-7 w-7" />
          <span className="sr-only">Abrir menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[260px] sm:w-[280px] bg-background flex flex-col p-0">
        <SheetHeader className="flex flex-col h-full">
            <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
            <SheetDescription className="sr-only">Navegue pelas seções do aplicativo ou saia da sua conta.</SheetDescription>
            <div className="flex items-center gap-2 px-4 py-5 border-b">
                <Logo />
                <span className="font-headline text-lg font-bold">Pele Livre</span>
            </div>
          <nav className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-md p-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
                  pathname === link.href ? 'bg-accent text-accent-foreground' : 'text-foreground/70'
                )}
              >
                <Icon className="h-5 w-5" />
                {link.label}
              </Link>
            )})}
          </nav>

          <div className="mt-auto p-4 border-t">
              <Button variant="ghost" className="w-full justify-start p-3 text-base font-medium text-foreground/70 hover:text-primary" onClick={handleLogout}>
                <LogOut className="mr-3 h-5 w-5" />
                Sair do App
              </Button>
          </div>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}
