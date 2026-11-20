# projects.md

# Projects

## Audio Transcriber MCP Server

Built a local-first MCP (Model Context Protocol) server for high-performance audio transcription and speaker-aware speech processing using faster-whisper and pyannote.audio.

The system enables AI assistants and MCP-compatible clients to transcribe audio files locally without sending data to external cloud services, improving privacy, offline usability, and performance control.

### Problem Solved

Most speech transcription services rely on external APIs, requiring users to upload potentially sensitive audio data to cloud platforms.

There is also limited interoperability between transcription systems and modern AI agent tooling ecosystems.

### Solution

Developed a local MCP-compatible transcription server that exposes speech-processing capabilities through standardized MCP tool interfaces.

The system supports:
- plain transcription
- timestamped transcription
- speaker diarization
- batch folder transcription

while running entirely on the user's own machine.

### Features

- Local-first audio transcription
- Speaker diarization with pyannote.audio
- Timestamped transcription output
- Batch transcription for folders
- Multiple audio format support
- Lazy model loading for memory optimization
- GPU acceleration support via CUDA
- Apple Silicon support via MPS
- Offline diarization model support
- MCP-compatible AI tooling integration

### Architecture & Engineering Details

- Implemented lazy initialization for Whisper and diarization pipelines to reduce startup overhead and memory usage
- Added automatic hardware-aware execution using CPU, CUDA, or Apple MPS backends
- Used `faster-whisper` for optimized inference performance
- Integrated FFmpeg-based preprocessing for consistent audio loading and resampling
- Built speaker assignment logic by aligning transcription timestamps with pyannote diarization segments
- Added configurable model selection through environment variables
- Supported fully offline execution after one-time model download

### Technologies

- Python
- FastMCP
- faster-whisper
- pyannote.audio
- FFmpeg
- PyTorch
- NumPy
- CUDA
- Apple MPS
- Hugging Face models

### Skills Demonstrated

- AI infrastructure engineering
- Local AI systems
- Speech AI pipelines
- MCP server development
- GPU-aware optimization
- Audio preprocessing
- Multimodal AI tooling
- Backend systems engineering
- Offline-first AI architecture

---

## Expense Tracker MCP Server

Designed and deployed a remotely hosted MCP (Model Context Protocol) expense tracking server that enables AI assistants to manage, analyze, and summarize financial data through structured tool calling and natural language workflows.

The server is deployed using FastMCP’s remote hosting platform directly from GitHub, demonstrating cloud-based AI tooling deployment and production-style MCP infrastructure engineering.

### Problem Solved

Personal finance tracking tools are often disconnected from AI workflows and require users to manually navigate applications, spreadsheets, or dashboards.

Modern AI agents also require secure and structured interfaces for interacting with financial data while maintaining user isolation and validation controls.

### Solution

Built a remotely deployed MCP server that exposes expense management, budgeting, analytics, and financial insight capabilities through reusable MCP tools.

The system allows AI assistants and MCP-compatible clients to:
- add and manage expenses
- create category budgets
- analyze spending trends
- generate financial summaries
- produce AI-generated monthly reports

through structured natural language interactions.

### Features

- Remote MCP server deployment
- Expense CRUD operations
- Budget tracking and monitoring
- Spending trend analytics
- Category-based expense management
- Recurring expense support
- Monthly financial insights
- AI-generated reporting prompts
- User-isolated financial records
- Structured JSON resources
- HTTP-based MCP transport

### Architecture & Engineering Details

- Built asynchronous MCP tools using `asyncio` and `aiosqlite` for efficient non-blocking database operations
- Designed a multi-user architecture using access-token-based user isolation
- Implemented SQLite-backed persistence with transactional rollback safety
- Added validation layers for dates, budgets, and transaction amounts
- Created analytical SQL aggregation pipelines for:
  - budget tracking
  - category summaries
  - spending trends
  - transaction statistics
