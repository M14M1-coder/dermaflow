import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { modules } from '@/lib/modules-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Home() {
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
        {modules.map((mod) => (
          <Card key={mod.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out bg-card">
            <CardHeader className="p-0">
               <div className="relative h-48 w-full">
                <Image
                  src={mod.image.imageUrl}
                  alt={mod.image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={mod.image.imageHint}
                />
               </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow p-6">
              <Badge variant="secondary" className="w-fit mb-2">{`Módulo ${mod.id}`}</Badge>
              <CardTitle className="mb-2 text-2xl">{mod.title.split('–')[1].trim()}</CardTitle>
              <CardDescription className="flex-grow mb-4">{mod.description}</CardDescription>
              <Button asChild className="mt-auto w-full">
                <Link href={`/modules/${mod.id}`}>
                  Começar Módulo <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
