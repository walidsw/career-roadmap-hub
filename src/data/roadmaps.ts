import { Roadmap } from "@/types";

export const roadmaps: Roadmap[] = [
  {
    title: "Software Engineer",
    slug: "software-engineer",
    seoTitle: "2026 Software Engineer Roadmap: Step-by-Step Guide",
    description: "Want to become a Software Engineer? Follow this complete, free roadmap covering CS fundamentals, coding, system design, and interview prep.",
    overview: "Software Engineering is the discipline of designing, building, testing, and maintaining software applications. It combines computer science theory with practical engineering principles to deliver reliable, scalable software systems that solve real-world problems.",
    whyInDemand: "Software engineering remains one of the most stable, high-paying, and flexible careers globally. Every industry — from healthcare and finance to entertainment and agriculture — relies on software engineers to build and maintain the digital products that power modern life. The U.S. Bureau of Labor Statistics projects 25% growth through 2032.",
    beginnerSkills: ["Computer Science Fundamentals", "Basic Programming (Python/JS)", "Git Version Control", "Command Line / Terminal", "Problem Solving"],
    intermediateSkills: ["Data Structures & Algorithms", "Object-Oriented Programming", "Databases (SQL/NoSQL)", "RESTful API Design", "Testing & Debugging"],
    advancedSkills: ["System Design", "Microservices Architecture", "CI/CD Pipelines", "Cloud Deployment (AWS/GCP)", "Performance Optimization"],
    tools: ["VS Code", "GitHub", "Docker", "PostgreSQL", "Postman", "Linux"],
    stepByStepStages: [
      { title: "Learn a Programming Language", description: "Start with Python or JavaScript. Build a strong foundation in variables, data types, control flow (if/else, loops), functions, and basic I/O. Write at least 50 small programs to build muscle memory. Don't rush — this is the single most important step.", estimatedTime: "4-6 weeks", topics: ["Variables & Data Types", "Control Flow", "Functions & Scope", "Error Handling", "File I/O", "Basic OOP"], resources: ["FreeCodeCamp", "CS50 by Harvard (free)", "Automate the Boring Stuff with Python"] },
      { title: "Master Version Control (Git)", description: "Learn how developers collaborate using Git. Understand the core workflow: staging, committing, pushing, pulling, branching, and merging. Practice resolving merge conflicts. Create a GitHub profile and start pushing every project you build.", estimatedTime: "1-2 weeks", topics: ["git init / clone / add / commit", "Branching & Merging", "Pull Requests", "Resolving Merge Conflicts", ".gitignore"], resources: ["Git & GitHub Crash Course (Traversy Media)", "GitHub Skills (interactive)"] },
      { title: "Data Structures & Algorithms", description: "This is the backbone of technical interviews and writing efficient code. Study each data structure, understand its time complexity, and solve at least 10-15 problems per topic on LeetCode. Start with Easy problems, then progress to Medium after 2 months.", estimatedTime: "8-12 weeks", topics: ["Arrays & Strings", "Hash Maps & Sets", "Linked Lists", "Stacks & Queues", "Trees & Binary Search Trees", "Graphs (BFS/DFS)", "Sorting Algorithms", "Dynamic Programming (basics)"], resources: ["NeetCode 150 (free)", "Grokking Algorithms (book)", "LeetCode Explore Cards"] },
      { title: "Databases & SQL", description: "Learn how applications store and retrieve data. Start with relational databases (PostgreSQL or MySQL). Master writing complex queries including JOINs, aggregations, subqueries, and indexing. Then explore NoSQL basics with MongoDB or Redis.", estimatedTime: "3-4 weeks", topics: ["SQL SELECT, WHERE, JOIN", "GROUP BY & Aggregations", "Database Normalization", "Indexing & Query Optimization", "NoSQL Concepts", "ORMs (Prisma, SQLAlchemy)"], resources: ["SQLBolt (interactive)", "PostgreSQL Tutorial", "MongoDB University (free)"] },
      { title: "Build RESTful APIs", description: "Learn to build the backend services that power applications. Choose a framework (Express.js for Node, FastAPI for Python, or Spring Boot for Java). Understand HTTP methods, status codes, request/response cycles, middleware, authentication (JWT), and error handling.", estimatedTime: "4-6 weeks", topics: ["HTTP Methods (GET, POST, PUT, DELETE)", "Route Design & REST Conventions", "Middleware & Authentication", "JWT & OAuth 2.0", "Input Validation", "Error Handling Patterns"], resources: ["The Odin Project (free)", "FastAPI Official Tutorial", "Node.js API Masterclass (Udemy)"] },
      { title: "System Design Fundamentals", description: "Understand how large-scale software systems are architected. Study load balancers, caching strategies, message queues, database sharding, and microservices. This is critical for senior-level interviews and building production-grade applications.", estimatedTime: "4-6 weeks", topics: ["Load Balancing", "Caching (Redis, CDN)", "Database Replication & Sharding", "Message Queues (Kafka, RabbitMQ)", "Microservices vs Monolith", "CAP Theorem"], resources: ["System Design Primer (GitHub)", "Designing Data-Intensive Applications (book)", "ByteByteGo YouTube"] },
      { title: "DevOps & Cloud Deployment", description: "Learn to containerize your apps with Docker, set up CI/CD pipelines with GitHub Actions, and deploy to the cloud using AWS or GCP. Understand infrastructure basics so you can ship code to production independently.", estimatedTime: "3-4 weeks", topics: ["Docker & Docker Compose", "GitHub Actions CI/CD", "AWS EC2, S3, RDS basics", "Environment Variables & Secrets", "Monitoring & Logging"], resources: ["Docker Getting Started (official)", "AWS Free Tier Labs", "GitHub Actions Documentation"] },
      { title: "Interview Preparation", description: "Dedicate focused time to interview prep. Practice 2-3 LeetCode problems daily (aim for 150+ total). Do mock interviews on Pramp or Interviewing.io. Prepare your STAR stories for behavioral rounds. Review your resume and portfolio projects.", estimatedTime: "4-8 weeks", topics: ["LeetCode Medium Problems", "Mock Interviews", "Behavioral STAR Method", "Resume & Portfolio Polish", "System Design Interviews"], resources: ["NeetCode.io", "Pramp (free mock interviews)", "Cracking the Coding Interview (book)"] }
    ],
    projects: [
      { title: "URL Shortener Service", description: "Build a full-stack URL shortener (like Bitly) with a backend API, database, and simple frontend. Implement analytics tracking for click counts." },
      { title: "Task Management API", description: "Create a RESTful API with user registration, JWT authentication, CRUD operations, and role-based access control." },
      { title: "Real-Time Chat Application", description: "Build a WebSocket-powered chat app with rooms, typing indicators, and message history stored in a database." }
    ],
    certifications: ["AWS Certified Developer – Associate", "Meta Back-End Developer Certificate"],
    timeToJobReady: "6 - 12 Months",
    salaryRange: "$70,000 - $160,000+",
    interviewTopics: ["LeetCode/HackerRank (DSA)", "Object-Oriented Design", "System Design", "Behavioral STAR questions", "API Design"],
    faqs: [
      { question: "Do I need a CS degree?", answer: "No. Many successful engineers are self-taught or bootcamp graduates. What matters is demonstrable skill — a strong portfolio, contributions to open source, and the ability to pass technical interviews." },
      { question: "Which language is best for beginners?", answer: "Python and JavaScript are widely considered the best. Python for its readability and versatility, JavaScript for its dominance in web development. Pick one and go deep." },
      { question: "How many LeetCode problems should I solve?", answer: "Aim for at least 150 problems (mix of Easy and Medium). Focus on understanding patterns rather than memorizing solutions." }
    ],
  },
  {
    title: "AI Engineer",
    slug: "ai-engineer",
    seoTitle: "2026 AI Engineer Roadmap: Step-by-Step Guide",
    description: "Want to become an AI Engineer? Follow this roadmap covering Python, ML, deep learning, LLMs, and deployment.",
    overview: "An AI Engineer builds, integrates, and deploys Artificial Intelligence models and systems into production applications. Unlike researchers who create new algorithms, AI Engineers focus on applying existing models (especially Large Language Models) to solve real business problems at scale.",
    whyInDemand: "AI is the most disruptive technology of this decade. Every Fortune 500 company is hiring AI Engineers to integrate generative AI into their products. The talent shortage is severe — demand outpaces supply by 10x, making it one of the highest-paying engineering roles.",
    beginnerSkills: ["Python Programming", "High School Math (Algebra)", "Pandas & NumPy", "Jupyter Notebooks", "API Consumption"],
    intermediateSkills: ["Machine Learning Algorithms", "Deep Learning Fundamentals", "PyTorch/TensorFlow", "Prompt Engineering", "Vector Databases"],
    advancedSkills: ["LLM Fine-tuning (LoRA, QLoRA)", "RAG Architectures", "MLOps & Model Deployment", "AI Agents & Tool Use", "Evaluation & Guardrails"],
    tools: ["Python", "PyTorch", "Hugging Face Transformers", "LangChain", "OpenAI API", "Pinecone"],
    stepByStepStages: [
      { title: "Master Python Programming", description: "Go beyond basics. Learn advanced Python including decorators, generators, context managers, and async/await. AI Engineering is 80% software engineering, so your Python must be production-grade. Practice building CLI tools and small automation scripts.", estimatedTime: "4-6 weeks", topics: ["Advanced Functions & Closures", "OOP & Design Patterns", "Async Programming", "Package Management (pip, poetry)", "Virtual Environments", "Type Hints"], resources: ["Python Crash Course (book)", "Real Python (website)", "Corey Schafer YouTube"] },
      { title: "Mathematics for AI", description: "You don't need a PhD, but you need solid intuition. Focus on linear algebra (vectors, matrices, dot products), probability & statistics (Bayes theorem, distributions), and basic calculus (derivatives for understanding gradient descent).", estimatedTime: "3-4 weeks", topics: ["Vectors & Matrices", "Dot Products & Matrix Multiplication", "Probability Distributions", "Bayes Theorem", "Gradient Descent Intuition"], resources: ["3Blue1Brown Linear Algebra (YouTube)", "Khan Academy Statistics", "Mathematics for Machine Learning (book, free)"] },
      { title: "Classical Machine Learning", description: "Understand the fundamentals before diving into deep learning. Learn supervised learning (regression, classification), unsupervised learning (clustering), and model evaluation. Build projects using Scikit-Learn and understand bias-variance tradeoff.", estimatedTime: "4-6 weeks", topics: ["Linear & Logistic Regression", "Decision Trees & Random Forest", "SVMs & KNN", "K-Means Clustering", "Cross-Validation", "Feature Engineering"], resources: ["Andrew Ng's Machine Learning (Coursera)", "Scikit-Learn Documentation", "Kaggle Learn ML Course"] },
      { title: "Deep Learning & Neural Networks", description: "Learn how neural networks work from scratch, then master PyTorch. Build CNNs for images, RNNs/LSTMs for sequences, and understand the Transformer architecture that powers modern AI. Train models on GPUs using Google Colab.", estimatedTime: "6-8 weeks", topics: ["Perceptrons & Backpropagation", "CNNs (Convolutional Neural Networks)", "RNNs & LSTMs", "Transformer Architecture", "Transfer Learning", "GPU Training with PyTorch"], resources: ["Fast.ai Practical Deep Learning (free)", "PyTorch Official Tutorials", "Deep Learning Specialization (Coursera)"] },
      { title: "Large Language Models & Prompt Engineering", description: "Learn to work with LLMs like GPT-4, Claude, and open-source models (Llama, Mistral). Master prompt engineering techniques, understand tokenization, context windows, and temperature parameters. Build applications using the OpenAI API and LangChain.", estimatedTime: "3-4 weeks", topics: ["Tokenization & Context Windows", "Prompt Engineering Techniques", "Few-shot & Chain-of-Thought", "OpenAI API & Streaming", "LangChain Fundamentals", "Output Parsing & Structured Output"], resources: ["OpenAI Cookbook (GitHub)", "LangChain Documentation", "Prompt Engineering Guide (GitHub)"] },
      { title: "RAG & AI Application Architecture", description: "Build production AI applications using Retrieval-Augmented Generation. Learn to chunk documents, create embeddings, store them in vector databases (Pinecone, Chroma), and retrieve relevant context to ground LLM responses. This is the #1 most in-demand AI Engineering skill.", estimatedTime: "4-6 weeks", topics: ["Document Chunking Strategies", "Embedding Models", "Vector Databases (Pinecone, Chroma)", "Retrieval Strategies", "Hybrid Search", "Evaluation (RAGAS)"], resources: ["LlamaIndex Documentation", "Pinecone Learning Center", "Building AI Applications (DeepLearning.AI)"] },
      { title: "Fine-Tuning & Deployment", description: "Learn to fine-tune open-source models using LoRA/QLoRA for custom use cases. Deploy models as APIs using FastAPI, containerize with Docker, and monitor performance in production. Understand model evaluation, guardrails, and responsible AI.", estimatedTime: "4-6 weeks", topics: ["LoRA & QLoRA Fine-tuning", "Hugging Face Transformers & PEFT", "Model Quantization", "FastAPI Model Serving", "Docker Containerization", "Monitoring & Observability"], resources: ["Hugging Face Course (free)", "MLOps Zoomcamp (free)", "Full Stack Deep Learning"] }
    ],
    projects: [
      { title: "Custom RAG Chatbot", description: "Build a chatbot that answers questions from your own PDF documents using embeddings, a vector database, and an LLM." },
      { title: "AI-Powered Code Review Tool", description: "Create a tool that analyzes GitHub pull requests and provides automated code review comments using an LLM." },
      { title: "Fine-Tuned Sentiment Classifier", description: "Fine-tune an open-source model on a custom dataset to classify customer reviews with 95%+ accuracy." }
    ],
    certifications: ["DeepLearning.AI Specializations", "AWS Certified Machine Learning"],
    timeToJobReady: "8 - 14 Months",
    salaryRange: "$110,000 - $200,000+",
    interviewTopics: ["Transformer architecture deep dive", "RAG pipeline design", "Addressing AI hallucinations", "Optimizing inference latency", "Evaluation metrics for LLMs"],
    faqs: [
      { question: "Do I need a PhD?", answer: "Not anymore. Applied AI Engineering requires strong software engineering skills combined with practical ML knowledge. A portfolio of shipped AI projects matters more than academic credentials." },
      { question: "Should I learn PyTorch or TensorFlow?", answer: "PyTorch. It dominates research, and with the rise of Hugging Face, it's now the industry standard for applied AI as well." },
      { question: "What's the difference between AI Engineer and ML Engineer?", answer: "AI Engineers focus on integrating existing models (especially LLMs) into applications. ML Engineers focus on training custom models from scratch. There's significant overlap." }
    ],
  },
  {
    title: "Data Scientist",
    slug: "data-scientist",
    seoTitle: "2026 Data Scientist Roadmap: Step-by-Step Guide",
    description: "Learn the skills, tools, and projects needed to land a Data Scientist job in 2026.",
    overview: "Data Scientists analyze large amounts of raw information to find patterns that help businesses make critical decisions. They combine statistical expertise, programming skills, and domain knowledge to extract actionable insights from data, build predictive models, and communicate findings to stakeholders.",
    whyInDemand: "Data is the new oil. Companies possess massive amounts of data but lack the personnel to interpret it effectively. Data Scientists bridge the gap between raw data and business decisions. The role consistently ranks among the top jobs in America for salary, satisfaction, and growth.",
    beginnerSkills: ["Python/R Programming", "SQL", "Applied Statistics", "Data Cleaning", "Excel"],
    intermediateSkills: ["Exploratory Data Analysis", "Data Visualization (Matplotlib, Seaborn)", "Classical Machine Learning", "Feature Engineering", "A/B Testing"],
    advancedSkills: ["Deep Learning Basics", "Big Data Tools (Spark, Databricks)", "Time Series Analysis", "NLP Fundamentals", "Experiment Design"],
    tools: ["Python", "SQL", "Scikit-Learn", "Pandas", "Tableau", "Jupyter"],
    stepByStepStages: [
      { title: "Python & SQL Foundations", description: "Learn Python with a focus on data manipulation libraries (Pandas, NumPy). Simultaneously master SQL — you'll use it daily as a data scientist to pull data from warehouses. Practice writing complex queries with JOINs, window functions, and CTEs.", estimatedTime: "4-6 weeks", topics: ["Python Data Types & Functions", "Pandas DataFrames", "NumPy Arrays", "SQL JOINs & Subqueries", "Window Functions", "CTEs & Temp Tables"], resources: ["Python for Data Analysis (Wes McKinney book)", "Mode SQL Tutorial (free)", "DataCamp Python/SQL tracks"] },
      { title: "Statistics & Probability", description: "Build a rock-solid statistical foundation. Understand descriptive statistics, probability distributions, hypothesis testing, confidence intervals, and correlation vs causation. This is what separates a data scientist from a data analyst.", estimatedTime: "4-6 weeks", topics: ["Descriptive Statistics", "Probability Distributions (Normal, Binomial, Poisson)", "Hypothesis Testing (t-test, chi-square)", "Confidence Intervals", "p-values & Statistical Significance", "Bayesian vs Frequentist"], resources: ["Khan Academy Statistics (free)", "StatQuest YouTube Channel", "Naked Statistics (book)"] },
      { title: "Data Wrangling & EDA", description: "Master the art of cleaning messy, real-world data. Learn to handle missing values, outliers, duplicates, and inconsistent formats. Then practice Exploratory Data Analysis (EDA) — creating visualizations that reveal hidden patterns and tell compelling data stories.", estimatedTime: "3-4 weeks", topics: ["Handling Missing Data", "Outlier Detection", "Data Type Conversions", "Matplotlib & Seaborn Visualization", "Correlation Analysis", "Feature Distribution Analysis"], resources: ["Kaggle Datasets (practice)", "Pandas Documentation", "Storytelling with Data (book)"] },
      { title: "Machine Learning", description: "Learn to build predictive models using Scikit-Learn. Master the full ML pipeline: data splitting, feature engineering, model selection, hyperparameter tuning, and cross-validation. Understand when to use regression, classification, or clustering algorithms.", estimatedTime: "6-8 weeks", topics: ["Train/Test Split & Cross-Validation", "Linear & Logistic Regression", "Decision Trees & Random Forest", "Gradient Boosting (XGBoost, LightGBM)", "Hyperparameter Tuning", "Model Evaluation Metrics (AUC, F1, RMSE)"], resources: ["Andrew Ng ML Course (Coursera)", "Hands-On ML with Scikit-Learn (book)", "Kaggle Competitions (practice)"] },
      { title: "Data Visualization & Communication", description: "Learn to create professional dashboards and reports using Tableau or Power BI. More importantly, learn to communicate data insights to non-technical stakeholders. The best data scientists are also excellent storytellers.", estimatedTime: "2-3 weeks", topics: ["Tableau/Power BI Dashboards", "Chart Selection Best Practices", "Business Presentations", "Executive Summaries", "Data Storytelling Framework"], resources: ["Tableau Public Gallery", "Storytelling with Data (book)", "Google Data Analytics Certificate"] },
      { title: "Advanced Topics & Specialization", description: "Pick a specialization: NLP, computer vision, time series, or experimentation. Learn deep learning basics with PyTorch. Understand A/B testing and experiment design. Explore big data tools like Apache Spark for working with datasets that don't fit in memory.", estimatedTime: "4-6 weeks", topics: ["Neural Network Basics", "NLP or Computer Vision", "Time Series Forecasting", "A/B Testing & Experiment Design", "Apache Spark Basics", "MLflow for Experiment Tracking"], resources: ["Fast.ai Course (free)", "Designing Data-Intensive Applications (book)", "Databricks Community Edition (free)"] }
    ],
    projects: [
      { title: "Customer Churn Predictor", description: "Build an end-to-end ML model predicting which customers will cancel their subscription, including feature engineering, model training, and a presentation deck." },
      { title: "Salary Prediction Dashboard", description: "Scrape job posting data, build a regression model predicting salaries, and deploy it as an interactive Streamlit dashboard." },
      { title: "A/B Test Analysis", description: "Analyze a real A/B test dataset, calculate statistical significance, and present recommendations to a mock product team." }
    ],
    certifications: ["IBM Data Science Professional Certificate", "Google Advanced Data Analytics Certificate"],
    timeToJobReady: "6 - 12 Months",
    salaryRange: "$85,000 - $160,000+",
    interviewTopics: ["Advanced SQL queries & window functions", "Explaining ML model choices", "Statistical puzzles & brain teasers", "A/B testing methodology", "Take-home data challenges"],
    faqs: [
      { question: "Should I learn Python or R?", answer: "Python. It is the industry standard for Data Science and is far more versatile — you can also build APIs, automate workflows, and deploy models with it." },
      { question: "Do I need a PhD?", answer: "No, but you need strong quantitative skills. A portfolio of well-documented Kaggle projects and business-oriented case studies can replace a graduate degree." },
      { question: "Data Scientist vs Data Analyst — what's the difference?", answer: "Data Analysts focus on descriptive analytics (what happened). Data Scientists build predictive models (what will happen) and use more advanced statistics and machine learning." }
    ]
  },
  {
    title: "Data Analyst",
    slug: "data-analyst",
    seoTitle: "2026 Data Analyst Roadmap: Step-by-Step Guide",
    description: "Want to become a Data Analyst? Follow this complete roadmap.",
    overview: "Data Analysts collect, clean, and interpret data sets to answer specific business questions.",
    whyInDemand: "It is one of the fastest ways to break into the tech industry.",
    beginnerSkills: ["Excel", "Basic Statistics", "Business Acumen"],
    intermediateSkills: ["SQL querying", "Data Visualization (Tableau/Power BI)"],
    advancedSkills: ["Python/R", "Advanced SQL", "Presentation Skills"],
    tools: ["Excel", "SQL", "Tableau", "Power BI"],
    stepByStepStages: [
      { title: "Excel Mastery", description: "Master the tool you\'ll use every single day. Go beyond basic formulas — learn PivotTables, VLOOKUP/XLOOKUP, conditional formatting, data validation, and Power Query. Build at least 3 analysis projects entirely in Excel.", estimatedTime: "3-4 weeks", topics: ["PivotTables & PivotCharts", "VLOOKUP/XLOOKUP", "Conditional Formatting", "Power Query", "Charts & Dashboards"], resources: ["Excel Skills for Business (Coursera)", "ExcelJet (free)"] },
      { title: "SQL for Data Analysis", description: "SQL is the #1 skill for data analysts. Learn to extract, filter, aggregate, and join data from databases. Master GROUP BY, subqueries, CTEs, and window functions.", estimatedTime: "4-6 weeks", topics: ["SELECT, WHERE, ORDER BY", "JOIN types", "GROUP BY & Aggregations", "Subqueries & CTEs", "Window Functions"], resources: ["SQLBolt (interactive, free)", "Mode Analytics SQL Tutorial"] },
      { title: "Data Visualization & BI Tools", description: "Learn to build interactive, beautiful dashboards that tell a story. Master Tableau or Power BI. Understand chart selection principles and dashboard design best practices.", estimatedTime: "3-4 weeks", topics: ["Tableau/Power BI", "Chart Selection", "Interactive Filters", "Dashboard Design", "KPI Metrics"], resources: ["Tableau Public (free)", "Storytelling with Data (book)"] }
    ],
    projects: [
      { title: "SQL Sales Analysis", description: "Query a Kaggle dataset to find top-selling products." },
      { title: "Interactive Dashboard", description: "Create a Tableau dashboard tracking global stats." }
    ],
    certifications: ["Google Data Analytics Professional Certificate"],
    timeToJobReady: "3 - 6 Months",
    salaryRange: "$60,000 - $110,000+",
    interviewTopics: ["Solving SQL problems", "Explaining insights", "Handling missing data"],
    faqs: [
      { question: "Is SQL hard to learn?", answer: "No. SQL reads much like plain English." }
    ]
  },
  {
    title: "Cybersecurity Specialist",
    slug: "cybersecurity-specialist",
    seoTitle: "2026 Cybersecurity Roadmap: Step-by-Step Guide",
    description: "Learn the skills needed for a Cybersecurity job.",
    overview: "Cybersecurity Specialists protect physical and digital systems from cyber attacks.",
    whyInDemand: "Cybercrime is increasing exponentially. Zero percent unemployment.",
    beginnerSkills: ["IT Fundamentals", "Networking", "Linux/Windows Internals"],
    intermediateSkills: ["SOC", "SIEM tools", "Vulnerability Scanning"],
    advancedSkills: ["Penetration Testing", "Incident Response", "Cryptography"],
    tools: ["Wireshark", "Nmap", "Metasploit", "Splunk"],
    stepByStepStages: [
      { title: "IT & Networking Foundations", description: "Master the OSI model, TCP/IP, DNS, DHCP, and subnetting. Set up a home lab with VirtualBox to practice. This foundation is non-negotiable.", estimatedTime: "4-6 weeks", topics: ["OSI Model", "TCP/IP Suite", "DNS & DHCP", "Subnetting & CIDR", "Ports & Protocols"], resources: ["CompTIA Network+ Guide", "Professor Messer (YouTube)"] },
      { title: "Linux & Windows Administration", description: "Get comfortable with both operating systems. Learn Linux CLI, file permissions, services management, Windows Active Directory, and PowerShell scripting.", estimatedTime: "4-6 weeks", topics: ["Linux CLI & File System", "User Permissions", "Service Management", "Windows Active Directory", "PowerShell"], resources: ["Linux Journey (free)", "TryHackMe Linux Fundamentals"] },
      { title: "Security Fundamentals", description: "Learn CIA triad, authentication vs authorization, encryption, hashing, firewalls, IDS/IPS, and VPNs. Study the NIST Cybersecurity Framework for Security+ exam prep.", estimatedTime: "4-6 weeks", topics: ["CIA Triad", "Authentication & Authorization", "Symmetric vs Asymmetric Encryption", "Firewalls & IDS/IPS", "NIST Framework"], resources: ["CompTIA Security+ Study Guide", "Professor Messer Security+ (YouTube)"] },
      { title: "Ethical Hacking & Pen Testing", description: "Learn offensive security. Practice scanning with Nmap, exploitation with Metasploit, web app testing with Burp Suite. Master the OWASP Top 10. Use TryHackMe and HackTheBox.", estimatedTime: "6-8 weeks", topics: ["Reconnaissance & Scanning", "Vulnerability Assessment", "Exploitation", "OWASP Top 10", "Report Writing"], resources: ["TryHackMe (free tier)", "HackTheBox (free tier)", "OWASP Testing Guide"] }
    ],
    projects: [
      { title: "Home Lab Setup", description: "Set up a virtual network using VirtualBox." },
      { title: "Network Traffic Analyzer", description: "Use Wireshark to capture packet data." }
    ],
    certifications: ["CompTIA Security+", "CEH"],
    timeToJobReady: "8 - 14 Months",
    salaryRange: "$80,000 - $150,000+",
    interviewTopics: ["OSI model", "Encryption vs Hashing", "Incident response"],
    faqs: [
      { question: "Which certification should I get first?", answer: "CompTIA Security+ is the global standard." }
    ]
  },
  {
    title: "Cloud Engineer",
    slug: "cloud-engineer",
    seoTitle: "2026 Cloud Engineer Roadmap: Step-by-Step",
    description: "Learn to deploy and maintain cloud infrastructure.",
    overview: "Cloud Engineers design and maintain IT infrastructure in the cloud (AWS, Azure, GCP).",
    whyInDemand: "Almost every modern company relies on cloud infrastructure.",
    beginnerSkills: ["Linux Basics", "Networking", "Compute & Storage"],
    intermediateSkills: ["AWS/Azure Services", "Bash/Python", "Serverless"],
    advancedSkills: ["Terraform", "Docker/Kubernetes", "Cost Optimization"],
    tools: ["AWS", "Terraform", "Docker", "Python"],
    stepByStepStages: [
      { title: "Linux & Networking Foundations", description: "Cloud runs on Linux. Master the command line, SSH, package management, and service management. Simultaneously learn TCP/IP, DNS, subnetting, and firewalls.", estimatedTime: "4-6 weeks", topics: ["Linux CLI & Permissions", "SSH & Remote Access", "TCP/IP & DNS", "Subnetting Basics", "Firewall Rules"], resources: ["Linux Journey (free)", "CompTIA Linux+ Guide"] },
      { title: "Cloud Platform Core Services", description: "Pick AWS, Azure, or GCP and master core services: compute (EC2), storage (S3), networking (VPC), databases (RDS), and identity management (IAM). Use the free tier for hands-on practice.", estimatedTime: "6-8 weeks", topics: ["Compute (EC2, Lambda)", "Storage (S3, EBS)", "Networking (VPC, Subnets)", "Databases (RDS, DynamoDB)", "IAM Roles & Policies"], resources: ["AWS Cloud Practitioner (free)", "A Cloud Guru", "AWS Free Tier Labs"] },
      { title: "Infrastructure as Code (Terraform)", description: "Stop clicking buttons in the console. Learn Terraform to define infrastructure in code — version controlled, repeatable, and automated. Then learn containers with Docker and Kubernetes orchestration.", estimatedTime: "4-6 weeks", topics: ["Terraform HCL Syntax", "Providers & Resources", "Modules & State", "Docker Containerization", "Kubernetes Basics"], resources: ["HashiCorp Terraform Tutorials (free)", "Terraform Up & Running (book)"] }
    ],
    projects: [
      { title: "Static Website Hosting", description: "Host a website on AWS S3 with CloudFront." },
      { title: "Terraform Deployment", description: "Provision a web server, DB, and Load Balancer." }
    ],
    certifications: ["AWS Certified Solutions Architect"],
    timeToJobReady: "6 - 12 Months",
    salaryRange: "$90,000 - $160,000+",
    interviewTopics: ["Designing highly available architecture", "Troubleshooting unreachable servers"],
    faqs: [
      { question: "Is coding required?", answer: "Yes. You must write scripts and use IaC." }
    ]
  },
  {
    title: "DevOps Engineer",
    slug: "devops-engineer",
    seoTitle: "2026 DevOps Engineer Roadmap",
    description: "Build automated pipelines and scale server infrastructure.",
    overview: "DevOps Engineers build automated CI/CD pipelines between development and operations.",
    whyInDemand: "Companies want to release software faster without breaking things.",
    beginnerSkills: ["Linux", "Git", "Scripting"],
    intermediateSkills: ["CI/CD Pipelines", "Docker", "Terraform/Ansible"],
    advancedSkills: ["Kubernetes", "Observability", "DevSecOps"],
    tools: ["Docker", "Kubernetes", "GitHub Actions", "Terraform"],
    stepByStepStages: [
      { title: "Linux & Scripting", description: "DevOps lives in the terminal. Master Linux system administration, Bash scripting, process management, cron jobs, and log analysis. Then learn Python for complex automation.", estimatedTime: "4-6 weeks", topics: ["Linux CLI Mastery", "Bash Scripting", "Process Management", "Cron Jobs", "Python Automation"], resources: ["Linux Upskill Challenge (free)", "Bash Scripting Tutorial"] },
      { title: "Containerization with Docker", description: "Learn to package applications into portable containers. Write optimized Dockerfiles, manage images, use Docker Compose for multi-container apps, and understand networking and volumes.", estimatedTime: "3-4 weeks", topics: ["Dockerfiles & Multi-stage Builds", "Image Optimization", "Docker Compose", "Container Networking", "Volume Management"], resources: ["Docker Official Docs", "Docker Deep Dive (book)"] },
      { title: "CI/CD Pipeline Engineering", description: "Build production-grade pipelines using GitHub Actions, GitLab CI, or Jenkins. Automate testing, building, scanning, and deploying on every commit. Implement blue/green and canary deployments.", estimatedTime: "3-4 weeks", topics: ["Pipeline Design Patterns", "GitHub Actions Workflows", "Automated Testing in CI", "Deployment Strategies", "Secrets Management"], resources: ["GitHub Actions Docs", "CI/CD with Docker Guide"] },
      { title: "Kubernetes & Observability", description: "Learn Kubernetes to deploy, scale, and manage containerized apps in production. Then set up monitoring with Prometheus and Grafana. Understand SRE concepts like SLOs and error budgets.", estimatedTime: "6-8 weeks", topics: ["Pods, Deployments, Services", "Ingress & Load Balancing", "Helm Charts", "Prometheus & Grafana", "SLOs & Error Budgets"], resources: ["KodeKloud CKA Course", "Kubernetes Official Tutorials", "Google SRE Book (free)"] }
    ],
    projects: [
      { title: "Automated CI/CD Pipeline", description: "Write a GitHub action to test, build, and push a Docker image." }
    ],
    certifications: ["CKA"],
    timeToJobReady: "8 - 14 Months",
    salaryRange: "$100,000 - $170,000+",
    interviewTopics: ["Zero-downtime deployment", "Troubleshooting CI/CD"],
    faqs: [
      { question: "Is DevOps an entry-level position?", answer: "Usually no. It requires broad software & systems knowledge." }
    ]
  },
  {
    title: "Product Manager",
    slug: "product-manager",
    seoTitle: "2026 Product Manager Roadmap",
    description: "Learn to be the CEO of a software product.",
    overview: "Product Managers sit at the intersection of Business, Technology, and UX.",
    whyInDemand: "Every tech company needs PMs to guide engineering teams effectively.",
    beginnerSkills: ["User Research", "Communication", "Agile/Scrum"],
    intermediateSkills: ["Writing PRDs", "Data Analytics", "Wireframing"],
    advancedSkills: ["GTM Strategy", "A/B Testing", "Cross-functional Leadership"],
    tools: ["Jira", "Figma", "Amplitude", "SQL"],
    stepByStepStages: [
      { title: "User Research & Discovery", description: "Learn to deeply understand your users. Conduct user interviews, create personas, map customer journeys, and practice Jobs-to-be-Done framework. The best PMs solve real user problems, not just build features.", estimatedTime: "2-3 weeks", topics: ["User Interview Techniques", "Persona Creation", "Customer Journey Mapping", "Jobs-to-be-Done", "Competitive Analysis"], resources: ["The Mom Test (book)", "UX Research Methods (NNGroup)"] },
      { title: "Agile & Execution Frameworks", description: "Master Scrum and Kanban workflows. Understand sprints, user stories, acceptance criteria, story points, backlog grooming, and retrospectives. Practice writing crisp, unambiguous user stories.", estimatedTime: "2-3 weeks", topics: ["Scrum Framework", "Sprint Planning & Retros", "User Stories & Acceptance Criteria", "RICE / ICE Scoring", "Kanban Boards"], resources: ["Scrum Guide (free)", "Jira Documentation"] },
      { title: "Writing PRDs & Data-Driven Decisions", description: "Write clear, actionable PRDs. Learn basic SQL for data analysis. Master product metrics: DAU/MAU, retention, conversion funnels. Practice making decisions backed by data, not opinions.", estimatedTime: "3-4 weeks", topics: ["PRD Structure & Format", "Success Metrics & KPIs", "SQL for PMs", "A/B Testing Basics", "Product Analytics"], resources: ["Mode SQL Tutorial (free)", "Lean Analytics (book)"] }
    ],
    projects: [
      { title: "Product Teardown", description: "Write a teardown of a popular app's onboarding flow." }
    ],
    certifications: ["CSPO"],
    timeToJobReady: "6 - 12 Months",
    salaryRange: "$95,000 - $180,000+",
    interviewTopics: ["Product Design questions", "Execution metrics"],
    faqs: [
      { question: "Do I need to code?", answer: "No, but you must be technical enough to understand tradeoffs." }
    ]
  },
  {
    title: "UI/UX Designer",
    slug: "ui-ux-designer",
    seoTitle: "2026 UI/UX Design Roadmap",
    description: "Learn UI/UX design, wireframing, and Figma.",
    overview: "UI/UX Designers focus on the visual look and user flow of digital products.",
    whyInDemand: "Great design is the primary differentiator for modern software.",
    beginnerSkills: ["Figma basics", "Color Theory", "Typography"],
    intermediateSkills: ["Wireframing", "User Personas", "Prototyping"],
    advancedSkills: ["Design Systems", "Usability Testing", "Accessibility"],
    tools: ["Figma", "Balsamiq", "Maze"],
    stepByStepStages: [
      { title: "Master Figma", description: "Learn the industry-standard design tool inside out. Master Auto Layout for responsive design, Components for reusability, Variants for flexibility, and Prototyping for interactive previews. Build at least 5 complete screen designs.", estimatedTime: "3-4 weeks", topics: ["Auto Layout", "Components & Variants", "Prototyping & Interactions", "Design Tokens", "Plugins & Shortcuts"], resources: ["Figma Official Tutorials", "Figma Academy (YouTube)"] },
      { title: "UI Design Foundations", description: "Master typography (font pairing, hierarchy, sizing), color theory (palettes, contrast, accessibility), grid systems (12-column, 8px grid), spacing, and visual hierarchy. Study award-winning designs for inspiration.", estimatedTime: "3-4 weeks", topics: ["Typography & Font Pairing", "Color Theory & Palettes", "Grid Systems & Spacing", "Visual Hierarchy", "Iconography & Imagery"], resources: ["Refactoring UI (book)", "Laws of UX (website)", "Dribbble (inspiration)"] },
      { title: "UX Research & Design Systems", description: "Learn Information Architecture, user flows, wireframing, usability testing, and accessibility (WCAG). Build a personal design system with reusable components, tokens, and documentation.", estimatedTime: "4-6 weeks", topics: ["Information Architecture", "User Flows & Wireframes", "Usability Testing", "Accessibility (WCAG 2.1)", "Design Systems", "Component Libraries"], resources: ["Don\'t Make Me Think (book)", "Google UX Design Certificate", "Material Design Guidelines"] }
    ],
    projects: [
      { title: "The App Redesign", description: "Redesign a clunky app completely in Figma." }
    ],
    certifications: ["Google UX Design Certificate"],
    timeToJobReady: "4 - 8 Months",
    salaryRange: "$70,000 - $140,000+",
    interviewTopics: ["Whiteboard Challenge", "Portfolio Review"],
    faqs: [
      { question: "Do I need to be good at drawing?", answer: "No. UI/UX is about structural problem-solving." }
    ]
  },
  {
    title: "Mobile App Developer",
    slug: "mobile-app-developer",
    seoTitle: "The Complete Mobile App Developer Roadmap",
    description: "Build iOS and Android applications.",
    overview: "Mobile Developers build applications for smartphones and tablets natively or cross-platform.",
    whyInDemand: "The world runs on smartphones, creating massive demand for mobile engineers.",
    beginnerSkills: ["Programming logic", "UI Layouts", "IDE Familiarity"],
    intermediateSkills: ["State Management", "API Integration", "Local Databases"],
    advancedSkills: ["Animations", "Hardware Integration", "App Store Deployment"],
    tools: ["Flutter", "React Native", "Swift", "Kotlin"],
    stepByStepStages: [
      { title: "Choose Your Path", description: "Decide between Native (Swift for iOS, Kotlin for Android) or Cross-Platform (Flutter, React Native). Native gives deeper control; cross-platform lets you ship to both platforms from one codebase. Flutter is recommended for most beginners.", estimatedTime: "1-2 weeks", topics: ["Native vs Cross-Platform", "Swift & SwiftUI (iOS)", "Kotlin & Jetpack Compose (Android)", "Flutter & Dart", "React Native & Expo"], resources: ["Flutter Official Docs", "Apple SwiftUI Tutorials", "Android Kotlin Fundamentals"] },
      { title: "UI Layouts & State Management", description: "Build beautiful, responsive mobile interfaces. Master your framework\'s layout system, navigation patterns, and state management. Learn to handle user input, gestures, and animations.", estimatedTime: "4-6 weeks", topics: ["Layout Systems (Flex, Grid)", "Navigation & Routing", "State Management (Riverpod/Bloc/Redux)", "Forms & Validation", "Animations & Gestures"], resources: ["Flutter Widget Catalog", "React Native Paper (UI library)", "State Management docs"] },
      { title: "Networking, Storage & Deployment", description: "Connect your app to backend services via REST APIs and WebSockets. Implement local storage (SQLite, Hive). Integrate Firebase for auth, database, and push notifications. Learn to publish to App Store and Google Play.", estimatedTime: "4-6 weeks", topics: ["REST API Integration", "JSON Parsing & Serialization", "Local Storage (SQLite/Hive)", "Firebase Integration", "Push Notifications", "App Store Deployment"], resources: ["Firebase Documentation", "App Store Connect Guide", "Google Play Console docs"] }
    ],
    projects: [
      { title: "Weather App", description: "Fetch real-time weather using GPS." },
      { title: "To-Do List", description: "Task manager syncing with Firebase." }
    ],
    certifications: ["Meta iOS/Android Developer Certificates"],
    timeToJobReady: "6 - 10 Months",
    salaryRange: "$80,000 - $150,000+",
    interviewTopics: ["Mobile Application Lifecycle", "Memory Leaks"],
    faqs: [
      { question: "Do I need a Mac?", answer: "Yes, to compile any iOS app." }
    ]
  },
  {
    title: "Full Stack Developer",
    slug: "full-stack-developer",
    seoTitle: "2026 Full Stack Developer Roadmap",
    description: "Learn React, Node, SQL, and Next.js.",
    overview: "Full Stack Developers build complete web applications, managing frontend, backend, and databases.",
    whyInDemand: "Startups heavily rely on Full Stack devs to build features autonomously.",
    beginnerSkills: ["HTML/CSS", "JavaScript", "Git"],
    intermediateSkills: ["React", "Node.js", "SQL Databases", "REST APIs"],
    advancedSkills: ["Next.js SSR", "Authentication", "Cloud Deployment"],
    tools: ["React", "Node.js", "PostgreSQL", "Next.js"],
    stepByStepStages: [
      { title: "Web Foundations (HTML, CSS, JS)", description: "Master the trinity of the web. Build pixel-perfect layouts with HTML & CSS, learn responsive design with Flexbox and Grid, and write clean JavaScript (ES6+). Build at least 5 static websites before moving to frameworks.", estimatedTime: "4-6 weeks", topics: ["Semantic HTML5", "CSS Flexbox & Grid", "Responsive Design & Media Queries", "JavaScript ES6+", "DOM Manipulation", "Fetch API"], resources: ["FreeCodeCamp (free)", "The Odin Project (free)", "MDN Web Docs"] },
      { title: "Frontend Frameworks (React)", description: "Master React — the most popular frontend library. Learn components, hooks (useState, useEffect), routing (React Router), state management, and Tailwind CSS for rapid styling. Build 2-3 complete single-page applications.", estimatedTime: "4-6 weeks", topics: ["React Components & JSX", "Hooks (useState, useEffect, useRef)", "React Router & Navigation", "Tailwind CSS", "Forms & Validation", "API Integration"], resources: ["React Official Docs", "Full Stack Open (free)", "Tailwind CSS Documentation"] },
      { title: "Backend & Databases", description: "Build server-side APIs with Node.js/Express. Master PostgreSQL for relational data, Redis for caching. Implement authentication (JWT/OAuth), file uploads, and error handling. Connect your frontend to your own APIs.", estimatedTime: "4-6 weeks", topics: ["Node.js & Express", "PostgreSQL & SQL", "RESTful API Design", "JWT Authentication", "Redis Caching", "Error Handling & Validation"], resources: ["Node.js Official Docs", "PostgreSQL Tutorial", "JWT.io Documentation"] },
      { title: "Next.js & Deployment", description: "Master Next.js for production-grade applications. Learn SSR, SSG, API routes, middleware, and server actions. Deploy to Vercel. Implement SEO optimization, image optimization, and analytics.", estimatedTime: "3-4 weeks", topics: ["Next.js App Router", "SSR & SSG", "API Routes & Server Actions", "Middleware & Auth", "Vercel Deployment", "SEO & Performance"], resources: ["Next.js Official Docs", "Vercel Documentation", "Lee Robinson YouTube"] }
    ],
    projects: [
      { title: "E-Commerce Store", description: "Full store with Stripe API integration." },
      { title: "Social Media Clone", description: "Implement auth, feeds, and websockets." }
    ],
    certifications: ["Meta Full Stack Developer Certificate"],
    timeToJobReady: "8 - 14 Months",
    salaryRange: "$85,000 - $160,000+",
    interviewTopics: ["CORS", "CSR vs SSR", "System Design"],
    faqs: [
      { question: "Should I learn Full Stack right away?", answer: "It's often easier to master frontend or backend first." }
    ]
  },
  {
    title: "Backend Developer",
    slug: "backend-developer",
    seoTitle: "2026 Backend Developer Roadmap",
    description: "Master Node, Python, Java, SQL, and APIs.",
    overview: "Backend Developers build the server-side code powering websites.",
    whyInDemand: "Complex distributed systems require elite logic engineers.",
    beginnerSkills: ["Python/Node/Java", "Command Line"],
    intermediateSkills: ["SQL", "RESTful APIs", "Authentication"],
    advancedSkills: ["Microservices", "Redis Caching", "Docker"],
    tools: ["Node.js", "PostgreSQL", "Redis", "Docker"],
    stepByStepStages: [
      { title: "Language & Databases", description: "Pick a backend language (Node.js, Python, or Java) and master it deeply. Simultaneously learn PostgreSQL — write complex queries, understand indexing, and practice database design with normalization.", estimatedTime: "6-8 weeks", topics: ["Core Language Mastery", "PostgreSQL & Advanced SQL", "Database Design & Normalization", "ORMs (Prisma, SQLAlchemy)", "Redis Basics"], resources: ["PostgreSQL Tutorial", "The Odin Project (free)"] },
      { title: "Server & API Architecture", description: "Build production-grade RESTful APIs with Express (Node) or FastAPI (Python). Master HTTP methods, middleware, authentication (JWT/OAuth), input validation, error handling, and API documentation with Swagger.", estimatedTime: "4-6 weeks", topics: ["HTTP Methods & Status Codes", "Middleware Patterns", "JWT & OAuth 2.0", "Input Validation", "Error Handling", "API Documentation (Swagger)"], resources: ["FastAPI Official Tutorial", "Express.js Guide", "Postman Learning Center"] },
      { title: "Architecture & Deployment", description: "Understand caching strategies (Redis), message queues (RabbitMQ/Kafka), microservices patterns, and containerization with Docker. Learn system design fundamentals for senior-level interviews.", estimatedTime: "4-6 weeks", topics: ["Redis Caching Patterns", "Message Queues", "Microservices vs Monolith", "Docker & Docker Compose", "Load Balancing", "System Design Basics"], resources: ["System Design Primer (GitHub)", "Docker Documentation", "ByteByteGo YouTube"] }
    ],
    projects: [
      { title: "URL Shortener", description: "Scalable service creating short URLs." }
    ],
    certifications: ["AWS Certified Developer"],
    timeToJobReady: "6 - 12 Months",
    salaryRange: "$80,000 - $160,000+",
    interviewTopics: ["Designing scalable APIs", "Optimizing SQL"],
    faqs: [
      { question: "Do I need to know frontend?", answer: "Just enough to test APIs with basic frontends or Postman." }
    ]
  },
  {
    title: "Frontend Developer",
    slug: "frontend-developer",
    seoTitle: "2026 Frontend Developer Roadmap",
    description: "Learn HTML, CSS, JS, and React.",
    overview: "Frontend Developers build the visual, interactive elements of web apps.",
    whyInDemand: "It is the most popular entry point into tech and highly visual.",
    beginnerSkills: ["HTML/CSS", "Vanilla JS", "Responsive Design"],
    intermediateSkills: ["React", "Git", "Tailwind CSS"],
    advancedSkills: ["State Management", "TypeScript", "Next.js"],
    tools: ["React", "Tailwind CSS", "TypeScript", "Vite"],
    stepByStepStages: [
      { title: "HTML, CSS & JavaScript", description: "Master semantic HTML5, modern CSS (Flexbox, Grid, animations, variables), and JavaScript ES6+ (arrow functions, destructuring, promises, async/await). Build at least 10 small projects to build muscle memory.", estimatedTime: "6-8 weeks", topics: ["Semantic HTML5", "CSS Flexbox & Grid", "CSS Custom Properties & Animations", "JavaScript ES6+", "DOM Manipulation", "Async/Await & Fetch API"], resources: ["FreeCodeCamp (free)", "JavaScript.info", "CSS-Tricks"] },
      { title: "React & Component Architecture", description: "Master React — components, hooks, routing, state management, and the component lifecycle. Learn to build reusable, accessible UI components. Integrate with REST APIs and handle loading/error states gracefully.", estimatedTime: "4-6 weeks", topics: ["Components & Props", "Hooks (useState, useEffect, useContext)", "React Router", "State Management (Zustand/Redux)", "API Integration", "Error Boundaries"], resources: ["React Official Docs", "Full Stack Open (free)", "Kent C. Dodds Blog"] },
      { title: "TypeScript, Testing & Next.js", description: "Level up with TypeScript for type safety, testing with Jest/Vitest and React Testing Library, and Next.js for production apps. Learn performance optimization, accessibility, and modern deployment.", estimatedTime: "4-6 weeks", topics: ["TypeScript Fundamentals", "Testing (Jest/Vitest)", "React Testing Library", "Next.js App Router", "Performance Optimization", "Accessibility (a11y)"], resources: ["TypeScript Handbook (free)", "Testing Library Docs", "Next.js Documentation"] }
    ],
    projects: [
      { title: "Movie Database App", description: "React app fetching from TMDB API." }
    ],
    certifications: ["Meta Front-End Developer Certificate"],
    timeToJobReady: "4 - 8 Months",
    salaryRange: "$75,000 - $140,000+",
    interviewTopics: ["Building UI components live", "Closures and Hoisting"],
    faqs: [
      { question: "Should I learn jQuery?", answer: "No, learn React instead." }
    ]
  },
  {
    title: "Digital Marketer",
    slug: "digital-marketer",
    seoTitle: "2026 Digital Marketer Roadmap",
    description: "Learn SEO, PPC, and Content Strategies.",
    overview: "Digital Marketers drive awareness and revenue through online channels.",
    whyInDemand: "Every business needs paying customers.",
    beginnerSkills: ["Content Writing", "Social Media", "SEO"],
    intermediateSkills: ["Google Ads", "Meta Ads", "Google Analytics"],
    advancedSkills: ["CRO", "Marketing Automation", "Content Strategy"],
    tools: ["Google Analytics", "Ahrefs", "Google Ads", "Klaviyo"],
    stepByStepStages: [
      { title: "Content Writing & Copywriting", description: "Master the art of writing persuasive, engaging content. Learn headline formulas, storytelling frameworks, calls-to-action, and content formats that drive traffic and conversions. Practice daily writing.", estimatedTime: "3-4 weeks", topics: ["Headline Formulas", "Storytelling Frameworks", "Calls-to-Action", "Blog Writing", "Social Media Copy", "Email Marketing"], resources: ["Copyblogger (free)", "Everybody Writes (book)", "HubSpot Blog"] },
      { title: "SEO & Paid Advertising", description: "Learn organic search optimization (keyword research, on-page SEO, link building, technical SEO) and paid advertising (Google Ads, Meta Ads). Understand how to allocate budgets and measure ROI.", estimatedTime: "4-6 weeks", topics: ["Keyword Research", "On-Page & Technical SEO", "Link Building", "Google Ads Campaigns", "Meta Ads Manager", "A/B Testing Ads"], resources: ["Ahrefs Blog (free)", "Google Ads Skillshop", "Moz Beginner\'s Guide to SEO"] },
      { title: "Analytics & Conversion Optimization", description: "Master Google Analytics 4 to track user behavior, conversions, and campaign performance. Learn conversion rate optimization (CRO), heatmaps, A/B testing, and marketing attribution models.", estimatedTime: "3-4 weeks", topics: ["Google Analytics 4", "UTM Parameters & Tracking", "Conversion Rate Optimization", "Heatmaps (Hotjar)", "Marketing Attribution", "Dashboard Reporting"], resources: ["Google Analytics Certification (free)", "CXL Institute", "Hotjar Academy"] }
    ],
    projects: [
      { title: "The Niche Blog", description: "Build a WP blog and drive SEO traffic to it." }
    ],
    certifications: ["Google Analytics Certification"],
    timeToJobReady: "3 - 6 Months",
    salaryRange: "$50,000 - $120,000+",
    interviewTopics: ["Allocating Marketing Budgets", "SEO vs SEM"],
    faqs: [
      { question: "Do I need to be an expert in everything?", answer: "No, be T-shaped (broad knowledge, deep in one area)." }
    ]
  },
  {
    title: "Business Analyst",
    slug: "business-analyst",
    seoTitle: "2026 Business Analyst Roadmap",
    description: "Bridge the gap between business and tech.",
    overview: "Business Analysts evaluate a company's business model and its integration with technology.",
    whyInDemand: "Perfect hybrid of business strategy and IT.",
    beginnerSkills: ["Requirement Gathering", "Excel", "Business Writing"],
    intermediateSkills: ["SQL Basics", "BPMN", "Agile/Scrum"],
    advancedSkills: ["Financial Modeling", "Enterprise Architecture"],
    tools: ["Lucidchart", "Jira", "Excel", "Power BI"],
    stepByStepStages: [
      { title: "Requirement Gathering & Analysis", description: "Learn to interview stakeholders, extract business needs, document requirements clearly, and distinguish between explicit and implicit needs. Practice active listening and asking probing questions.", estimatedTime: "2-3 weeks", topics: ["Stakeholder Interviews", "Requirements Elicitation", "Business Requirements Document (BRD)", "Use Cases & User Stories", "Gap Analysis"], resources: ["Business Analysis Body of Knowledge (BABOK)", "IIBA Certification Guide"] },
      { title: "Process Modeling & Documentation", description: "Map out As-Is and To-Be business processes using BPMN notation. Create flowcharts, swimlane diagrams, and data models. Learn to identify bottlenecks and propose process improvements.", estimatedTime: "2-3 weeks", topics: ["BPMN Notation", "Flowcharts & Swimlanes", "As-Is / To-Be Analysis", "Data Flow Diagrams", "Process Optimization"], resources: ["Lucidchart BPMN Guide", "Draw.io (free tool)"] },
      { title: "Agile, Data & Tools", description: "Master Agile/Scrum methodology as a BA. Write clear user stories with acceptance criteria. Learn Jira for project management. Pick up SQL and data visualization tools to analyze data independently.", estimatedTime: "3-4 weeks", topics: ["Agile/Scrum for BAs", "User Stories & Acceptance Criteria", "Jira & Confluence", "SQL Basics", "Power BI / Tableau Basics"], resources: ["Scrum Guide (free)", "Jira Documentation", "Mode SQL Tutorial"] }
    ],
    projects: [
      { title: "Process Optimization", description: "Create As-Is and To-Be process maps for a business." }
    ],
    certifications: ["ECBA", "CBAP"],
    timeToJobReady: "3 - 6 Months",
    salaryRange: "$65,000 - $120,000+",
    interviewTopics: ["Managing stakeholders", "Requirement mapping"],
    faqs: [
      { question: "Does a BA write code?", answer: "No, BAs define requirements logically." }
    ]
  },
  {
    title: "Blockchain Developer",
    slug: "blockchain-developer",
    seoTitle: "2026 Blockchain Developer Roadmap",
    description: "Build Web3 dApps and Smart Contracts.",
    overview: "Blockchain Developers build decentralized applications (dApps) and smart contracts.",
    whyInDemand: "Frontier technology offering massive remote compensation.",
    beginnerSkills: ["Blockchain Fundamentals", "Web Dev (HTML/JS)"],
    intermediateSkills: ["Solidity", "Hardhat/Foundry", "Ethers.js"],
    advancedSkills: ["Security Auditing", "Layer 2 Scaling", "Zero-Knowledge"],
    tools: ["Solidity", "Foundry", "viem", "Alchemy"],
    stepByStepStages: [
      { title: "Web2 Foundations", description: "Before Web3, master Web2. Learn JavaScript deeply, build React frontends, and create Node.js APIs. Understanding traditional web development is essential — blockchain dApps are still web applications at their core.", estimatedTime: "6-8 weeks", topics: ["JavaScript ES6+", "React & Hooks", "Node.js & Express", "REST APIs", "Git & GitHub"], resources: ["The Odin Project (free)", "Full Stack Open (free)"] },
      { title: "Solidity & Smart Contracts", description: "Learn Solidity — the language of Ethereum smart contracts. Understand EVM execution, gas optimization, storage vs memory, events, modifiers, and common patterns. Test and deploy contracts using Hardhat or Foundry.", estimatedTime: "6-8 weeks", topics: ["Solidity Syntax & Types", "Storage vs Memory vs Calldata", "Events & Modifiers", "Gas Optimization", "Hardhat/Foundry Testing", "OpenZeppelin Libraries"], resources: ["Solidity Documentation", "CryptoZombies (interactive, free)", "Patrick Collins Solidity Course (YouTube)"] },
      { title: "dApp Development & Security", description: "Build full decentralized applications connecting React frontends to smart contracts using viem/wagmi. Implement wallet connection (MetaMask, WalletConnect), token standards (ERC-20, ERC-721), and learn security auditing.", estimatedTime: "4-6 weeks", topics: ["viem & wagmi Libraries", "Wallet Integration (MetaMask)", "ERC-20 & ERC-721 Standards", "IPFS for Decentralized Storage", "Security Patterns & Auditing", "Reentrancy & Common Vulnerabilities"], resources: ["viem Documentation", "Alchemy University (free)", "Damn Vulnerable DeFi (CTF)"] }
    ],
    projects: [
      { title: "ERC-20 Token", description: "Deploy your own crypto token." }
    ],
    certifications: ["ConsenSys Developer Bootcamp"],
    timeToJobReady: "8 - 14 Months",
    salaryRange: "$100,000 - $180,000+",
    interviewTopics: ["Gas Optimization", "Reentrancy Attacks"],
    faqs: [
      { question: "Solidity or Rust?", answer: "Start with Solidity (Ethereum)." }
    ]
  },
  {
    title: "Game Developer",
    slug: "game-developer",
    seoTitle: "The Complete Game Developer Roadmap",
    description: "Learn Unity, C#, Unreal, and C++.",
    overview: "Game Developers write the code that brings video games to life (physics, AI, networking).",
    whyInDemand: "Passion-driven industry creating complex mathematical systems.",
    beginnerSkills: ["Language (C#/C++)", "OOP", "Math (Trig)"],
    intermediateSkills: ["Engine Mastery (Unity/Unreal)", "3D Math", "Physics"],
    advancedSkills: ["Profiling", "Memory Management", "Networking"],
    tools: ["Unity", "Unreal Engine", "C#", "C++"],
    stepByStepStages: [
      { title: "Programming & Math Foundations", description: "Learn C# (Unity) or C++ (Unreal) deeply. Master OOP and the math gamedev requires: vectors, matrices, trigonometry, and basic physics concepts. Build console-based games to practice logic.", estimatedTime: "6-8 weeks", topics: ["C# or C++ Mastery", "OOP & Design Patterns", "Vector Math (2D/3D)", "Trigonometry & Physics", "Matrix Transformations"], resources: ["C# Yellow Book (free)", "3Blue1Brown Linear Algebra", "Khan Academy Trigonometry"] },
      { title: "Game Engine Mastery", description: "Master Unity (for 2D/indie/mobile) or Unreal Engine (for AAA/3D). Learn the editor, scene management, physics, animation systems, UI, audio, and particle effects. Build 3-4 complete small games.", estimatedTime: "8-12 weeks", topics: ["Scene & Object Management", "Physics & Collision", "Animation Systems", "UI Systems", "Audio & Particle Effects", "Input Handling"], resources: ["Unity Learn (free)", "Unreal Engine Docs", "Brackeys YouTube (Unity)"] },
      { title: "Game AI, Networking & Optimization", description: "Learn game AI (state machines, behavior trees, pathfinding), multiplayer networking, memory management, and performance profiling. Optimize draw calls, physics, and garbage collection.", estimatedTime: "6-8 weeks", topics: ["State Machines & Behavior Trees", "A* Pathfinding", "Multiplayer Networking", "Profiling & Optimization", "Memory Management", "Shader Basics"], resources: ["Game Programming Patterns (book, free)", "Unity Profiler Docs", "Gaffer On Games (networking)"] }
    ],
    projects: [
      { title: "Flappy Bird Clone", description: "Recreate a classic 2D game perfectly." }
    ],
    certifications: ["Unity Certified Associate"],
    timeToJobReady: "12 - 18 Months",
    salaryRange: "$60,000 - $130,000+",
    interviewTopics: ["Vector math", "Garbage collection in C#"],
    faqs: [
      { question: "Do I need to be a 3D artist?", answer: "No, use free assets while coding." }
    ]
  },
  {
    title: "Machine Learning Engineer",
    slug: "machine-learning-engineer",
    seoTitle: "2026 Machine Learning Engineer Roadmap",
    description: "Train, scale, and deploy ML models into production.",
    overview: "ML Engineers put models into production, making them fast and scalable.",
    whyInDemand: "Highly technical software engineers applying math to business.",
    beginnerSkills: ["Python", "Calculus/Linear Algebra", "Data Structures"],
    intermediateSkills: ["Scikit-Learn", "Deep Learning (PyTorch)", "FastAPI"],
    advancedSkills: ["MLOps", "Distributed Training", "Cloud Deployment"],
    tools: ["PyTorch", "FastAPI", "Docker", "MLflow"],
    stepByStepStages: [
      { title: "Python & Mathematics", description: "Master Python (OOP, decorators, generators) and the math ML requires: linear algebra (vectors, matrices, eigenvalues), multivariate calculus (gradients, chain rule), and probability/statistics.", estimatedTime: "6-8 weeks", topics: ["Advanced Python & OOP", "Linear Algebra (Vectors, Matrices)", "Calculus (Gradients, Chain Rule)", "Probability Distributions", "Optimization Theory"], resources: ["Mathematics for Machine Learning (book, free)", "3Blue1Brown (YouTube)", "Real Python"] },
      { title: "Deep Learning & Model Training", description: "Master PyTorch end-to-end. Build CNNs, RNNs, and Transformers from scratch. Understand backpropagation deeply, not just conceptually. Train models on GPUs, implement custom loss functions, and handle real-world datasets.", estimatedTime: "8-12 weeks", topics: ["Neural Network Architecture", "Backpropagation & Optimization", "CNNs for Computer Vision", "RNNs & Attention Mechanisms", "Transformer Architecture", "Transfer Learning & Fine-tuning"], resources: ["Fast.ai Course (free)", "PyTorch Official Tutorials", "Deep Learning (Goodfellow book)"] },
      { title: "MLOps & Production Deployment", description: "Put models into production. Learn to serve models with FastAPI/TorchServe, containerize with Docker, set up CI/CD for ML, track experiments with MLflow, and monitor model drift in production.", estimatedTime: "4-6 weeks", topics: ["FastAPI Model Serving", "Docker for ML", "MLflow Experiment Tracking", "CI/CD for ML Pipelines", "Model Monitoring & Drift Detection", "Feature Stores"], resources: ["MLOps Zoomcamp (free)", "Full Stack Deep Learning", "FastAPI Documentation"] }
    ],
    projects: [
      { title: "Real-time Fraud API", description: "Deploy a fast fraud detection model." }
    ],
    certifications: ["AWS Certified Machine Learning"],
    timeToJobReady: "8 - 14 Months",
    salaryRange: "$110,000 - $190,000+",
    interviewTopics: ["Math for backpropagation", "Model Optimization"],
    faqs: [
      { question: "Differ from AI Engineer?", answer: "ML Engineer focuses on training custom models, AI wraps LLMs." }
    ]
  },
  {
    title: "Network Engineer",
    slug: "network-engineer",
    seoTitle: "The Complete Network Engineer Roadmap",
    description: "Learn routing, switching, and cloud networking.",
    overview: "Network Engineers design and maintain physical/digital web plumbing.",
    whyInDemand: "Bedrock of all IT; massive data centers require engineers.",
    beginnerSkills: ["OSI Model", "TCP/IP Suite", "Subnetting"],
    intermediateSkills: ["Routing (OSPF, BGP)", "Switching (VLANs)", "Firewalls"],
    advancedSkills: ["Network Automation (Python)", "SDN", "Cloud Networking"],
    tools: ["Cisco IOS", "Wireshark", "Python", "Ansible"],
    stepByStepStages: [
      { title: "Networking Fundamentals", description: "Master the OSI model inside-out, TCP/IP protocol suite, subnetting math (CIDR notation), and how data flows across networks. Practice subnetting until it becomes second nature — it appears on every interview.", estimatedTime: "4-6 weeks", topics: ["OSI Model (7 Layers)", "TCP/IP Suite", "Subnetting & CIDR", "DNS, DHCP, ARP", "Ports & Protocols", "Network Topologies"], resources: ["CompTIA Network+ Guide", "Subnetting Practice (subnetting.org)", "Professor Messer (YouTube)"] },
      { title: "Routing, Switching & Security", description: "Master routing protocols (OSPF, BGP, EIGRP), switching concepts (VLANs, STP, trunking), and network security (ACLs, firewalls, VPNs). Practice on Cisco Packet Tracer or GNS3 simulators.", estimatedTime: "6-8 weeks", topics: ["OSPF & BGP Routing", "EIGRP & Static Routes", "VLANs & Trunking", "Spanning Tree Protocol", "ACLs & Firewalls", "VPN Technologies"], resources: ["Cisco Packet Tracer (free)", "CCNA Official Guide", "Jeremy\'s IT Lab (YouTube)"] },
      { title: "Network Automation & Cloud", description: "Modern networking requires automation. Learn Python with Netmiko/NAPALM to configure devices programmatically, Ansible for configuration management, and cloud networking concepts (AWS VPC, Azure VNet). Prepare for CCNA.", estimatedTime: "4-6 weeks", topics: ["Python for Networking", "Netmiko & NAPALM", "Ansible Network Modules", "REST APIs for Network Devices", "Cloud Networking (AWS VPC)", "CCNA Exam Prep"], resources: ["Network Programmability with Python (book)", "Ansible Network Documentation", "AWS Networking Whitepaper"] }
    ],
    projects: [
      { title: "Packet Tracer Enterprise", description: "Build a simulated medium-business network." }
    ],
    certifications: ["CCNA", "CCNP"],
    timeToJobReady: "6 - 12 Months",
    salaryRange: "$70,000 - $130,000+",
    interviewTopics: ["Subnetting", "TCP 3-way handshake", "Troubleshooting"],
    faqs: [
      { question: "Is hardware dying?", answer: "No, Cloud requires giant data center networks." }
    ]
  },
  {
    title: "Financial Analyst",
    slug: "financial-analyst",
    seoTitle: "2026 Financial Analyst Roadmap",
    description: "Learn Excel modeling, SQL, and Corporate Finance.",
    overview: "Financial Analysts assess financial health, build models, and evaluate M&A.",
    whyInDemand: "Gateway into elite corporate finance and IB.",
    beginnerSkills: ["Accounting Fundamentals", "Excel Skills", "Financial Statements"],
    intermediateSkills: ["3-Statement Modeling", "Variance Analysis", "Valuation (DCF)"],
    advancedSkills: ["SQL/Python", "M&A Modeling", "Scenario Analysis"],
    tools: ["Excel", "SQL", "Tableau", "Power BI"],
    stepByStepStages: [
      { title: "Accounting Foundations", description: "Master the 3 financial statements (Income Statement, Balance Sheet, Cash Flow) and how they interconnect. Understand accrual vs cash accounting, revenue recognition, and the accounting equation.", estimatedTime: "3-4 weeks", topics: ["Income Statement", "Balance Sheet", "Cash Flow Statement", "Statement Linkages", "Accrual vs Cash Accounting", "Key Ratios"], resources: ["Accounting Crash Course (free)", "Wall Street Prep (free resources)", "Investopedia"] },
      { title: "Excel for Finance", description: "Excel is the lifeblood of finance. Master INDEX/MATCH, SUMIFS, PivotTables, data tables, scenario analysis, conditional formatting, and keyboard shortcuts. Speed and accuracy in Excel will set you apart.", estimatedTime: "3-4 weeks", topics: ["INDEX/MATCH & XLOOKUP", "SUMIFS & COUNTIFS", "PivotTables & PivotCharts", "Data Tables & Sensitivity", "Conditional Formatting", "Keyboard Shortcuts"], resources: ["Wall Street Prep Excel Course", "ExcelJet (free)", "CFI Excel Crash Course"] },
      { title: "Financial Modeling & Valuation", description: "Build integrated 3-statement financial models from scratch. Learn DCF valuation, comparable company analysis, and precedent transactions. Practice by modeling real public companies like Apple or Tesla.", estimatedTime: "6-8 weeks", topics: ["3-Statement Modeling", "DCF Valuation", "Comparable Company Analysis", "Precedent Transactions", "Sensitivity Analysis", "LBO Basics"], resources: ["Wall Street Prep (course)", "Breaking Into Wall Street", "Aswath Damodaran (YouTube, free)"] }
    ],
    projects: [
      { title: "Public Company Valuation", description: "Build a DCF for Apple/Tesla." }
    ],
    certifications: ["CFA", "FMVA"],
    timeToJobReady: "4 - 8 Months",
    salaryRange: "$65,000 - $140,000+",
    interviewTopics: ["3 Financial Statements", "Calculating WACC"],
    faqs: [
      { question: "Do I need a pristine finance degree?", answer: "For normal corporate roles, no." }
    ]
  }
];