- Designed reusable MCP prompts that orchestrate multiple tool calls for AI-generated financial reporting
- Added hierarchical category management using parent-child category relationships
- Implemented MCP resources for structured category discovery
- Added conflict-safe budget upsert logic using SQL `ON CONFLICT`
- Exposed the MCP server over HTTP for remote AI agent integration

### AI Workflow Capabilities

The MCP server supports higher-level AI workflows including:
- automated monthly financial reports
- budget health analysis
- spending trend evaluation
- personalized expense reduction recommendations
- category risk assessment

### Technologies

- Python
- FastMCP
- MCP (Model Context Protocol)
- SQLite
- aiosqlite
- asyncio
- JSON resource management
- HTTP transport APIs

### Skills Demonstrated

- AI agent infrastructure
- Remote MCP deployment
- Async backend engineering
- Financial analytics systems
- Database schema design
- Multi-user backend architecture
- AI tool orchestration
- Structured prompt engineering
- Backend API development
- Production-style Python systems

---

## AI Portfolio Website with RAG Chatbot

I am building an interactive portfolio website that includes a Retrieval-Augmented Generation (RAG) chatbot. The goal of this project is to replace the traditional static resume experience with a conversational interface where recruiters, hiring managers, or collaborators can ask questions about my background, projects, and technical skills.

Instead of reading multiple sections manually, visitors can ask questions such as:

- What cloud experience does Nikhil have?
- Has he worked with Kubernetes?
- What AI systems has he built?
- What makes him suitable for ML or DevOps roles?
- What projects demonstrate production skills?

### Architecture

The system is designed using a modern cloud-native architecture, AWS to be precise:

- React frontend for responsive user experience
- Amazon S3 for static website hosting
- Amazon CloudFront as CDN
- API Gateway for secure API exposure
- AWS Lambda for serverless backend logic
- FAISS as vector database and for vector similarity search
- Amazon Bedrock Titan for embeddings
- Claude via Amazon Bedrock for final response generation

### Key Engineering Areas

- Prompt engineering for professional recruiter-friendly answers
- Resume and project knowledge base ingestion
- Vector search optimization
- Low-cost serverless deployment
- Scalable backend design
- Modern portfolio UX

### Why This Project Matters

This project demonstrates frontend development, backend APIs, cloud architecture, GenAI engineering, and production thinking in one system.

---

## Smart Receipt Scanner

Built a serverless full-stack web application that helps users scan receipts, automatically extract purchase data (using OCR and regular expressions), categorize expenses, and analyze spending behavior.

The project was designed as a practical real-world finance tool and demonstrates cloud-native application development using AWS services.

### Problem Solved

Manual expense tracking is time-consuming, error-prone, and boring. Users often lose receipts or do not analyze spending habits because it is time-taking.

### Solution

Users upload a receipt image and the system automatically extracts relevant information such as:

- Merchant name
- Date
- Total amount
- Expense category

### Features

- OCR text extraction from uploaded receipt images
- Information extraction using Regular Expressions
- Secure user authentication
- Multi-user account support
- Personal dashboard for expense analytics
- Budget tracking by category
- Historical spending trends
- Serverless backend architecture

### Cloud Architecture

- AWS Lambda for processing logic, API backend
- AWS API Gateway for API endpoints
- Amazon S3 for file storage, static website hosting
- DynamoDB for transaction records, user database
- Cognito for authentication and user management

### Skills Demonstrated

- Event-driven architecture
- Serverless backend development
- Cloud security basics
- Full-stack product development
- Data analytics dashboards
- Cost Optimal and high performance architecture

---

## Production-Grade Azure RAG Chatbot

Designed and developed an enterprise-style Retrieval-Augmented Generation chatbot that answers questions about the EU GDPR (Articles and Recitals) with grounded, cited answers.

This project was built to demonstrate modern LLMOps and production RAG system design.

### Core Objective

Enable users to ask natural language questions while grounding responses in trusted indexed documents rather than relying only on base model knowledge, and to degrade gracefully when the dataset does not contain the answer.

