
'use client';

import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Header } from '@/components/layout/header';
import { Toaster } from '@/components/ui/toaster';
import Image from 'next/image';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { SplashScreen } from '@/components/layout/splash-screen';
import { FirebaseClientProvider } from '@/firebase/client-provider';

// Metadata is not supported in client components, but we can keep it for static analysis
// or move it to a server component parent if needed.
// export const metadata: Metadata = {
//   title: 'DermaFlow – Método Natural Anti-Acne',
//   description: 'Elimine acnes de forma 100% natural.',
//   icons: {
//     icon: '/favicon.ico',
//   },
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(pathname === '/');

  useEffect(() => {
    if (pathname === '/') {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 3000); // 3 seconds

      return () => clearTimeout(timer);
    } else {
        setIsLoading(false);
    }
  }, [pathname]);


  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <title>DermaFlow – Método Natural Anti-Acne</title>
        <meta name="description" content="Elimine acnes de forma 100% natural." />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased')}>
        <FirebaseClientProvider>
          <AnimatePresence mode="wait">
            {isLoading && pathname === '/' ? <SplashScreen /> : null}
          </AnimatePresence>

          <MotionConfig reducedMotion="user">
            <div className="relative flex min-h-screen flex-col">
              {pathname !== '/' && (
                <>
                  <div id="background-container" className="fixed inset-0 z-[-1]">
                    <Image
                      src="https://i.imgur.com/A0zlq8x.png"
                      alt="Fundo natural com plantas"
                      fill
                      className="object-cover"
                      data-ai-hint="natural plants background"
                    />
                    <div className="absolute inset-0 bg-background/80" />
                  </div>
                  <Header />
                </>
              )}
              <main className="flex-1">
                  <AnimatePresence mode="wait">
                      <motion.div
                          key={pathname}
                          initial={{ opacity: 0, y: pathname === '/' ? 0 : 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: pathname === '/' ? 0 : -20 }}
                          transition={{ duration: 0.3 }}
                      >
                          {children}
                      </motion.div>
                  </AnimatePresence>
              </main>
            </div>
            <Toaster />
          </MotionConfig>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
