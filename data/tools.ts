export type Tool = {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
  tags: string[];
  logo: string; // emoji or character symbol
  free: boolean;
  rating: number;
  pricing: string;
  details: string;
  features: string[];
  glowColor: "violet" | "fuchsia" | "amber" | "emerald" | "cyan" | "blue";
};

export type Category = {
  slug: string;
  label: string;
  description: string;
  glowColor: "violet" | "fuchsia" | "amber" | "emerald" | "cyan" | "blue" | "indigo";
  gradient: string;
};

export const categories: Category[] = [
  { 
    slug: "all", 
    label: "✨ All Tools", 
    description: "Browse the ultimate collection of cutting-edge AI utilities.",
    glowColor: "indigo",
    gradient: "from-indigo-500/20 to-purple-500/20"
  },
  { 
    slug: "image-editing", 
    label: "🖼️ Image Editing", 
    description: "Generate stunning artwork, remove backgrounds, and edit photos using AI.",
    glowColor: "violet",
    gradient: "from-violet-500/20 to-purple-500/20"
  },
  { 
    slug: "video-generation", 
    label: "🎬 Video Generation", 
    description: "Create high-fidelity videos, animations, and cinematic clips from text.",
    glowColor: "fuchsia",
    gradient: "from-fuchsia-500/20 to-pink-500/20"
  },
  { 
    slug: "writing", 
    label: "✍️ Writing & Content", 
    description: "Craft articles, marketing copies, and social posts with generative writing tools.",
    glowColor: "amber",
    gradient: "from-amber-500/20 to-orange-500/20"
  },
  { 
    slug: "code", 
    label: "💻 Code & Dev", 
    description: "Boost developer speed with smart completions, testing, and debugging tools.",
    glowColor: "emerald",
    gradient: "from-emerald-500/20 to-teal-500/20"
  },
  { 
    slug: "audio", 
    label: "🎵 Audio & Music", 
    description: "Generate sound effects, backing tracks, voiceovers, and text-to-speech models.",
    glowColor: "cyan",
    gradient: "from-cyan-500/20 to-blue-500/20"
  },
  { 
    slug: "chatbot", 
    label: "🤖 Chatbots & Assistants", 
    description: "Interact with intelligent conversational models for brainstorming and support.",
    glowColor: "blue",
    gradient: "from-blue-500/20 to-indigo-500/20"
  },
];

