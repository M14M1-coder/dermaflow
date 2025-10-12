'use client';

import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Level } from '@/lib/modules-data';
import { Button } from '@/components/ui/button';
import { CheckSquare, ArrowRight, PlayCircle, Star, BookOpen } from 'lucide-react';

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
}

export function LevelAccordion({ levels, moduleId }: LevelAccordionProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {levels.map((level, index) => (
        <AccordionItem value={`item-${index}`} key={level.id}>
          <AccordionTrigger className="text-xl hover:no-underline">
            <div className="flex items-center gap-4 text-left">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground font-bold text-lg flex-shrink-0">
                {index + 1}
              </div>
              <div>
                <h3 className="text-2xl">{level.title}</h3>
                <p className="font-body font-normal text-sm text-muted-foreground">{level.description}</p>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pl-16 pr-4 pt-4 ml-2 border-l-2 border-primary/20">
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
            {moduleId === '2' && level.id === '2-3' && (
              <Button asChild className="mt-6">
                <Link href="/routine-generator">
                  Criar Rotina Personalizada <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
