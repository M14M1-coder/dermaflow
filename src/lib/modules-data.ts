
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
    description: 'Liberte sua pele de toxinas e impurezas para uma base renovada.',
    image: findImage('module-1'),
    levels: [
      {
        id: '1-1',
        title: 'Nível 1: Desvendando sua Pele',
        description: 'Aprenda a identificar seu tipo de pele e suas necessidades.',
        content: [
            { type: 'text', value: 'Observe sua pele ao longo do dia. Ela fica brilhante (oleosa), repuxa (seca) ou um misto dos dois (mista)?'},
            { type: 'challenge', value: 'Anote por 3 dias como sua pele se sente pela manhã, tarde e noite.'}
        ],
      },
      {
        id: '1-2',
        title: 'Nível 2: O Poder da Água',
        description: 'A hidratação é o segredo número um para uma pele radiante.',
        content: [
             { type: 'text', value: 'Beber água suficiente ajuda a eliminar toxinas e manter a elasticidade da pele.'},
             { type: 'checklist', value: 'Beba 2 litros de água por dia.'}
        ],
      },
      {
        id: '1-3',
        title: 'Nível 3: Alimentação Amiga da Pele',
        description: 'Descubra os alimentos que nutrem e protegem sua pele.',
        content: [
            { type: 'text', value: 'Alimentos ricos em antioxidantes, como frutas vermelhas e folhas verdes, combatem os radicais livres.'},
            { type: 'challenge', value: 'Adicione uma porção de frutas vermelhas ao seu café da manhã por uma semana.'}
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
        title: 'Nível 1: Limpeza Suave',
        description: 'O primeiro passo para uma pele saudável é a limpeza correta.',
        content: [
            { type: 'text', value: 'Use produtos naturais como óleos vegetais (coco, amêndoas) para remover a maquiagem e impurezas sem agredir a pele.'}
        ],
      },
      {
        id: '2-2',
        title: 'Nível 2: Tonificação e Equilíbrio',
        description: 'Restaure o pH da sua pele e prepare-a para a hidratação.',
        content: [
            { type: 'text', value: 'Água de arroz ou chá de camomila frio são excelentes tônicos naturais.'}
        ],
      },
      {
        id: '2-3',
        title: 'Nível 3: Hidratação Profunda',
        description: 'Nutra sua pele com ingredientes puros e eficazes.',
        content: [
            { type: 'text', value: 'Gel de aloe vera (babosa) puro é um hidratante poderoso e calmante para todos os tipos de pele.'}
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
        title: 'Nível 1: O Impacto do Estresse',
        description: 'Entenda como o estresse afeta sua pele e como gerenciá-lo.',
        content: [
            { type: 'text', value: 'O estresse aumenta o cortisol, que pode levar à acne. Práticas de relaxamento são essenciais.'}
        ],
      },
      {
        id: '3-2',
        title: 'Nível 2: A Importância do Sono',
        description: 'É durante o sono que sua pele se regenera e se repara.',
        content: [
            { type: 'text', value: 'Tente dormir de 7 a 8 horas por noite. A falta de sono pode causar olheiras e pele sem brilho.'}
        ],
      },
      {
        id: '3-3',
        title: 'Nível 3: Criando Hábitos Duradouros',
        description: 'Integre os aprendizados na sua vida para resultados permanentes.',
        content: [
            { type: 'challenge', value: 'Escolha 3 hábitos dos módulos e pratique-os por 21 dias seguidos para que se tornem parte da sua rotina.'}
        ],
      },
    ],
  },
];
