
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DailyTask {
  day: number;
  title: string;
  description: string;
}

const dailyTasks: DailyTask[] = [
    { day: 1, title: 'Hidratação Máxima', description: 'Beba 2.5 litros de água hoje. Comece com um copo grande em jejum.' },
    { day: 2, title: 'Limpeza Dupla Noturna', description: 'À noite, use um óleo de limpeza para remover impurezas e depois um sabonete suave.' },
    { day: 3, title: 'Chá Verde Detox', description: 'Beba 3 xícaras de chá verde ao longo do dia para um boost de antioxidantes.' },
    { day: 4, title: 'Máscara de Argila Verde', description: 'Faça uma máscara de argila verde por 15 minutos para controlar a oleosidade.' },
    { day: 5, title: 'Sem Açúcar Refinado', description: 'Evite doces, refrigerantes e alimentos com açúcar adicionado por 24 horas.' },
    { day: 6, title: 'Sono Reparador', description: 'Durma 8 horas. Desligue telas 1 hora antes de deitar.' },
    { day: 7, title: 'Massagem Facial', description: 'Use um óleo leve para fazer uma massagem facial de 5 minutos, estimulando a circulação.' },
    { day: 8, title: 'Esfoliação Suave', description: 'Use um esfoliante natural suave (como borra de café com mel) no rosto e corpo.' },
    { day: 9, title: 'Sucos Verdes', description: 'Tome um suco verde (couve, maçã, limão, gengibre) pela manhã.' },
    { day: 10, title: 'Meditação de 10 Minutos', description: 'Reduza o cortisol com 10 minutos de meditação ou respiração profunda.' },
    { day: 11, title: 'Troca de Fronha', description: 'Troque a fronha do seu travesseiro por uma limpa para evitar bactérias.' },
    { day: 12, title: 'Hidratação com Aloe Vera', description: 'Use gel de babosa (aloe vera) puro como hidratante noturno.' },
    { day: 13, title: 'Dia de Folhas Verdes', description: 'Consuma pelo menos 3 porções de folhas verdes escuras (espinafre, couve, rúcula).' },
    { day: 14, title: 'Compressa de Camomila', description: 'Faça uma compressa fria de chá de camomila para acalmar a pele.' },
    { day: 15, title: 'Revisão e Ajuste', description: 'Metade do caminho! Anote o que melhorou e o que ainda precisa de atenção.' },
    { day: 16, title: 'Ômega 3 na Dieta', description: 'Inclua uma fonte de ômega 3 na sua refeição (chia, linhaça, salmão).' },
    { day: 17, title: 'Limpeza de Pincéis', description: 'Lave todos os seus pincéis e esponjas de maquiagem.' },
    { day: 18, title: 'Dia Sem Maquiagem', description: 'Deixe sua pele respirar o dia todo, sem aplicar maquiagem.' },
    { day: 19, title: 'Máscara de Mel e Canela', description: 'Aplique uma máscara com mel (antibacteriano) e uma pitada de canela por 10 minutos.' },
    { day: 20, title: 'Exercício Físico', description: 'Faça 30 minutos de exercício para suar e eliminar toxinas.' },
    { day: 21, title: 'Tônico de Água de Arroz', description: 'Use a água do segundo enxágue do arroz como tônico facial.' },
    { day: 22, title: 'Alimentos Probióticos', description: 'Consuma alimentos probióticos como iogurte natural ou kefir para a saúde intestinal.' },
    { day: 23, title: 'Escalda-pés Relaxante', description: 'Faça um escalda-pés com sais e ervas para um relaxamento completo.' },
    { day: 24, title: 'Dia de Vitamina C', description: 'Consuma alimentos ricos em vitamina C (laranja, kiwi, pimentão) para produção de colágeno.' },
    { day: 25, title: 'Máscara Hidratante', description: 'Faça uma máscara com abacate e azeite de oliva por 15 minutos.' },
    { day: 26, title: 'Digital Detox', description: 'Fique 2 horas longe do celular para reduzir a tensão e a luz azul.' },
    { day: 27, title: 'Gratidão', description: 'Anote 3 coisas pelas quais você é grato(a). O bem-estar reflete na pele.' },
    { day: 28, title: 'Planeje a Próxima Semana', description: 'Incorpore os hábitos que mais gostou na sua rotina permanente.' },
    { day: 29, title: 'Celebre o Progresso', description: 'Tire uma nova foto da sua pele e compare com o início. Celebre sua dedicação!' },
    { day: 30, title: 'Consolidação', description: 'Parabéns! Hoje, repita a sua tarefa favorita do desafio e mantenha o brilho conquistado.' },
];