### Architecture

- Azure OpenAI (GPT-4o chat and embeddings) for generation
- Azure AI Search as the vector store for document retrieval
- FastAPI backend service
- Lightweight HTML/CSS/JavaScript single-page frontend with source citations and a 3D visualisation of the retrieved chunks
- Docker container deployed to Azure Container Apps
- GitHub Actions CI/CD pipeline that builds the image, pushes it to GitHub Container Registry and updates the Container App

### Three-Tier Answer Logic

- A small LLM call first classifies each question as GDPR-related or not
- Grounded answer: GDPR question with a strong retrieval score is answered from the retrieved context only, with citations
- Hybrid fallback: GDPR question with weak retrieval, or a model that signals the context is insufficient, returns clearly labelled general GDPR guidance
- Off-topic: non-GDPR questions get a short, neutral general answer with no sources

### Key Achievements

- Achieved **0.89 faithfulness score using RAGAS evaluation**
- Improved answer relevance by **23% through A/B testing**
- Reduced hallucination risk through retrieval grounding and a relevance-score threshold
- Production-ready API deployment with automated CI/CD

### Engineering Focus Areas

- Chunking strategy design
- Embedding pipeline optimization
- Prompt tuning for grounded responses
- Retrieval ranking improvements
- Response quality evaluation
- CI/CD automation

### Skills Demonstrated

- RAG architecture design
- LLM evaluation
- Cloud deployment (Azure Container Apps, GitHub Container Registry)
- API engineering
- Experiment-driven optimization
- Azure Cloud Services usage

---

## Research Paper Scraper & Multilingual Newsletter Generator

Built a full-stack automation platform that collects research papers, summarizes them, translates content, and generates polished newsletters in PDF format.

The project was created to improve research discovery and reduce the time required to review large numbers of papers.

### Problem Solved

Researchers often spend too much time manually searching for new publications and reading long technical papers.

### Solution

The system automatically:

1. Retrieves papers from Springer APIs  
2. Extracts metadata  
3. Generates concise summaries using LLM APIs  
4. Translates summaries into multiple languages  
5. Builds downloadable PDF newsletters and sends it as an email

### Features

- Automated research paper discovery
- AI summarization
- Multilingual support
- PDF export with table of contents
- User authentication
- Structured reading workflow
- Customizable newsletter frequency settings
- User profile management for topic preferences
- Multiple newsletter subscription support
- Topic selection and modification capabilities
- Customizable newsletter content configuration
- Personalized content filtering options 

### Technologies

- Python backend
- ChatGPT API integration
- PDF generation libraries
- Authentication layer
- Data automation scripts

### Skills Demonstrated

- API integrations
- Workflow automation
- Prompt engineering
- Document generation
- Full-stack engineering

---

## Aerial Anomaly Detection System

Designed and deployed an AI-based anomaly detection system for aerial perception use cases during my time at Fraunhofer IVI.

The system was intended to improve reliability in real-world autonomous or semi-autonomous scenarios by detecting objects or patterns not present in training data.

The OoD classifier in the module developed by me can be trained along any model with small adjustments and this will work like an evaluator for that model output and flags OoD/Anamolies in the input of the model.

This Module conatains a generator network (Flow Network) that learns the data distribution of the feature space generated by the model from inlier data, and later generates anamolous/OoD samples by sampling from the low-probabilty area of the learned gaussian distribution. This make sure that the generated samples are close to the inlier data so that the OoD classifier can learn the boundary of the inlier data, and the data that is not within the boundary will be classified as OoD.

### Problem Solved

Traditional supervised models may fail when encountering unknown objects or rare environmental situations.

### Solution

Built an anomaly detection pipeline capable of flagging unfamiliar observations in aerial perception data.

### Validation

The module was validated on real drone flight footage and on outlier-exposed data (not in live flight tests), where it successfully identified unseen objects such as animals and food that were not included in the training datasets.

