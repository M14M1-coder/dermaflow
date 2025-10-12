import { DiaryClient } from './diary-client';

export default function DiaryPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Diário da Pele
        </h1>
        <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">
          Acompanhe sua jornada, celebre suas vitórias e entenda o que funciona para você.
        </p>
      </header>
      <DiaryClient />
    </div>
  );
}
