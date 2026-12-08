const projects = [
  {
    id: 'krishi-seva', title: 'KrishiSeva Agent', featured: true,
    label: 'AI · AGRITECH',
    description: 'A weather-aware, multi-agent crop disease advisor. Farmers upload a leaf photo and get a diagnosis and practical guidance in seconds.',
    stack: ['Google ADK', 'Gemini Vision', 'Python', 'Weather MCP'],
    github: 'https://github.com/gowthamkumarratcha/KrishiSeva-Agent',
    live: 'https://gowthamratcha-krishiseva-pro.hf.space/', liveLabel: 'Try the app',
    image: '/projects/krishi-seva-cover.png', repositoryName: 'KrishiSeva-Agent',
  },
  {
    id: 'saferoute', title: 'SafeRoute', featured: true,
    label: 'FULL STACK · CIVIC TECH',
    description: 'A community road hazard awareness platform for reporting potholes, broken streetlights and blocked footpaths, then checking nearby hazards and safer routes.',
    stack: ['FastAPI', 'Supabase', 'PostGIS', 'Leaflet', 'HTMX'],
    github: 'https://github.com/gowthamkumarratcha/SafeRoute',
    live: 'https://saferoute-fjnu.onrender.com', liveLabel: 'Open SafeRoute',
    image: '/projects/saferoute-cover.png', repositoryName: 'SafeRoute',
  },
  {
    id: 'rama-ai', title: 'RAMA AI', featured: true,
    label: 'PYTHON · VOICE ASSISTANT',
    description: 'A terminal-based voice assistant prototype with spoken commands, local Ollama chat, weather lookup, notes, a to-do list and desktop shortcuts. A focused prototype I plan to expand.',
    stack: ['Python', 'Ollama', 'Speech Recognition', 'pyttsx3'],
    github: 'https://github.com/gowthamkumarratcha/RAMA-AI-Assistant',
    live: 'https://github.com/gowthamkumarratcha/RAMA-AI-Assistant', liveLabel: 'View source',
    image: '/projects/rama-terminal.svg', repositoryName: 'RAMA-AI-Assistant',
  },
  {
    id: 'budget-byte', title: 'BudgetByte',
    label: 'LIVE PRODUCT · FINTECH',
    description: 'A student finance dashboard for multi-currency expense tracking, budget insights, receipt scanning and cloud sync—designed to make everyday spending easier to understand.',
    stack: ['React', 'Vite', 'Firebase', 'Recharts'],
    github: 'https://github.com/gowthamkumarratcha/BudgetByte',
    live: 'https://budget-byte.netlify.app/', liveLabel: 'Try BudgetByte',
    image: '/projects/budgetbyte-cover.png', repositoryName: 'BudgetByte',
  },
];

export default projects;
