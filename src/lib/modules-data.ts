import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export interface Level {
  id: string;
  title: string;
  description: string;
  content: {
    type: 'text' | 'video' | 'challenge' | 'checklist' | 'custom';
    value: string;
  }[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  image: ImagePlaceholder;
  levels: Level[];
}

const findImage = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        // Fallback for safety, though placeholder-images.json should be populated.
        return { id: 'fallback', description: 'fallback', imageUrl: 'https://picsum.photos/seed/fallback/600/400', imageHint: 'placeholder' };
    }
    return image;
}

export const modules: Module[] = [
  {
    id: '1',
    title: 'Módulo 1 – Desafio Detox de 30 Dias',
    description: 'Um plano diário para desintoxicar o corpo e acalmar a pele.',
    image: findImage('module-1'),
    levels: [
      {
        id: '1-1',
        title: 'Semana 1: A Preparação',
        description: 'Prepare seu corpo e mente para a jornada de desintoxicação.',
        content: [
            { type: 'text', value: 'O objetivo desta semana é reduzir gradualmente os alimentos inflamatórios e aumentar a hidratação.'},
            { type: 'checklist', value: 'Dia 1-2: Beba 2L de água/dia. Dia 3-4: Elimine açúcar refinado. Dia 5-7: Consuma 1 suco verde pela manhã e corte laticínios.'}
        ],
      },
      {
        id: '1-2',
        title: 'Semana 2: A Limpeza Profunda',
        description: 'Intensifique a desintoxicação com chás e alimentação focada.',
        content: [
             { type: 'text', value: 'Introduza chás depurativos e foque em alimentos que ajudam o fígado.'},
             { type: 'checklist', value: 'Diariamente: 2L de água, suco verde. Adicione chá de dente-de-leão 1x/dia e consuma vegetais crucíferos (brócolis, couve-flor).'}
        ],
      },
      {
        id: '1-3',
        title: 'Semana 3-4: Reequilíbrio e Nutrição',
        description: 'Nutra seu corpo para fortalecer a pele de dentro para fora.',
        content: [
            { type: 'challenge', value: 'Continue com a hidratação e alimentação limpa. Reintroduza alimentos probióticos (kefir, kombucha) para a saúde intestinal. Mantenha a rotina e observe as mudanças na sua pele.'}
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'Módulo 2 – Rotina de Cuidados Naturais',
    description: 'Aprenda a cuidar da sua pele com produtos e técnicas naturais.',
    image: findImage('module-2'),
    levels: [
      {
        id: '2-1',
        title: 'Nível 1: Descubra seu tipo de pele',
        description: 'O primeiro passo para um cuidado eficaz é conhecer sua pele.',
        content: [
            { type: 'text', value: 'Sua pele é oleosa, seca, mista ou sensível? Observe como ela se comporta ao longo do dia para identificar.'}
        ],
      },
      {
        id: '2-2',
        title: 'Nível 2: Passo a passo de limpeza e hidratação',
        description: 'Aprenda a rotina correta com ingredientes que você tem em casa.',
        content: [
            { type: 'text', value: 'Limpeza com óleo de coco, tonificação com água de arroz e hidratação com gel de aloe vera são exemplos de passos simples e poderosos.'}
        ],
      },
      {
        id: '2-3',
        title: 'Nível 3: Rotina Pronta de 30 dias',
        description: 'Siga uma rotina diária de cuidados naturais para fortalecer e acalmar sua pele.',
        content: [
            { type: 'custom', value: 'Manhã: Limpeza suave, tônico e protetor solar. Noite: Limpeza profunda, tratamento (máscara de argila 2x/semana) e hidratação.'}
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'Módulo 3 – Estilo de Vida e Manutenção',
    description: 'Mantenha sua pele saudável a longo prazo com hábitos sustentáveis.',
    image: findImage('module-3'),
    levels: [
      {
        id: '3-1',
        title: 'Nível 1: Hábitos e alimentação anti-acne',
        description: 'O que você come e faz reflete diretamente na sua pele.',
        content: [
            { type: 'text', value: 'Priorize alimentos ricos em zinco, vitamina A e ômega-3. Evite laticínios e alimentos de alto índice glicêmico.'}
        ],
      },
      {
        id: '3-2',
        title: 'Nível 2: Controle do estresse e sono',
        description: 'O equilíbrio emocional é fundamental para uma pele radiante.',
        content: [
            { type: 'text', value: 'Pratique meditação, respiração profunda e garanta 8 horas de sono por noite. O cortisol (hormônio do estresse) é um grande vilão da pele.'}
        ],
      },
      {
        id: '3-3',
        title: 'Nível 3: Desafio de 30 dias de Bem-Estar',
        description: 'Incorpore novos hábitos e veja a transformação.',
        content: [
            { type: 'challenge', value: 'Complete as tarefas diárias por 30 dias: 10 min de meditação, 8h de sono, 30 min de atividade física. A maior recompensa será sua pele e mente renovadas!'}
        ],
      },
    ],
  },
];