export default function FinalChallengePage() {
  const [checkedTasks, setCheckedTasks] = useState<Record<number, boolean>>({});
  const [storageKey, setStorageKey] = useState<string | null>(null);

  useEffect(() => {
    try {
        const username = sessionStorage.getItem('username');
        if (username) {
            const key = `${username}-checkedTasks`;
            setStorageKey(key);
            const savedProgress = localStorage.getItem(key);
            if (savedProgress) {
                setCheckedTasks(JSON.parse(savedProgress));
            }
        }
    } catch (error) {
        console.error("Could not load checked tasks from localStorage", error);
    }
  }, []);

  const handleCheckChange = (day: number, isChecked: boolean) => {
    const newCheckedTasks = { ...checkedTasks, [day]: isChecked };
    setCheckedTasks(newCheckedTasks);
    if (storageKey) {
        try {
            localStorage.setItem(storageKey, JSON.stringify(newCheckedTasks));
        } catch (error) {
            console.error("Could not save checked tasks to localStorage", error);
        }
    }
  };
  
  const handleResetChallenge = () => {
    setCheckedTasks({});
    if (storageKey) {
        try {
            localStorage.setItem(storageKey, JSON.stringify({}));
        } catch (error) {
            console.error("Could not reset checked tasks in localStorage", error);
        }
    }
  };

  const allTasksCompleted = Object.values(checkedTasks).filter(Boolean).length === dailyTasks.length;

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          O Último Desafio: 30 Dias de Transformação
        </h1>
        <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">
          Siga esta rotina final para consolidar todos os seus aprendizados e conquistar uma pele radiante e duradoura.
        </p>
      </header>
      
      <Card className="max-w-4xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle>Sua Rotina de 30 Dias</CardTitle>
          <CardDescription>Marque cada dia como concluído e observe a transformação.</CardDescription>
        </CardHeader>
        <CardContent>
            {allTasksCompleted && (
                 <div className="p-6 mb-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg text-center animate-in fade-in-50">
                    <PartyPopper className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold">Parabéns!</h3>
                    <p className="text-muted-foreground mb-4">Você completou o desafio final e deu um passo gigante na sua jornada por uma pele livre e saudável!</p>
                    <Button variant="outline" onClick={handleResetChallenge}>Recomeçar Desafio</Button>
                 </div>
            )}
          <Accordion type="single" collapsible className="w-full">
            {dailyTasks.map((task, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>
                    <div className="flex items-center gap-4 w-full">
                        <Checkbox
                            id={`task-${task.day}`}
                            checked={!!checkedTasks[task.day]}
                            onCheckedChange={(isChecked) => handleCheckChange(task.day, !!isChecked)}
                            onClick={(e) => e.stopPropagation()} // Prevent accordion from toggling when clicking checkbox
                            className="h-5 w-5"
                        />
                        <label
                          htmlFor={`task-${task.day}`}
                          className={cn(
                            "font-medium text-lg text-left flex-grow cursor-pointer",
                            checkedTasks[task.day] && "line-through text-muted-foreground"
                          )}
                        >
                          Dia {task.day}: {task.title}
                        </label>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="pl-12">
                  <p className="text-foreground/80">{task.description}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
