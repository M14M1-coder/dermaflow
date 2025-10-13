import { notFound } from 'next/navigation';
import { modules } from '@/lib/modules-data';
import Image from 'next/image';
import { LevelAccordion } from './level-accordion';
import { Card, CardContent } from '@/components/ui/card';

type ModulePageProps = {
  params: {
    moduleId: string;
  };
};

export async function generateStaticParams() {
    return modules.map((mod) => ({
        moduleId: mod.id,
    }));
}

export default async function ModulePage({ params }: ModulePageProps) {
  const module = modules.find((mod) => mod.id === params.moduleId);

  if (!module) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-12">
        <div className="relative w-full h-64 rounded-lg overflow-hidden mb-8 shadow-lg border-2 border-primary">
            <Image
                src={module.image.imageUrl}
                alt={module.image.description}
                fill
                className="object-cover"
                data-ai-hint={module.image.imageHint}
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/80">Módulo {module.id}</p>
                <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl mt-2">
                    {module.title.split('–')[1].trim()}
                </h1>
                <p className="mt-4 text-lg text-primary-foreground/90 max-w-2xl">
                    {module.description}
                </p>
            </div>
        </div>
      </header>
      
      <Card className="shadow-lg bg-card">
        <CardContent className="p-6">
            <LevelAccordion levels={module.levels} moduleId={module.id} />
        </CardContent>
      </Card>
    </div>
  );
}
