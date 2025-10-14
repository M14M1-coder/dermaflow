
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Youtube } from 'lucide-react';

const videos = [
  {
    id: '5_l7s76-Flw',
    title: 'Rotina de Skincare para Pele Oleosa e Acneica',
    description: 'Aprenda uma rotina completa para controlar a oleosidade e combater a acne de forma eficaz.'
  },
  {
    id: '6c_a_G5o_5A',
    title: 'Rotina de Skincare para Pele Acneica',
    description: 'Dicas e produtos para uma rotina de cuidados diários focada em peles com tendência à acne.'
  },
  {
    id: 'J_3-Qi2a_60',
    title: 'Como Cuidar da Pele com Acne',
    description: 'Um guia com passos essenciais para tratar a acne e manter a pele saudável e equilibrada.'
  },
  {
    id: 'e_w-RapI3y0',
    title: 'Skincare Básico para Pele com Acne',
    description: 'Comece com o pé direito! Uma rotina simples e poderosa para iniciantes no combate à acne.'
  },
  {
    id: 'B6a-i6x7h8E',
    title: 'Produtos que Salvaram Minha Pele Acneica',
    description: 'Descubra produtos que fizeram a diferença e podem ajudar na sua jornada para uma pele livre.'
  }
];

export default function SkincaresPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Videoteca Skincare
        </h1>
        <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">
          Aprenda com especialistas e aprimore sua rotina com as melhores dicas de cuidados para a pele.
        </p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {videos.map((video) => (
          <Card key={video.id} className="overflow-hidden shadow-lg border-primary/20">
            <div className="aspect-video relative">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <CardHeader>
              <CardTitle>{video.title}</CardTitle>
              <CardDescription>{video.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
