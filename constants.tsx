
import { ServiceCard, Stat, Testimonial } from './types';

export const STATS: Stat[] = [
  { value: '142+', label: 'HOURS SYNTHESIZED' },
  { value: '1,239', label: 'APPOINTMENTS BOOKED' },
  { value: '63%', label: 'GAIN EFFICIENCY' },
  { value: '2.4s', label: 'AVERAGE RESPONSE TIME' },
];

export const SERVICES: ServiceCard[] = [
  {
    title: 'Cognitive Architecture',
    description: 'AI systems that create the foundation of your business and work towards scaling',
    icon: '✺',
  },
  {
    title: 'Process Synthesis',
    description: 'We merge human workflows with high-precision machine logic for fast tracked results',
    icon: '⛓',
  },
  {
    title: 'Data Driven Approach',
    description: 'Deploy adaptive agents that anticipate operational bottlenecks before they happen using data',
    icon: '📡',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Actually useful synthesis.",
    content: "SynthesisAI built us a custom system that actually handles our leads and saves me time.",
    author: "SARAH J.",
    role: "CLINICAL DIRECTOR",
    avatar: "https://picsum.photos/seed/sarah/150/150",
    rating: 5,
  },
  {
    quote: "Seamless and effective.",
    content: "The ROI was clear in week two. Our entire workflow is streamlined and makes my life 10x easier.",
    author: "MARCUS K.",
    role: "OPERATIONS LEAD",
    avatar: "https://picsum.photos/seed/marcus/150/150",
    rating: 5,
  },
  {
    quote: "The future is now.",
    content: "Our calendar has never been booked like this before, only took a couple weeks to go up and and up.",
    author: "KATE T.",
    role: "FOUNDING PARTNER",
    avatar: "https://picsum.photos/seed/leo/150/150",
    rating: 5,
  },
];
