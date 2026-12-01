const projects = [
  {
    title: 'Audio Transcriber MCP Server',
    description: 'Local-first MCP server for high-performance audio transcription with speaker diarization. Runs entirely on-device with GPU acceleration, no cloud APIs required.',
    tags: ['Python', 'FastMCP', 'faster-whisper', 'pyannote.audio', 'PyTorch', 'CUDA', 'FFmpeg'],
    github: 'https://github.com/NikhilMank/Audio_Transcriber_MCP_Server',
  },
  {
    title: 'Expense Tracker MCP Server',
    description: 'Remotely hosted MCP server deployed on fastmcp.cloud that lets AI assistants manage expenses, track budgets, and generate AI-powered financial reports via structured tool calling.',
    tags: ['Python', 'FastMCP', 'SQLite', 'aiosqlite', 'asyncio', 'MCP'],
    github: 'https://github.com/NikhilMank/Expense_Tracker_MCP_Server',
  },
  {
    title: 'AI Portfolio Website with RAG Chatbot',
    description: 'Personal portfolio with an embedded AI chatbot that answers questions about my profile using Retrieval-Augmented Generation.',
    tags: ['React', 'AWS Lambda', 'FAISS', 'Amazon Bedrock', 'LangChain', 'S3', 'CloudFront'],
    github: 'https://github.com/NikhilMank/Portfolio_Website',
  },
  {
    title: 'Production-Grade Azure RAG Chatbot',
    description: 'Enterprise-style RAG chatbot for GDPR Q&A with three-tier answer logic (grounded, hybrid, off-topic), cited sources and a 3D retrieval visualisation. Deployed on Azure Container Apps via GitHub Actions CI/CD. Achieved 0.89 RAGAS faithfulness score and improved answer relevance by 23% through A/B testing.',
    tags: ['Azure OpenAI', 'Azure AI Search', 'FastAPI', 'LangChain', 'Docker', 'Azure Container Apps', 'GitHub Actions', 'RAGAS'],
    github: 'https://github.com/BharAI-Lab/rag_azure_fastapi',
  },
  {
    title: 'Smart Receipt Scanner',
    description: 'Serverless web app for scanning receipts, extracting expense data via OCR, and tracking budgets with a personal analytics dashboard.',
    tags: ['AWS Lambda', 'S3', 'DynamoDB', 'Cognito', 'React', 'Python'],
    github: 'https://github.com/NikhilMank/Smart-Receipt-Scanner',
  },
  {
    title: 'Research Paper Scraper & Newsletter Generator',
    description: 'Full-stack automation platform that retrieves research papers, generates multilingual AI summaries, and delivers PDF newsletters.',
    tags: ['Python', 'OpenAI API', 'Springer API', 'Docker', 'Firebase'],
    github: null,
  },
  {
    title: 'Aerial Anomaly Detection System',
    description: 'AI-based out-of-distribution detection system for aerial perception, validated on real drone flight footage and outlier-exposed data at Fraunhofer IVI.',
    tags: ['PyTorch', 'OpenCV', 'Docker', 'Kubernetes', 'MLflow'],
    github: null,
  },
  {
    title: 'Adversarial Robustness of Vision Models',
    description: 'Improved model robustness against FGSM and PGD attacks. FGSM accuracy improved from 30% to 95%, PGD from 0% to 46%.',
    tags: ['PyTorch', 'FGSM', 'PGD', 'Adversarial Training', 'HPC'],
    github: null,
  },
  {
    title: 'Travel-Agent - AI Trip Planner',
    description: 'Deployed conversational AI trip planner. A LangGraph agent gathers requirements one question at a time, then runs parallel web-search workers (Tavily with DuckDuckGo fallback) to build a day-by-day itinerary with budget breakdown. React frontend on S3 and CloudFront, FastAPI on Lambda behind API Gateway, DynamoDB for chats and agent checkpoints, JWT auth with per-user chat isolation.',
    tags: ['Python', 'LangGraph', 'LangChain', 'Claude Haiku 5.5', 'Amazon Bedrock', 'FastAPI', 'AWS Lambda', 'DynamoDB', 'API Gateway', 'React', 'CloudFront', 'Tavily', 'DuckDuckGo'],
    github: 'https://github.com/NikhilMank/Travel-Agent',
  },
  {
    title: 'Telefonassistent — German Voice Service Agent',
    status: 'In progress',
    description: 'Work-in-progress German-language inbound service-call voice agent, built fully local on a 4GB GPU. Planned pipeline: LiveKit (WebRTC) transport, Silero VAD, faster-whisper STT, Qwen2.5-3B via Ollama, and Piper TTS, with Prometheus and OpenTelemetry latency metrics. Hardware latency benchmark and the browser-to-agent audio echo path are done; speech recognition is next.',
    tags: ['Python', 'LiveKit', 'WebRTC', 'faster-whisper', 'Ollama', 'Piper TTS', 'Silero VAD', 'Docker'],
    github: null,
  },
  {
    title: 'Pricing Recommendation Assistant',
    description: 'Estimates price sensitivity for 59 products across 3 markets with per-product Poisson models, recommends profit-maximising prices inside tested price ranges, and explains each one with LangGraph agents. Confidence tiers and guardrails are code rules, and an evaluation script gates the keyless CI/CD deploy to Google Cloud Run.',
    tags: ['Python', 'statsmodels', 'FastAPI', 'LangGraph', 'Vertex AI Gemini', 'React', 'Plotly', 'Docker', 'Cloud Run', 'Terraform', 'GitHub Actions'],
    github: null,
  },
  {
    title: 'Resume Builder',
    description: 'Free, local resume generator with real-text PDFs, English and German profiles, and tailored variants that can only reorder or reword existing facts. Available as an MCP server for AI assistants and as a local web app with live preview.',
    tags: ['Python', 'FastMCP', 'FastAPI', 'Playwright', 'Jinja2', 'Pydantic'],
    github: null,
  },
  {
    title: 'JobTracker and Gmail MCP Servers',
    description: 'MCP servers that let an AI assistant scrape job postings into a local SQLite tracker (with SSRF protection and robots.txt respected) and manage Gmail with dry-run-first bulk actions that can be undone from action logs.',
    tags: ['Python', 'FastMCP', 'Crawl4AI', 'SQLite', 'Gmail API', 'OAuth'],
    github: null,
  },
  {
    title: 'Web Scraping MCP Server',
    description: 'Local Firecrawl-style MCP server on Crawl4AI with scrape, map, crawl, screenshot and structured-extraction tools, lazy browser start-up, SSRF protection and persisted crawl jobs.',
    tags: ['Python', 'FastMCP', 'Crawl4AI', 'aiosqlite'],
    github: null,
  },
  {
    title: 'AppBlocker',
    status: 'In progress',
    description: 'Personal Android app that shows a breathing pause before distracting apps open, in the style of OneSec. Built with an accessibility-service overlay; interception works on the emulator, and rules, schedules and limits are planned.',
    tags: ['Kotlin', 'Jetpack Compose', 'Android Accessibility Service'],
    github: null,
  }
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-900 dark:text-white">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div key={i} className="bg-gray-100 dark:bg-gray-900 rounded-xl p-6 border border-gray-300 dark:border-gray-800 flex flex-col justify-between hover:border-indigo-500 transition-colors">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">{project.title}</h3>
                {project.status && (
                  <span className="inline-block mb-3 px-2 py-1 text-xs font-medium bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400 rounded-md border border-amber-200 dark:border-amber-800">
                    {project.status}
                  </span>
                )}
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 text-xs bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-md border border-indigo-200 dark:border-indigo-800">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="mt-4 text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
                  View on GitHub →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
