
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Lock, Unlock, PartyPopper } from 'lucide-react';
import { modules } from '@/lib/modules-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { AnimatePresence, motion } from 'framer-motion';

const motivationalPhrases = [
    'Sua pele reflete o cuidado que você tem com você 💧',
    'Um dia de cuidado é um passo pra pele dos seus sonhos 🌿',
    'A constância é o segredo da transformação ✨',
    'Você está cuidando do que realmente importa.',
    'Beleza natural vem de dentro pra fora.',
];

export default function Home() {
    const [unlockedModules, setUnlockedModules] = useState<Record<string, boolean>>({ '1': true });
    const [allModulesCompleted, setAllModulesCompleted] = useState(false);
    const [isClient, setIsClient] = useState(false);
    const [showLockedDialog, setShowLockedDialog] = useState(false);
    const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

    useEffect(() => {
        const phraseInterval = setInterval(() => {
            setCurrentPhraseIndex((prevIndex) => (prevIndex + 1) % motivationalPhrases.length);
        }, 7000); // Change phrase every 7 seconds

        return () => clearInterval(phraseInterval);
    }, []);

    useEffect(() => {
        setIsClient(true);
        try {
            const username = sessionStorage.getItem('username');
            if (username) {
                const unlockedKey = `${username}-unlockedModules`;
                const allCompletedKey = `${username}-allModulesCompleted`;

                const savedProgress = localStorage.getItem(unlockedKey);
                if (savedProgress) {
                    setUnlockedModules(JSON.parse(savedProgress));
                } else {
                    // By default, only module 1 is unlocked
                    localStorage.setItem(unlockedKey, JSON.stringify({ '1': true }));
                    setUnlockedModules({ '1': true });
                }
                
                const allDone = localStorage.getItem(allCompletedKey);
                if (allDone) {
                    setAllModulesCompleted(JSON.parse(allDone));
                }
            }

        } catch (error) {
            console.error("Could not load progress from localStorage", error);
        }
    }, []);

    const isModuleUnlocked = (moduleId: string) => {
        if (!isClient) return moduleId === '1'; // SSR fallback
        return !!unlockedModules[moduleId];
    }

    const handleModuleClick = (e: React.MouseEvent, unlocked: boolean) => {
        if (!unlocked) {
            e.preventDefault();
            setShowLockedDialog(true);
        }
    }

  return (
    <div className="container mx-auto px-4 pb-8 sm:px-6 lg:px-8">
      <header className="text-center pb-8 mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Método Natural Anti-Acne
        </h1>
        <div className="h-6 text-center">
            <AnimatePresence mode="wait">
                <motion.p
                    key={currentPhraseIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.7, ease: 'easeInOut' }}
                    className="text-foreground/70 italic text-lg"
                >
                    {motivationalPhrases[currentPhraseIndex]}
                </motion.p>
            </AnimatePresence>
        </div>
      </header>
      
      {isClient && allModulesCompleted && (
          <Card className="mb-8 bg-gradient-to-br from-primary/80 to-secondary/80 text-primary-foreground border-2 border-primary shadow-2xl transform hover:scale-[1.02] transition-transform duration-300 overflow-hidden">
            <Link href="/final-challenge">
              <div className="flex flex-col md:flex-row items-center">
                  <div className="p-6 flex-1">
                      <div className="flex items-center gap-4 mb-4">
                          <PartyPopper className="h-10 w-10" />
                          <div>
                              <CardTitle className="text-2xl">Parabéns! Você completou a jornada!</CardTitle>
                              <CardDescription className="text-primary-foreground/90">O Último Desafio: 30 dias para transformar sua pele!</CardDescription>
                          </div>
                      </div>
                      <Button variant="secondary" size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                          Começar Desafio Final <ArrowRight className="ml-2"/>
                      </Button>
                  </div>
                  <div className="relative w-full md:w-1/3 h-48 md:h-full min-h-[150px]">
                       <Image 
                        src="https://i.imgur.com/kF2Cj6h.png" 
                        alt="Mulher feliz com pele saudável"
                        fill
                        className="object-cover"
                        data-ai-hint="celebration woman"
                      />
                  </div>
              </div>
            </Link>
          </Card>
      )}

      <p className="text-center text-lg text-foreground/80 mb-4 sm:text-lg">
        Escolha seu módulo e comece sua transformação
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {modules.map((mod) => {
            const unlocked = isModuleUnlocked(mod.id);
            
            return (
              <Link
                href={unlocked ? `/modules/${mod.id}`: '#'}
                key={mod.id}
                onClick={(e) => handleModuleClick(e, unlocked)}
                className={cn(!unlocked && "cursor-pointer")}
              >
                  <Card className={cn(
                      "flex flex-col h-full overflow-hidden shadow-lg transition-all duration-300 ease-in-out bg-card border-2 border-primary transform",
                      unlocked ? "hover:shadow-xl hover:scale-[1.02]" : "opacity-70"
                      )}>
                    <CardHeader className="p-0">
                       <div className="relative h-48 w-full">
                        <Image
                          src={mod.image.imageUrl}
                          alt={mod.image.description}
                          fill
                          className={cn("object-cover", !unlocked && "grayscale")}
                          data-ai-hint={mod.image.imageHint}
                        />
                        {!unlocked && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                <span className="text-white font-bold text-2xl tracking-widest">BLOQUEADO</span>
                            </div>
                        )}
                       </div>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-grow p-6">
                        <div className="flex justify-between items-start mb-2">
                            <Badge variant="secondary" className="w-fit">{`Módulo ${mod.id}`}</Badge>
                            {unlocked ? <Unlock className="h-5 w-5 text-primary" /> : <Lock className="h-5 w-5 text-muted-foreground" />}
                        </div>
                      <CardTitle className="mb-2 text-2xl">{mod.title.split('–')[1].trim()}</CardTitle>
                      <CardDescription className="flex-grow mb-4">{mod.description}</CardDescription>
                        <div className="w-full mt-auto">
                            <Button asChild={unlocked} className="w-full" disabled={!unlocked}>
                                <span className="inline-flex items-center justify-center">
                                  Começar Módulo <ArrowRight className="ml-2 h-4 w-4" />
                                </span>
                            </Button>
                        </div>
                    </CardContent>
                  </Card>
              </Link>
        )})}
      </div>
      
      <AlertDialog open={showLockedDialog} onOpenChange={setShowLockedDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Módulo Bloqueado</AlertDialogTitle>
            <AlertDialogDescription>
              Você precisa desbloquear os módulos anteriores antes de acessar este módulo.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowLockedDialog(false)}>OK</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
