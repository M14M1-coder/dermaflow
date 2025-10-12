import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckSquare } from 'lucide-react';

export default function FinalChallengePage() {
  const dailyTasks = Array.from({ length: 30 }, (_, i) => `Dia ${i + 1}: Foco em...`);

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
      
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Sua Rotina de 30 Dias</CardTitle>
          <CardDescription>Marque cada dia como concluído e observe a transformação.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {dailyTasks.map((task, index) => (
              <Card key={index} className="p-4 flex items-center gap-3 bg-card/50">
                <CheckSquare className="h-6 w-6 text-primary" />
                <span className="font-medium">{task}</span>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
