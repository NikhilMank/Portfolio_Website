const skillGroups = [
  {
    category: 'Programming',
    skills: ['Python', 'C++', 'SQL', 'Bash', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'ML / DL Frameworks',
    skills: ['PyTorch', 'TensorFlow', 'HuggingFace', 'Scikit-learn', 'OpenCV', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'statsmodels', 'TensorBoard', 'Weights & Biases', 'MLflow'],
  },
  {
    category: 'Computer Vision',
    skills: ['Object Detection', 'Semantic Segmentation', 'Anomaly Detection', 'Out-of-Distribution Detection', 'Adversarial Robustness', 'Uncertainty Estimation', 'Aerial Perception', 'Image Processing', 'AutoEncoders', 'Flow Networks'],
  },
  {
    category: 'LLM / GenAI',
    skills: ['NLP', 'LLMs', 'Prompt Engineering', 'Transformers', 'LLM Fine-tuning', 'Model Serving', 'Claude API', 'Claude Code', 'Whisper', 'Ollama', 'Codex', 'Copilot'],
  },
  {
    category: 'RAG & Agentic AI',
    skills: ['LangChain', 'LangGraph', 'LangSmith', 'Amazon Bedrock Agentcore', 'Azure AI Foundry', 'Vertex AI (Gemini)', 'FastMCP', 'FastAPI', 'Streamlit', 'RAGAS', 'Tavily API', 'DuckDuckGo API', 'Parallelism', 'ReAct agents'],
  },
  {
    category: 'Databases & Retrieval',
    skills: ['PostgreSQL', 'MongoDB', 'FAISS', 'ChromaDB', 'Azure AI Search', 'Neo4j'],
  },
  {
    category: 'Cloud & Deployment',
    skills: ['AWS', 'Azure', 'Google Cloud (Cloud Run)', 'Docker', 'Kubernetes', 'Terraform (IaC)', 'CloudFormation (IaC)', 'GitHub Actions', 'GitLab', 'CI/CD Pipelines', 'Linux'],
  },
  {
    category: 'Backend Engineering',
    skills: ['REST APIs', 'FastAPI', 'Microservices', 'Serverless Architectures', 'Containerized Services'],
  },
  {
    category: 'Monitoring & Observability',
    skills: ['CloudWatch', 'Grafana', 'Prometheus'],
  },
  {
    category: 'Frontend',
    skills: ['React', 'Plotly', 'JavaScript', 'HTML', 'CSS', 'Streamlit'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-900 dark:text-white">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map(group => (
            <div key={group.category} className="bg-gray-100 dark:bg-gray-900 rounded-xl p-6 border border-gray-300 dark:border-gray-800">
              <h3 className="text-indigo-600 dark:text-indigo-400 font-semibold mb-4">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-gray-700 dark:text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
