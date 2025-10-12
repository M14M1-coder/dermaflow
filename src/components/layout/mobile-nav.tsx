
'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Leaf, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
    { href: '/home', label: 'Início'},
    { href: '/diary', label: 'Diário da Pele' },
];

export function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    setOpen(false);
    router.push('/');
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Abrir menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] sm:w-[300px] bg-background flex flex-col p-0">
        <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 px-4 py-6 border-b">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="font-headline text-lg font-bold">Pele Livre</span>
            </div>
          <nav className="flex flex-col gap-4 p-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'text-lg font-medium transition-colors hover:text-primary',
                  pathname === link.href ? 'text-primary' : 'text-foreground/70'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto p-4 border-t">
              <Button variant="ghost" className="w-full justify-start text-lg text-foreground/70 hover:text-primary" onClick={handleLogout}>
                <LogOut className="mr-4 h-6 w-6" />
                Sair do App
              </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