export const tools: Tool[] = [
  {
    id: "1",
    name: "Midjourney",
    description: "AI image generation from text prompts with stunning artistic quality.",
    url: "https://midjourney.com",
    category: "image-editing",
    tags: ["image", "art", "creative"],
    logo: "🎨",
    free: false,
    rating: 4.9,
    pricing: "Paid ($10/mo)",
    details: "Midjourney is an independent research lab exploring new mediums of thought and expanding the imaginative powers of the human species. It generates high-resolution, photorealistic, and creative artworks directly from conversational prompts in Discord.",
    features: [
      "Vibrant community & Discord integration",
      "Stunning details & hyper-realism",
      "Advanced parameters (aspect ratio, styling, weights)",
      "Image-to-image variations & blend tools"
    ],
    glowColor: "violet",
  },
  {
    id: "2",
    name: "Adobe Firefly",
    description: "AI-powered image editing and generation integrated into Adobe tools.",
    url: "https://firefly.adobe.com",
    category: "image-editing",
    tags: ["image", "adobe", "editing"],
    logo: "🔥",
    free: true,
    rating: 4.6,
    pricing: "Free Tier / Paid",
    details: "Adobe Firefly is a family of creative generative AI models integrated into Adobe products like Photoshop, Illustrator, and Express. It enables creators to perform generative fill, text-to-image, and vector recoloring with full commercial-use safety.",
    features: [
      "Generative Fill in Photoshop",
      "Safe for commercial usage",
      "Text-to-Vector graphic creation",
      "Template creation and background removal"
    ],
    glowColor: "violet",
  },
  {
    id: "3",
    name: "RunwayML",
    description: "Generate and edit videos using AI with cinematic quality.",
    url: "https://runwayml.com",
    category: "video-generation",
    tags: ["video", "generation", "editing"],
    logo: "🎥",
    free: true,
    rating: 4.8,
    pricing: "Free Credits / Paid",
    details: "Runway Gen-2 and Gen-3 represent the next major shift in creative content generation. Users can create films, animations, motion graphics, and effects using simple text, images, or source video prompts directly in the browser.",
    features: [
      "Gen-2 and Gen-3 text-to-video engines",
      "Frame interpolation and upscale tools",
      "Inpainting (remove objects from videos)",
      "Motion tracking and custom avatar training"
    ],
    glowColor: "fuchsia",
  },
  {
    id: "4",
    name: "Sora",
    description: "OpenAI's text-to-video model for realistic video generation.",
    url: "https://sora.com",
    category: "video-generation",
    tags: ["video", "openai", "text-to-video"],
    logo: "🌀",
    free: false,
    rating: 4.9,
    pricing: "Enterprise / Waitlist",
    details: "Sora is an AI model that can create realistic and imaginative scenes from text instructions. Sora is able to generate videos up to a minute long while maintaining high visual quality and adherence to the user's prompt.",
    features: [
      "Physical world modeling capabilities",
      "Up to 60-second video segments",
      "Consistent character retention",
      "Complex camera motions and cinematic pans"
    ],
    glowColor: "fuchsia",
  },
  {
    id: "5",
    name: "ChatGPT",
    description: "Conversational AI for writing, brainstorming, and problem solving.",
    url: "https://chatgpt.com",
    category: "chatbot",
    tags: ["chat", "writing", "assistant"],
    logo: "🤖",
    free: true,
    rating: 4.8,
    pricing: "Free / Plus ($20/mo)",
    details: "ChatGPT is a state-of-the-art conversational AI developed by OpenAI. It excels at answering complex questions, coding support, content composition, language translation, data analysis, and customizable custom GPT assistants.",
    features: [
      "Access to GPT-4o and dynamic search",
      "Voice mode conversation",
      "File and image upload analysis",
      "Custom GPTs store"
    ],
    glowColor: "blue",
  },
  {
    id: "6",
    name: "GitHub Copilot",
    description: "AI pair programmer that suggests code in real time inside your editor.",
    url: "https://github.com/features/copilot",
    category: "code",
    tags: ["code", "github", "autocomplete"],
    logo: "👾",
    free: false,
    rating: 4.7,
    pricing: "Paid ($10/mo)",
    details: "GitHub Copilot is a cloud-based artificial intelligence tool developed by GitHub and OpenAI. It assists users of Visual Studio Code, Neovim, and JetBrains IDEs by autocompleting, refactoring, and explaining blocks of code on-the-fly.",
    features: [
      "Line & function autocompletion",
      "Chat interface in-IDE for code analysis",
      "Unit test generation",
      "Multiple IDE support (VS Code, JetBrains, Xcode)"
    ],
    glowColor: "emerald",
  },
  {
    id: "7",
    name: "ElevenLabs",
    description: "Realistic AI voice generation and text-to-speech platform.",
    url: "https://elevenlabs.io",
    category: "audio",
    tags: ["voice", "tts", "audio"],
    logo: "🎙️",
    free: true,
    rating: 4.8,
    pricing: "Free Tier / Paid",
    details: "ElevenLabs is the leading AI speech and audio model builder. It transforms text into extremely natural, expressive voices, clones existing user voices, and automatically translates video voice tracks into 30+ languages.",
    features: [
      "Unmatched voice inflection & emotion",
      "Custom voice cloning (Instant & Professional)",
      "High-speed, low-latency API integration",
      "Video translation & dubbing tools"
    ],
    glowColor: "cyan",
  },
  {
    id: "8",
    name: "Jasper AI",
    description: "AI writing assistant for marketing copy, blogs, and long-form content.",
    url: "https://jasper.ai",
    category: "writing",
    tags: ["writing", "marketing", "content"],
    logo: "✍️",
    free: false,
    rating: 4.5,
    pricing: "Paid ($39/mo)",
    details: "Jasper is an AI copilot tailored for marketing teams. It understands your brand voice, writes emails, blog layouts, ad creatives, and automatically aligns all generated items with your core brand voice criteria.",
    features: [
      "Custom Brand Voice learning",
      "Dozens of marketing templates",
      "SEO surfer integration",
      "Team collaboration boards"
    ],
    glowColor: "amber",
  },
  {
    id: "9",
    name: "v0 by Vercel",
    description: "Generative UI system that builds modern, responsive React code from text.",
    url: "https://v0.dev",
    category: "code",
    tags: ["code", "ui", "react", "tailwind"],
    logo: "⚡",
    free: true,
    rating: 4.8,
    pricing: "Free Tier / Paid",
    details: "v0 by Vercel is a generative user interface system based on shadcn/ui and Tailwind CSS. It allows designers and developers to describe a component, generate code immediately, and download or copy it into their codebase.",
    features: [
      "React, Tailwind & Radix UI generation",
      "Interactive components with preview",
      "Add layouts, grids, or dark mode",
      "One-click copy or npx install commands"
    ],
    glowColor: "emerald",
  },
  {
    id: "10",
    name: "Suno AI",
    description: "Generate complete, professional-sounding songs including vocals and instrumentation.",
    url: "https://suno.com",
    category: "audio",
    tags: ["music", "song", "audio"],
    logo: "🎵",
    free: true,
    rating: 4.7,
    pricing: "Free Credits / Paid",
    details: "Suno AI breaks down the barrier to music creation. By combining voice models and instrumentation generators, it produces fully formatted 2-minute songs (verse, chorus, bridge) in any style based on user prompts.",
    features: [
      "Generates vocals, lyrics, and instrumentals",
      "Supports various musical genres",
      "Custom lyrics entry",
      "High-quality WAV audio downloads"
    ],
    glowColor: "cyan",
  }
];
