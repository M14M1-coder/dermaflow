import { RoutineForm } from './routine-form';

export default function RoutineGeneratorPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Gerador de Rotina
        </h1>
        <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">
          Deixe a inteligência artificial te ajudar a montar a rotina perfeita para sua pele.
        </p>
      </header>
      <RoutineForm />
    </div>
  );
}
