
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { modules } from '@/lib/modules-data';
import { Target, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ModuleProgress {
  moduleId: string;
  title: string;
  percentage: number;
}

interface ChallengeProgress {
    completedDays: number;
    totalDays: number;
    percentage: number;
}

export function ProgressClient() {
  const [modulesProgress, setModulesProgress] = useState<ModuleProgress[]>([]);
  const [challengeProgress, setChallengeProgress] = useState<ChallengeProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const username = sessionStorage.getItem('username');
      if (!username) {
        setLoading(false);
        return;
      }

      // Calculate modules progress
      const moduleProgressData = modules.map(module => {
        const totalLevels = module.levels.length;
        const progressKey = `${username}-module-${module.id}-progress`;
        const savedProgress = localStorage.getItem(progressKey);
        const unlockedLevels = savedProgress ? Object.keys(JSON.parse(savedProgress)).length : 1;

        // Check if next module is unlocked to determine completion
        const unlockedModulesKey = `${username}-unlockedModules`;
        const savedUnlockedModules = localStorage.getItem(unlockedModulesKey);
        const unlockedModules = savedUnlockedModules ? JSON.parse(savedUnlockedModules) : {};
        
        const currentModuleIndex = modules.findIndex(m => m.id === module.id);
        const nextModule = modules[currentModuleIndex + 1];
        
        let percentage = Math.round(((unlockedLevels - 1) / totalLevels) * 100);

        if (nextModule && unlockedModules[nextModule.id]) {
            percentage = 100;
        } else if (!nextModule) { // Last module
             const allCompletedKey = `${username}-allModulesCompleted`;
             const allDone = localStorage.getItem(allCompletedKey);
             if (allDone && JSON.parse(allDone)) {
                 percentage = 100;
             }
        }

        return {
          moduleId: module.id,
          title: module.title.split('–')[1].trim(),
          percentage: percentage,
        };
      });
      setModulesProgress(moduleProgressData);

      // Calculate challenge progress
      const challengeKey = `${username}-checkedTasks`;
      const savedChallengeProgress = localStorage.getItem(challengeKey);
      if (savedChallengeProgress) {
        const checkedTasks = JSON.parse(savedChallengeProgress);
        const completedDays = Object.values(checkedTasks).filter(Boolean).length;
        const totalDays = 30;
        setChallengeProgress({
            completedDays,
            totalDays,
            percentage: Math.round((completedDays / totalDays) * 100),
        });
      } else {
        setChallengeProgress({ completedDays: 0, totalDays: 30, percentage: 0 });
      }

    } catch (error) {
      console.error("Could not load progress from localStorage", error);
    } finally {
        setLoading(false);
    }
  }, []);

  if (loading) {
      return (
          <div className="max-w-4xl mx-auto space-y-8">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
          </div>
      )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
        <Card className="border-2 border-primary">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Trophy className="text-primary" />
                    Progresso nos Módulos
                </CardTitle>
                <CardDescription>Sua evolução através dos módulos de aprendizado.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {modulesProgress.map(progress => (
                    <div key={progress.moduleId}>
                        <div className="flex justify-between items-center mb-2">
                            <p className="font-medium">{progress.title}</p>
                            <p className="text-sm text-muted-foreground">{progress.percentage}%</p>
                        </div>
                        <Progress value={progress.percentage} className="h-3" />
                    </div>
                ))}
            </CardContent>
        </Card>

        {challengeProgress && (
            <Card className="border-2 border-primary">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Target className="text-primary" />
                        Progresso no Desafio Final
                    </CardTitle>
                    <CardDescription>Sua dedicação no desafio de 30 dias.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <p className="font-medium">Dias Concluídos: {challengeProgress.completedDays} de {challengeProgress.totalDays}</p>
                            <p className="text-sm text-muted-foreground">{challengeProgress.percentage}%</p>
                        </div>
                        <Progress value={challengeProgress.percentage} className="h-3" />
                    </div>
                </CardContent>
            </Card>
        )}
    </div>
  );
}
