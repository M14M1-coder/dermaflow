
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Zap, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Sobre o Pele Livre
        </h1>
        <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
          Nossa missão é ajudar você a conquistar uma pele saudável e radiante de forma 100% natural, combinando sabedoria ancestral e tecnologia.
        </p>
      </header>
      
      <Card className="max-w-3xl mx-auto shadow-lg border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="text-2xl">Nossa Filosofia</CardTitle>
          <CardDescription>Acreditamos que a verdadeira beleza vem de dentro e reflete um corpo e mente em equilíbrio.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <Heart className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold">Cuidado Integral</h3>
              <p className="text-muted-foreground">
                O aplicativo Pele Livre vai além dos cuidados superficiais. Nós guiamos você através de uma jornada de autoconhecimento, abordando alimentação, hidratação, bem-estar emocional e rotinas naturais.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold">Tecnologia a seu favor</h3>
              <p className="text-muted-foreground">
                Usamos um sistema de módulos progressivos e gamificação para manter você motivado(a) e engajado(a) em sua transformação. Acompanhe seu progresso, complete desafios e veja sua pele florescer.
              </p>
            </div>
          </div>
           <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold">Construído com IA</h3>
              <p className="text-muted-foreground">
                Este aplicativo foi desenvolvido com o auxílio de inteligência artificial para criar uma experiência de usuário rica, conteúdo relevante e um design intuitivo, acelerando o processo de criação.
              </p>
            </div>
          </div>
          <div className="pt-4 text-center text-muted-foreground">
            <p>Feito com ❤️ para a sua pele.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