### Additional Enhancements

- Integrated uncertainty estimation
- Improved model confidence awareness
- Increased reliability for decision support
- Reliability-focused design

### Skills Demonstrated

- Research
- Translating research to application
- Computer vision
- Out-of-distribution detection
- Validation on real drone footage
- Safety-aware AI systems
- Applied ML engineering

---

## End-to-End ML Pipelines for Aerial Systems

At Fraunhofer IVI, I also built and maintained production-style machine learning pipelines supporting perception projects.

### Pipeline Stages Included

- Raw data ingestion
- Cleaning and preprocessing
- Training workflows
- Model evaluation
- Experiment tracking
- Packaging models
- Deployment workflows

### Infrastructure Used

- Python
- Docker
- Kubernetes
- Bash scripting
- CI/CD workflows

### Skills Demonstrated

- MLOps practices
- Reproducibility
- Containerization
- Deployment automation
- Scalable AI workflows

---

## Unified Aerial Vision Dataset Engineering

At Technische Hochschule Ingolstadt, I worked on building a cleaner and more effective dataset for downstream computer vision tasks.

### Work Performed

- Combined datasets from multiple aerial viewpoints:
  - top-down
  - frontal
  - oblique
- Cleaned annotations
- Balanced classes
- Improved dataset consistency

### Impact

Helped improve downstream model generalization and detection performance.

### Skills Demonstrated

- Data engineering
- Dataset curation
- Annotation quality control
- ML data pipeline preparation

---

## Adversarial Robustness of Vision Models

At Universität Siegen, I worked on understanding and improving the robustness of computer vision models under adversarial attacks.

### Scope

Evaluated attacks on:

- Grayscale data
- RGB images
- 3D voxel data

### Techniques Used

- FGSM attacks
- PGD attacks
- Adversarial training methods

### Results

- FGSM robustness improved to **95%**
- PGD robustness improved to **46%**

### Skills Demonstrated

- Deep learning research
- Model robustness
- Security-aware AI
- Experimental evaluation
- Scientific problem solving

---

## Travel-Agent — AI Trip Planner

### Overview
A deployed, AI-powered travel agent that plans complete trips through natural conversation. The agent gathers requirements step by step, then orchestrates parallel web-search workers to build a real-time, day-by-day itinerary with a budget breakdown and practical tips.

