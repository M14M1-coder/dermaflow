import { ProgressClient } from './progress-client';

export default function ProgressPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Seu Progresso na Jornada
        </h1>
        <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">
          Veja o quão longe você chegou e o que ainda falta para conquistar uma pele livre e radiante.
        </p>
      </header>
      <ProgressClient />
    </div>
  );
}
