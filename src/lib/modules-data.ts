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
    title: 'Módulo 1 – Limpeza e Desintoxicação',
    description: 'Elimine toxinas internas e prepare a pele.',
    image: findImage('module-1'),
    levels: [
      {
        id: '1-1',
        title: 'Nível 1: Fundamentos da desintoxicação natural',
        description: 'Entenda os princípios para limpar seu corpo de dentro para fora.',
        content: [
            { type: 'text', value: 'A desintoxicação é o primeiro passo para uma pele livre de acne. Consiste em eliminar toxinas que sobrecarregam o organismo e se manifestam na pele. Vamos focar em hidratação, alimentação limpa e chás depurativos.'},
            { type: 'checklist', value: 'Beba 2L de água por dia; Elimine açúcar refinado; Consuma 1 suco verde pela manhã.'}
        ],
      },
      {
        id: '1-2',
        title: 'Nível 2: Receitas naturais',
        description: 'Chás, sucos e alimentos anti-inflamatórios para sua jornada.',
        content: [
             { type: 'text', value: 'Suco Verde Detox: Maçã, couve, gengibre e limão. Chá de Dente-de-Leão: Excelente para o fígado. Salada Colorida: Mix de folhas verdes, beterraba e cenoura.'},
        ],
      },
      {
        id: '1-3',
        title: 'Nível 3: Plano de 7 dias de detox guiado',
        description: 'Um desafio para resetar seu organismo.',
        content: [
            { type: 'challenge', value: 'Siga o plano de refeições e hábitos por 7 dias. Use os lembretes para não se esquecer!'}
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'Módulo 2 – Cuidados Diários e Rotina Natural',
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
        title: 'Nível 3: Criação de rotina personalizada',
        description: 'Gere um plano de cuidados diários baseado nas suas necessidades.',
        content: [
            { type: 'custom', value: 'Responda o questionário para que a IA crie sua rotina ideal. Lembretes serão configurados para te ajudar a manter a consistência.'}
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
        title: 'Nível 3: Desafio de 30 dias',
        description: 'Incorpore novos hábitos e veja a transformação.',
        content: [
            { type: 'challenge', value: 'Complete as tarefas diárias por 30 dias e ganhe pontos. A maior recompensa será sua pele renovada!'}
        ],
      },
    ],
  },
];