### How It Works
1. **Detail Gathering** – a conversational subgraph asks one question at a time (departure location, destination, dates, travelers, budget range) and extracts the answers into structured state. It clarifies ambiguous dates (e.g. 07.10) and infers traveler counts.
2. **Readiness Detection** – once all required fields are filled and the user explicitly confirms, the orchestrator triggers the planning pipeline.
3. **Orchestrator Pipeline** – decides which workers are needed and launches them in parallel (flights, accommodation, attractions, food, transport). Each worker performs a web search (Tavily, then DuckDuckGo, then fallback to the LLM's own knowledge) and a downstream LLM call, with exponential back-off retries for Bedrock throttling.
4. **Reducer** – merges the worker results into a coherent day-by-day itinerary with accommodation, budget breakdown and practical tips.

### Key Features
- Natural-language conversation that asks one question at a time
- Automatic date clarification and traveler-count inference
- Parallel research workers with exponential back-off retry handling
- Real-time data via Tavily (primary) and DuckDuckGo (fallback), with the data source shown in the UI
- Persistent conversation state: a custom LangGraph checkpointer backed by DynamoDB
- User accounts with JWT authentication, bcrypt password hashing and per-user chat isolation
- Chat history with multiple conversations per user

### Architecture
- **Parent Graph** – top-level LangGraph graph connecting Detail Gathering, Orchestrator and Reducer
- **Detail Gathering Subgraph** – a ReAct-style LLM agent with dynamically injected prompts, a post-processing extraction LLM and a readiness guard
- **Planner Pipeline** – orchestrator decides the needed workers, each runs in parallel using a thread pool, then the reducer synthesises the final plan
- **Backend** – FastAPI with Mangum running on AWS Lambda behind API Gateway
- **Frontend** – React single-page app hosted on S3 behind CloudFront
- **State** – DynamoDB tables for chats, messages, users and LangGraph checkpoints
- **LLM** – Claude Haiku 4.5 via Amazon Bedrock

### Technologies
- **Python**, **LangGraph**, **LangChain**
- **Claude Haiku 4.5** via **Amazon Bedrock**
- **FastAPI**, **Mangum**, **AWS Lambda**, **API Gateway**
- **DynamoDB**
- **React**, **Vite**, **S3**, **CloudFront**
- **Tavily API**, **DuckDuckGo**
- **JWT**, **bcrypt**
- **Exponential back-off retries**

### Skills Demonstrated
- AI workflow orchestration with LangGraph
- Prompt engineering for multi-turn conversational agents
- Real-time web-search integration and fallback strategies
- Parallel task execution and robust retry handling
- Serverless deployment on AWS (Lambda, API Gateway, DynamoDB, S3, CloudFront)
- Custom authentication and per-user data isolation
- Full-stack development (React + FastAPI)

---

## Telefonassistent — German Voice Service Agent (Work in Progress)

**Status: in progress.** This is an ongoing project that is not finished. The phases below that are marked as done are complete; the rest are planned and have not been built yet.

### Overview

A German-language inbound service-call voice agent that runs fully locally. The goal is to build a real-time voice pipeline and to deeply understand every component along the way: LiveKit, voice activity detection, speech recognition, text-to-speech, and latency instrumentation.

### Planned Architecture

- Transport: LiveKit (open source, Docker) with a browser WebRTC client
- Voice activity detection: Silero VAD on CPU
- Speech-to-text: faster-whisper `small`, int8, on GPU
- LLM: Qwen2.5-3B-Instruct (Q4_K_M) via Ollama, on GPU
- Text-to-speech: Piper with a German voice, on CPU
- Tools: local Python functions writing to local storage
- Observability: OpenTelemetry spans and Prometheus metrics with a Grafana dashboard showing per-stage p50/p95 latency
- Evaluation: an eval harness with a scorecard, including word error rate for speech recognition

### Progress

- Phase 0, hardware benchmark: done. Measured p50/p95 latency and VRAM use for each component on a laptop with a 4GB NVIDIA GTX 1050 Ti (Pascal). The results show Whisper and the LLM are fast enough for conversation (about 40 ms for speech-to-text, about 326 ms to first LLM token), the combined VRAM budget fits, and Piper synthesis is the bottleneck.
- Phase 1, media path: done. A LiveKit echo agent that returns the user's browser audio through the WebRTC pipeline.
- Phase 2 (VAD and speech-to-text) onward: not started.

### Engineering Notes

- Hardware-aware design: the Pascal GPU has very slow FP16, so all local inference uses int8 quantization.
- Latency budgeting: component benchmarks are used to set the latency budget for each later phase.

### Technologies

- Python
- LiveKit and WebRTC
- faster-whisper
- Silero VAD
- Ollama (Qwen2.5-3B)
- Piper TTS
- Docker
- OpenTelemetry, Prometheus and Grafana (planned)

### Skills Demonstrated

- Real-time voice AI pipelines
- Local LLM and speech model deployment
- Latency benchmarking and budgeting
- Hardware-constrained inference optimization

---

## Pricing Recommendation Assistant with Multi-Agent Explanations

Built an end-to-end pricing assistant for a lighting retailer as an AI Engineer coding challenge. It takes two years of daily sales data, estimates how price-sensitive each product is, recommends profit-maximising prices, and explains every recommendation with a small team of AI agents that are checked by an evaluation script.

### Data and Problem

- About 131,000 daily rows: 60 products, 3 markets (DE, FR, CH), 731 days; 59 live products and 177 product-markets get recommendations
- 36% of days have zero sales, so a count model is needed instead of a log-regression
- Prices change often, so the model has to separate real price tests from short promotions

### Demand Model and Optimizer

- One Poisson GLM per product with robust standard errors; the coefficient on log price is the price elasticity
- Controls: Black Friday, weekday, month, year, market and ad spend (used as a control only, never presented as ROI)
- Confidence tier (high, medium, low) is decided by code from the upper end of the 95% interval, and the final tier is the weakest of three model variants. Result: 34 high, 20 medium, 5 low
- The optimizer searches a 41-price grid, but only inside a safe range: prices that were actually held for at least 14 days, within 20% of the usual price, and above cost. High tier moves fully, medium tier moves halfway (maximum 5%), low tier holds the price
- A promotion check refits each product without promotion days to see whether the result still holds

### Multi-Agent Workflow

- LangGraph workflow with an Analyst, a Strategist and a Risk Reviewer. The reviewer can send the work back to the analyst or the strategist
- The AI never calculates: it only explains finished numbers. Bounds, tier rules, the number of review rounds and the time limit are plain Python rules outside the model
- Model provider is chosen by an environment variable: Google Vertex AI (Gemini) with a fallback chain that skips busy or slow models, Amazon Bedrock (optional), or an offline fake model for free tests

### Evaluation and Deployment

- An evaluation script checks that every number the agents cite exists in the data, that final prices stay above cost and inside the allowed range, that low-tier products never change, and that a rejected proposal falls back to the usual price. It also tests the hard rules with deliberately bad inputs
- One Docker image serves the FastAPI backend and the built React frontend on Google Cloud Run
- Infrastructure defined with Terraform; GitHub Actions runs the evaluations first, then builds and deploys, signing in to Google without stored keys (Workload Identity Federation)
- React and Plotly frontend: sortable overview table with confidence badges, product pages with price and profit curves, agent explanations, and a custom recalculation page

### Honest Limitations

Elasticities are approximate, promotions can overstate the response to a permanent price change, and recommendations are deliberately small because they stay inside tested prices. An A/B test is the right way to go further.

### Technologies

- Python
- pandas, statsmodels
- FastAPI
- LangGraph, LangChain
- Google Vertex AI (Gemini), Amazon Bedrock
- React, Vite, Plotly
- Docker, Google Cloud Run
- Terraform, GitHub Actions

### Skills Demonstrated

- Applied statistics and demand modelling
- Pricing optimization
- Multi-agent system design with code-enforced guardrails
- LLM evaluation and grounding checks
- Cloud deployment and keyless CI/CD on Google Cloud
- Explaining model decisions to non-technical users

---

## Resume Builder: Local Resume Generator with MCP Server

Built a free, local-only resume generator that produces clean, ATS-friendly PDFs with a real selectable text layer. It has two front doors on one shared core: an MCP server so AI assistants can build and tailor resumes, and a local web app with a form editor and live preview.

### Features

- HTML and CSS templates rendered to PDF with headless Chromium (Playwright); a new template is just a new folder
- English resume and German Lebenslauf from separate profile files
- Job-tailored variants that can only hide, reorder or reword existing items, so a tailored resume never contains invented facts
- MCP tools to list templates, load and save profiles and variants, render a PDF, and return page previews as images so the assistant can check the layout
- Personal data stays local and out of git; only a sample profile with fake data is shared

### Architecture & Engineering Details

- Pydantic schema with stable ids on every skill, entry and certification; variants refer to items by id and are validated against the profile
- Jinja2 templates; text is escaped and only bold tags are allowed, so profile content cannot inject markup
- Local fonts are loaded through file URIs because in-memory page content cannot load them
- Playwright is imported lazily, so the MCP server starts in about a second
- Strict profile and variant name validation to prevent path escapes
- Tests check page count, text extractability and the store and web endpoints

### Technologies

- Python
- FastMCP
- FastAPI
- Playwright (Chromium)
- Jinja2
- Pydantic
- pypdfium2, Pillow

### Skills Demonstrated

- MCP server design
- Schema-driven data modelling
- Document generation
- Privacy-conscious design
- Template systems
- Python testing

---

## Job Search Automation: JobTracker and Gmail MCP Servers

Built two MCP servers that let an AI assistant track job applications and manage email, plus reusable assistant skills that connect them.

### JobTracker MCP Server

- Scrapes a job-posting URL with Crawl4AI and stores title, company, location, salary and description in a local SQLite database
- Extraction merges CSS selectors, JSON-LD, meta tags and cleaned page text, with a second render pass for JavaScript-heavy pages
- Safety: blocks non-http URLs, localhost and private IP ranges (SSRF guard), respects robots.txt, and does not work around sites that refuse automated access
- Duplicate protection with the ability to record a re-application; application statuses from new to offer or rejected
- Every scraper failure is logged so the scraper can be improved, and the database is backed up before each batch of writes
- Heavy libraries are imported lazily so the server starts quickly

### Gmail MCP Server

- Search, read, label, move, draft, send and trash emails through the Gmail API with a one-time OAuth login that works on WSL2
- Label names are resolved to IDs, and tool calls never open a browser flow
- Bulk actions default to a dry run and are written to action logs, so any run can be undone with a script

### Technologies

- Python
- FastMCP
- Crawl4AI, Playwright
- SQLite
- Gmail API, OAuth

### Skills Demonstrated

- MCP server development
- Web scraping with safety controls
- Reversible automation and audit logging
- API integration and OAuth
- Agent skills and workflow design

---

## Web Scraping MCP Server

Built a local, Firecrawl-style web scraping MCP server on Crawl4AI, so AI assistants can read the web without a paid scraping service.

### Features

- Tools for scraping a single URL (markdown, text, HTML or JSON), mapping a site, crawling with persisted job status, extracting links, taking screenshots, CSS-schema extraction and batch scraping
- Automatic render pass for pages that return an empty JavaScript shell, with JSON-LD text as a last fallback
- Bounded output sizes to protect the assistant's context window

### Architecture & Engineering Details

- Lazy, lock-protected initialization of one shared browser on first use, with no lifespan hook, so the server starts and lists its tools immediately
- SSRF protection: only http and https, localhost blocked, and DNS results checked against private, loopback and link-local ranges
- Crawl jobs stored in SQLite with aiosqlite so they can be checked across sessions
- Pure text helpers kept separate from the browser code and covered by fixture-based tests on real pages

### Technologies

- Python
- FastMCP
- Crawl4AI
- aiosqlite

### Skills Demonstrated

- MCP server development
- Web scraping and content extraction
- Security-aware tool design
- Async Python

---

## AppBlocker: Android App That Adds a Pause Before Distracting Apps (Work in Progress)

**Status: in progress.** A personal Android app, not yet published. The first two milestones are built; the rest is planned.

### Overview

An app in the style of OneSec: when I open a distracting app, a breathing animation appears first and asks whether I still want to open it.

### Progress

- Milestone 1, scaffold: done. Kotlin and Jetpack Compose app that lists installed apps with a switch for each
- Milestone 2, interception: done and tested on an emulator. An accessibility service detects when a chosen app opens, sends the user home and shows a breathing screen as an overlay window, then opens the app only if the user confirms
- A grace-pass setting and a settings screen are written but not yet tested
- Planned: saved rules, hard blocking, schedules, daily limits and focus sessions

### Engineering Notes

- Android cannot veto an app launch beforehand, so the first version showed a flash of the target app. Replacing the activity with an accessibility overlay and going to the home screen first fixed it
- Hosting Compose inside a service needed custom lifecycle owners for the overlay window

### Technologies

- Kotlin
- Jetpack Compose
- Android Accessibility Service

### Skills Demonstrated

- Android development
- Debugging platform limitations
- Iterative development with a documented decision log
