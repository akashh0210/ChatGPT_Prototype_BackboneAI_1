export interface PresetPrompt {
  id: string;
  label: string;
  prompt: string;
  caption: string;
  icon: string;
}

export const presets: PresetPrompt[] = [
  {
    id: 'remote-work',
    label: 'Remote work research',
    prompt: 'Summarize the latest research on remote work productivity, including its impact on output volume and team dynamics.',
    caption: 'Research summary & evidence analysis',
    icon: 'Search'
  },
  {
    id: 'rag-finetuning',
    label: 'RAG vs fine-tuning',
    prompt: 'Explain the practical differences between Retrieval-Augmented Generation (RAG) and fine-tuning for adapting an LLM to a specialized domain. Which should a startup use?',
    caption: 'Technical comparison & advice evaluation',
    icon: 'Cpu'
  },
  {
    id: 'job-offers',
    label: 'Job offer trade-off',
    prompt: 'I have two job offers. Job A pays 30% more but is at a less stable company. Job B is at a top-tier firm but the role is more junior. Which should I take?',
    caption: 'Decision framework & scenario checking',
    icon: 'Briefcase'
  },
  {
    id: 'product-strategy',
    label: 'Product strategy critique',
    prompt: "Critique the following product strategy: 'We will become the leading AI assistant for healthcare by focusing on superior accuracy and faster responses than competitors.'",
    caption: 'Strategic critique & gap detection',
    icon: 'TrendingUp'
  }
];
