'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Lock, Unlock } from 'lucide-react';
import { modules } from '@/lib/modules-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export default function Home() {
    const [unlockedModules, setUnlockedModules] = useState<Record<string, boolean>>({ '1': true });
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        try {
            const savedProgress = localStorage.getItem('unlockedModules');
            if (savedProgress) {
                setUnlockedModules(JSON.parse(savedProgress));
            } else {
                 // By default, only module 1 is unlocked
                localStorage.setItem('unlockedModules', JSON.stringify({ '1': true }));
            }
        } catch (error) {
            console.error("Could not load module progress from localStorage", error);
        }
    }, []);

    const isModuleUnlocked = (moduleId: string) => {
        if (!isClient) return moduleId === '1'; // SSR fallback
        return !!unlockedModules[moduleId];
    }

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Método Natural Anti-Acne
        </h1>
        <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">
          Escolha seu módulo e comece sua transformação 🌿
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {modules.map((mod) => {
            const unlocked = isModuleUnlocked(mod.id);
            return (
          <Card key={mod.id} className={cn(
              "flex flex-col overflow-hidden shadow-lg transition-all duration-300 ease-in-out bg-card",
              unlocked ? "hover:shadow-xl" : "opacity-70"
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
               </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow p-6">
                <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="w-fit">{`Módulo ${mod.id}`}</Badge>
                    {unlocked ? <Unlock className="h-5 w-5 text-primary" /> : <Lock className="h-5 w-5 text-muted-foreground" />}
                </div>
              <CardTitle className="mb-2 text-2xl">{mod.title.split('–')[1].trim()}</CardTitle>
              <CardDescription className="flex-grow mb-4">{mod.description}</CardDescription>
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <div className="w-full mt-auto">
                                <Button asChild className="w-full" disabled={!unlocked}>
                                    <Link href={unlocked ? `/modules/${mod.id}`: '#'}>
                                    Começar Módulo <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                        </TooltipTrigger>
                        {!unlocked && (
                            <TooltipContent>
                                <p>Complete os módulos anteriores para liberar.</p>
                            </TooltipContent>
                        )}
                    </Tooltip>
                </TooltipProvider>
            </CardContent>
          </Card>
        )})}
      </div>
    </div>
  );
}
