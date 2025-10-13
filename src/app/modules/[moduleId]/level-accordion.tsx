'use client';

import { useState, useEffect } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Level, Module } from '@/lib/modules-data';
import { modules } from '@/lib/modules-data';
import { Button } from '@/components/ui/button';
import { CheckSquare, ArrowRight, PlayCircle, Star, BookOpen, Lock, Unlock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface LevelAccordionProps {
  levels: Level[];
  moduleId: string;
}

const contentIcons: Record<Level['content'][0]['type'], React.ReactNode> = {
    text: <BookOpen className="h-5 w-5 text-primary" />,
    checklist: <CheckSquare className="h-5 w-5 text-primary" />,
    video: <PlayCircle className="h-5 w-5 text-primary" />,
    challenge: <Star className="h-5 w-5 text-primary" />,
    custom: <Star className="h-5 w-5 text-primary" />,
};

export function LevelAccordion({ levels, moduleId }: LevelAccordionProps) {
    const { toast } = useToast();
    const router = useRouter();
    const [unlockedLevels, setUnlockedLevels] = useState<Record<string, boolean>>({});
    const [activeAccordionItem, setActiveAccordionItem] = useState<string | undefined>('item-0');
    const [storageKey, setStorageKey] = useState<string | null>(null);
    const [username, setUsername] = useState<string | null>(null);

    useEffect(() => {
        try {
            const user = sessionStorage.getItem('username');
            setUsername(user);
            if (user) {
                const key = `${user}-module-${moduleId}-progress`;
                setStorageKey(key);
                const savedProgress = localStorage.getItem(key);
                if (savedProgress) {
                    setUnlockedLevels(JSON.parse(savedProgress));
                } else {
                    // Unlock the first level by default
                    const initialProgress = { [levels[0].id]: true };
                    setUnlockedLevels(initialProgress);
                    localStorage.setItem(key, JSON.stringify(initialProgress));
                }
            } else {
                // Handle case where user is not logged in, maybe redirect or show message
                setUnlockedLevels({ [levels[0].id]: true }); // Fallback for viewing without login
            }
        } catch (error) {
            console.error("Could not load progress from localStorage", error);
            setUnlockedLevels({ [levels[0].id]: true });
        }
    }, [moduleId, levels]);

    const unlockNextModule = () => {
        if (!username) return;

        const currentModuleIndex = modules.findIndex(m => m.id === moduleId);
        const nextModule = modules[currentModuleIndex + 1];

        const unlockedModulesKey = `${username}-unlockedModules`;
        const allCompletedKey = `${username}-allModulesCompleted`;

        if (nextModule) {
            try {
                const savedUnlockedModules = localStorage.getItem(unlockedModulesKey);
                const unlockedModules = savedUnlockedModules ? JSON.parse(savedUnlockedModules) : {};
                const newUnlockedModules = { ...unlockedModules, [nextModule.id]: true };
                localStorage.setItem(unlockedModulesKey, JSON.stringify(newUnlockedModules));
                toast({
                    title: "Parabéns! Novo módulo liberado 🎉",
                    description: `Você desbloqueou o Módulo ${nextModule.id}: ${nextModule.title.split('–')[1].trim()}`,
                });
            } catch (error) {
                console.error("Could not unlock next module in localStorage", error);
            }
        } else {
             toast({
                title: "Jornada Completa!",
                description: "Você completou todos os módulos. Incrível! 🚀",
            });
            try {
                localStorage.setItem(allCompletedKey, JSON.stringify(true));
            } catch (error) {
                console.error("Could not save all modules completed status", error);
            }
        }
    }

    const handleCompleteLevel = (levelId: string, levelIndex: number) => {
        if (!storageKey) return;
        const nextLevel = levels[levelIndex + 1];
        if (nextLevel) {
            const newProgress = { ...unlockedLevels, [nextLevel.id]: true };
            try {
                localStorage.setItem(storageKey, JSON.stringify(newProgress));
                setUnlockedLevels(newProgress);
                toast({
                    title: "Parabéns!",
                    description: "Próximo nível liberado! ✨",
                });
                // Open the next level accordion
                setActiveAccordionItem(`item-${levelIndex + 1}`);
            } catch (error) {
                console.error("Could not save progress to localStorage", error);
                 toast({
                    title: "Erro",
                    description: "Não foi possível salvar seu progresso.",
                    variant: "destructive"
                });
            }
        } else {
             toast({
                title: "Módulo Concluído!",
                description: "Você completou todos os níveis deste módulo. 🎉",
            });
            unlockNextModule();
            // Optional: Redirect back to home to see the unlocked module
            setTimeout(() => router.push('/home'), 2000);
        }
    };

    const isLevelUnlocked = (levelId: string) => {
        return !!unlockedLevels[levelId];
    };
    
    const isLevelCompleted = (levelIndex: number) => {
        if (!username) return false;
        
        const nextModule = modules[modules.findIndex(m => m.id === moduleId) + 1];
        const allCompletedKey = `${username}-allModulesCompleted`;
        const unlockedModulesKey = `${username}-unlockedModules`;

        if (levelIndex === levels.length - 1) { // Last level
             if (!nextModule) { // It's the last level of the last module
                try {
                    const allDone = localStorage.getItem(allCompletedKey);
                    return allDone ? JSON.parse(allDone) : false;
                } catch {
                    return false;
                }
             }
             try {
                const savedUnlockedModules = localStorage.getItem(unlockedModulesKey);
                if (savedUnlockedModules) {
                    return !!(JSON.parse(savedUnlockedModules)[nextModule.id]);
                }
                return false;
             } catch {
                return false;
             }
        }
        const nextLevel = levels[levelIndex + 1];
        return nextLevel ? isLevelUnlocked(nextLevel.id) : false;
    }

  return (
    <Accordion 
        type="single" 
        collapsible 
        className="w-full"
        value={activeAccordionItem}
        onValueChange={setActiveAccordionItem}
    >
      {levels.map((level, index) => {
        const unlocked = isLevelUnlocked(level.id);
        const completed = isLevelCompleted(index);

        return (
            <AccordionItem 
                value={`item-${index}`} 
                key={level.id} 
                disabled={!unlocked}
                className="mb-4 rounded-lg border-2 border-primary bg-card/80 overflow-hidden last:mb-0"
            >
            <AccordionTrigger className="text-xl hover:no-underline disabled:opacity-50 disabled:cursor-not-allowed p-4 data-[state=open]:border-b-2 data-[state=open]:border-primary" disabled={!unlocked}>
                <div className="flex items-center gap-4 text-left w-full">
                <div className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full text-secondary-foreground font-bold text-lg flex-shrink-0",
                    unlocked ? "bg-secondary" : "bg-muted"
                )}>
                    {index + 1}
                </div>
                <div className="flex-grow">
                    <h3 className="text-2xl">{level.title}</h3>
                    <p className="font-body font-normal text-sm text-muted-foreground">{level.description}</p>
                </div>
                <div className="pr-2">
                    {unlocked ? <Unlock className="h-5 w-5 text-primary" /> : <Lock className="h-5 w-5 text-muted-foreground" />}
                </div>
                </div>
            </AccordionTrigger>
            <AccordionContent className="p-6 pt-4 bg-background">
                <div className="space-y-4">
                    {level.content.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-start gap-4">
                            <div className="mt-1">
                                {contentIcons[item.type]}
                            </div>
                            <p className="text-foreground/80 font-body">
                                {item.value}
                            </p>
                        </div>
                    ))}
                </div>
                
                {!completed && (
                     <Button onClick={() => handleCompleteLevel(level.id, index)} className="mt-6">
                        Concluir Nível <CheckSquare className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </AccordionContent>
            </AccordionItem>
        )
    })}
    </Accordion>
  );
}
