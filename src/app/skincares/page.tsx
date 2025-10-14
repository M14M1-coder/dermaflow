
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Youtube } from 'lucide-react';

const videos = [
  {
    id: 'z-DaLd2n_pI',
    title: 'Rotina de skincare para pele com acne',
    description: 'Aprenda uma rotina completa para controlar a oleosidade e combater a acne de forma eficaz.'
  },
  {
    id: 'f8VWaAZvYps',
    title: 'Minha Rotina de Skincare para o Controle da Acne',
    description: 'Dicas e produtos para uma rotina de cuidados diários focada em peles com tendência à acne.'
  },
  {
    id: 'w3HYb3LpS_o',
    title: 'Rotina de Skincare para Manter a Acne Controlada',
    description: 'Um guia com passos essenciais para tratar a acne e manter a pele saudável e equilibrada.'
  },
  {
    id: 'YgUu5df-jC0',
    title: 'Rotina de Skincare para Pele Oleosa e com Acne',
    description: 'Comece com o pé direito! Uma rotina simples e poderosa para iniciantes no combate à acne.'
  },
  {
    id: 'qK2P3-b-3Lw',
    title: 'OBRIGATÓRIO para tratamento da ACNE',
    description: 'Descubra produtos que fizeram a diferença e podem ajudar na sua jornada para uma pele livre.'
  },
  {
    id: 'wS6j6aVef1Y',
    title: 'Rotina de Skincare Natural para Pele Oleosa',
    description: 'Controle a oleosidade e a acne com ingredientes que você tem em casa.'
  },
  {
    id: 'Qj5aG3y0_ac',
    title: 'Como Fazer Máscaras Caseiras para Acne',
    description: 'Aprenda 3 receitas de máscaras naturais e potentes para secar espinhas.'
  },
  {
    id: 'o_H-e1Jg-uE',
    title: 'Cuidados com a Pele: Produtos Naturais para Acne',
    description: 'Um guia completo de ingredientes naturais para tratar a acne e clarear manchas.'
  },
  {
    id: '6X_g3ag1p-A',
    title: 'Rotina de Skincare Natural para Pele Oleosa',
    description: 'Dicas práticas para uma rotina de cuidados faciais noturna com produtos naturais.'
  },
  {
    id: 'J_3-Qi2a_60',
    title: 'Como Cuidar da Pele com Acne',
    description: 'Um guia completo para cuidar da sua pele acneica de forma natural e eficaz.'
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
          <Card key={video.id} className="overflow-hidden shadow-lg border-2 border-primary">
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
