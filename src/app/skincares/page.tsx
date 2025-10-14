
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const videos = [
  {
    embedUrl: 'https://player.vimeo.com/video/1127339690?title=0',
    title: 'Rotina de skincare para pele com acne',
    description: 'Aprenda uma rotina completa para controlar a oleosidade e combater a acne de forma eficaz.'
  },
  {
    embedUrl: 'https://www.youtube.com/embed/f8VWaAZvYps?title=0',
    title: 'SKINCARE DA NOITE: O passo a passo da minha rotina de SKIN CARE DA NOITE',
    description: 'Dicas e produtos para uma rotina de cuidados diários focada em peles com tendência à acne.'
  },
  {
    embedUrl: 'https://player.vimeo.com/video/1127342442?title=0',
    title: 'Cuidados Essenciais para a Pele',
    description: 'Descubra passos fundamentais para manter sua pele saudável e radiante no dia a dia.'
  },
  {
    embedUrl: 'https://player.vimeo.com/video/1127343611?title=0',
    title: 'Rotina de Skincare para Pele Oleosa e com Acne',
    description: 'Comece com o pé direito! Uma rotina simples e poderosa para iniciantes no combate à acne.'
  },
  {
    embedUrl: 'https://player.vimeo.com/video/1127344424?title=0',
    title: 'VOCE quer ter a PELE melhor',
    description: 'Descubra produtos que fizeram a diferença e podem ajudar na sua jornada para uma pele livre.'
  },
  {
    embedUrl: 'https://player.vimeo.com/video/1127345933?title=0',
    title: 'MINHA ROTINA DE SKIN CARE + PRODUTOS QUE EU USO ✨ Como venci as espinhas',
    description: 'Dicas práticas para uma rotina de cuidados faciais noturna com produtos naturais.'
  },
  {
    embedUrl: 'https://player.vimeo.com/video/1127346870?title=0',
    title: 'NÃO COMPRE seus produtos de skincare ANTES de ver esse vídeo',
    description: 'Aprenda o que é realmente essencial para fazer escolhas inteligentes e eficazes na hora de comprar seus produtos.'
  },
  {
    embedUrl: 'https://player.vimeo.com/video/1127349576',
    title: 'Quando começar a fazer skincare (cuidados com a pele)?',
    description: 'Um guia completo de ingredientes naturais para tratar a acne e clarear manchas.'
  },
  {
    embedUrl: 'https://player.vimeo.com/video/1127348557?title=0',
    title: 'APRENDA como MONTAR uma ROTINA de CUIDADOS com a PELE',
    description: 'Dicas práticas para uma rotina de cuidados faciais noturna com produtos naturais.'
  },
  {
    embedUrl: 'https://player.vimeo.com/video/1127349370?title=0',
    title: 'Skin care da manhã RÁPIDO E FÁCIL PARA O DIA A DIA ',
    description: 'Um guia completo para cuidar da sua pele acneica de forma natural e eficaz.'
  }
];

export default function SkincaresPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Skincares e Dicas
        </h1>
        <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">
          Aprenda com especialistas e aprimore sua rotina com as melhores dicas de cuidados para a pele.
        </p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {videos.map((video, index) => (
          <Card key={index} className="overflow-hidden shadow-lg border-2 border-primary">
            <div className="aspect-video relative">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={video.embedUrl}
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
