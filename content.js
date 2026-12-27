/*
  ============================================================
  YOUR CONTENT LIVES HERE
  ------------------------------------------------------------
  Edit the text in quotes. Keep the commas and brackets as they are.
  Add a project or job? Copy one block, paste it under the others,
  and fill it in. Anything left as "" (empty) is hidden on the page.
  ============================================================
*/

window.PORTFOLIO = {
  person: {
    name: "VISHESH KUMAR MALATHKAR",
    initials: "VK",
    photo: "profile.jpg",
    headline: "Data and business analyst who turns messy operational data into decisions leaders actually act on.",
    role: "Data & Business Analyst · SAP & AI",
    location: "United States",
    email: "visheshkumarmalathkar@gmail.com",
    phone: "(989) 906-4238",
    github: "https://github.com/hellgate-coder",
    linkedin: "https://www.linkedin.com/in/vishesh-kumar-m/",
    website: "",
    resume: "resume.pdf",
    availability: "Open to full-time roles",
    updated: "December 2026"
  },

  about: [
    "I am a data and business analyst who has just completed an M.S. in Information Systems at Central Michigan University, with a focus on business data analytics, SAP and AI.",
    "My work so far has covered higher-education operations, workforce analytics at Amazon, and consumer research for Beats by Dre. In each case the job was the same: take a messy dataset, find the few numbers that matter, and explain them clearly to the people who have to make the call.",
    "I have also built the data side of products myself. As the founding data hire at TruVit Health Services, I owned the pipelines and databases behind an online diagnostics platform."
  ],

  experience: [
    {
      company: "Central Michigan University",
      role: "Data Analyst, Residence Life Moving Crew",
      type: "Part-time",
      period: "Jan 2025 – Dec 2026",
      location: "Mount Pleasant, MI",
      points: [
        "Managed and analyzed accommodation data for 5,000+ students, cutting room assignment errors by 8% and improving inventory tracking accuracy by 7%.",
        "Cut the monthly operating budget by 10% through data-driven cost analysis, and saved 5% on event budgets by renegotiating vendor and resource allocations.",
        "Lowered repair costs by 15% year over year and reduced recurring damage incidents by 10% through maintenance tracking, root-cause analysis and predictive analysis.",
        "Partnered with 6+ departments to build cost expectation models, improving budget forecast accuracy by 9% and planning efficiency by 8%."
      ]
    },
    {
      company: "Amazon",
      role: "Remote Operational Strategy & People Analytics Externship",
      type: "Externship",
      period: "Dec 2025 – Mar 2026",
      location: "Remote",
      points: [
        "Analyzed 50K+ workforce records across 8 operational metrics for 3 distribution centers, uncovering $2M in productivity loss from shift handoff delays. Presented the findings to senior leadership, which led to a revised scheduling protocol.",
        "Built a cohort-based segmentation framework using qualitative coding on 1,200+ employee responses across 12 cohorts, to target retention efforts at high-risk groups.",
        "Designed an attrition-risk scoring algorithm that ranks workforce segments using 15+ variables, including tenure, performance and sentiment. It flagged 3 critical cohorts behind 40% of voluntary turnover.",
        "Built 4 executive Tableau dashboards on productivity KPIs. The VP of Operations used them weekly for $5M+ in quarterly labor allocation decisions."
      ]
    },
    {
      company: "Beats by Dre",
      role: "Remote Data Analytics Externship",
      type: "Externship",
      period: "Apr 2026 – Jul 2026",
      location: "Remote",
      points: [
        "Led mixed-methods research on 2,000+ Gen Z consumer surveys and 5,000+ social media mentions to find audio device preference trends and brand perception gaps.",
        "Ran sentiment analysis with Python (NLTK, TextBlob) and Google Gemini across 12 audio brands, sorting 8,000+ comments by sentiment and product feature.",
        "Presented an interactive Power BI dashboard to executives. It identified 3 perception gaps that shaped a Gen Z engagement strategy and a $500K campaign budget."
      ]
    },
    {
      company: "TruVit Health Services",
      role: "Data Engineer, Founding Data Hire",
      type: "Full-time",
      period: "Jan 2024 – Nov 2024",
      location: "Hyderabad, India",
      points: [
        "Owned the online data platform for a diagnostics startup as its early data hire, covering home collection, lab testing, reporting and patient notifications.",
        "Built and maintained data pipelines for real-time home diagnostic orders and patient scheduling. Cut report generation latency to meet a 6-hour delivery SLA.",
        "Built automated ETL pipelines that bring together lab databases, prescription uploads and mobile app booking logs, covering 650+ diagnostic tests.",
        "Designed relational schemas and optimized complex SQL behind executive dashboards for daily test volume, franchise performance and turnaround time.",
        "Set up validation and monitoring so data stayed at 99.9% integrity across health records, results and customer notifications.",
        "Built real-time order tracking and notifications for the Android and iOS apps, plus dispatch logic that matches each home collection to the nearest franchise centre within a 3 km grid."
      ]
    }
  ],

  // Your best work first. Each project has a short summary and optional bullet points.
  // `status`: "live", "in progress", "archived", or "" to hide the tag.
  projects: [
    {
      title: "AI-Powered Document Intelligence System",
      summary: "A retrieval system that lets a research team search large document collections by meaning, not just keywords.",
      points: [
        "Built a RAG pipeline on GPT-4o and ChromaDB with semantic similarity search over 5,000+ document pages, reaching 92% retrieval accuracy.",
        "Designed the chunking strategy (500-token overlap) and embeddings, producing 12K+ vectors.",
        "Cut average search time by 60%, from 15 minutes to 6, in a 2-week pilot with 8 active users."
      ],
      details: "A public demo on six sample policy documents written for this demo. It shows the search approach, not the results above.",
      stack: ["Python", "LangChain", "OpenAI API", "ChromaDB", "FastAPI"],
      role: "Solo project",
      year: "2025",
      status: "",
      links: { live: "", repo: "https://github.com/hellgate-coder/work-ai-document-intelligence", writeup: "" }
    },
    {
      title: "Employee Sentiment & Retention Risk Platform",
      summary: "An analytics platform that scores employee reviews to show where retention risk is building, by job function and by company.",
      points: [
        "Processed 50K+ Glassdoor reviews from 200 tech companies, using LLM-based sentiment classification through the OpenAI API.",
        "Built an AI-assisted cohort scoring algorithm across 15 job functions. It found work-life balance to be the top friction point for engineers, at 42% negative sentiment.",
        "Designed a normalized MySQL schema and REST APIs, plus an interactive dashboard so HR teams can compare risk by function and company."
      ],
      details: "A public demo on 1,500 synthetic reviews written for this demo. It shows the scoring approach, not the results above.",
      stack: ["Python", "OpenAI API", "MySQL", "Scikit-learn", "React", "Node.js"],
      role: "Solo project",
      year: "2025",
      status: "",
      links: { live: "", repo: "https://github.com/hellgate-coder/work-employee-sentiment-retention", writeup: "" }
    },
    {
      title: "Insurance Claims Fraud Detection Pipeline",
      summary: "An ETL pipeline and anomaly detection system that flags suspicious insurance claims for investigation.",
      points: [
        "Built an ETL pipeline in Python and SQL that loads 2M+ claim records from 3 legacy systems (CSV, JSON, XML) into a PostgreSQL warehouse.",
        "Implemented statistical anomaly detection on claim amounts, frequency and provider behavior. It flagged 1,200 high-risk claims, 15% more than the previous manual process found.",
        "Built Power BI dashboards with drill-down by region, provider and claim type. The fraud investigation team uses them daily."
      ],
      details: "A public demo on synthetic claims generated by the included script. It shows the pipeline, not the results above.",
      stack: ["Python", "SQL", "PostgreSQL", "Power BI"],
      role: "Project",
      year: "2025",
      status: "",
      links: { live: "", repo: "https://github.com/hellgate-coder/work-insurance-claims-fraud-pipeline", writeup: "" }
    },
    {
      title: "Enterprise Process Mining & Optimization",
      summary: "A Celonis process-mining study of a 1,100+ case device-repair workflow, with recommendations to cut rework.",
      points: [
        "Mapped 60 case variants and found the analysis stage (about 23 min) was the main bottleneck.",
        "Found a 27% rework rate: 50% for simple repairs and 14% for complex ones. Linked certain defect types to rework probability above 50%.",
        "Showed only 14% compliance with the customer-notification SLA. Rework loops raised average throughput time from 66.6 to 85.3 minutes.",
        "Built a dashboard benchmarking 6 technicians on throughput against rework, to support skill-based routing. Delivered 5 improvement recommendations."
      ],
      details: "A public demo on a synthetic event log with invented steps. It shows the analysis method, not the results above.",
      stack: ["Celonis", "PQL", "Process Explorer", "Variant Explorer"],
      role: "Coursework, Enterprise Systems Management",
      year: "2025",
      status: "",
      links: { live: "", repo: "https://github.com/hellgate-coder/msis-enterprise-process-mining", writeup: "" }
    },
    {
      title: "Computer Vision Virtual Try-On System",
      summary: "A real-time AR prototype that places garments over a person's body on camera.",
      points: [
        "Processed video at 30 FPS with under 100 ms latency, using face detection (Haar Cascades) and pose estimation to anchor garments to body landmarks.",
        "Reached 85% user satisfaction in pilot testing with 25 users."
      ],
      details: "A public demo that places a drawn placeholder shirt under a detected face. It shows the approach, not the results above.",
      stack: ["Python", "OpenCV", "Computer Vision"],
      role: "Project",
      year: "",
      status: "",
      links: { live: "", repo: "https://github.com/hellgate-coder/btech-computer-vision-virtual-tryon", writeup: "" }
    }
    ,
    {
      title: "YouTube & Spotify Data Analysis",
      summary: "An analysis of listening and viewing behaviour on YouTube and Spotify, to find content trends and engagement patterns.",
      points: [
        "Prepared and cleaned the data in Python (Pandas, NumPy, Matplotlib).",
        "Stored the data in MySQL and queried it with SQL.",
        "Built visual reports in Tableau and Power BI for stakeholders to explore."
      ],
      details: "",
      stack: ["Python", "SQL", "MySQL", "Tableau", "Power BI"],
      role: "Personal project",
      year: "2026",
      status: "",
      links: { live: "", repo: "https://github.com/hellgate-coder/youtube-spotify-data-analysis", writeup: "" }
    },
    {
      title: "Productivity Tracker",
      summary: "A daily time tracker. You log what you're doing with one click, and it sorts the day into focus, distraction and neutral time.",
      points: [
        "Tracks each day's activities in categories you set, then splits the time into focus, distraction, and neutral.",
        "Log an activity from a set of categories you can customise, and see it on a timeline through the day.",
        "Shows focus and distraction hours for the day, with an end-of-day summary and a history page.",
        "Built with Next.js and TypeScript and deployed on Vercel."
      ],
      details: "",
      stack: ["TypeScript", "Next.js"],
      role: "Personal project",
      year: "2026",
      status: "live",
      links: { live: "https://productivity-tracker-ecru-zeta.vercel.app", repo: "https://github.com/hellgate-coder/productivity-tracker", writeup: "" }
    },
    {
      title: "Finance AI: Personal Finance Intelligence Platform",
      summary: "A personal finance platform that tracks transactions and answers questions about spending with an LLM, using semantic retrieval to keep prompts small.",
      points: [
        "Built a FastAPI and SQLite backend for transaction management and category-based spending summaries.",
        "Added retrieval-based Q&A: transactions are embedded into a FAISS index, and only the most relevant ones are sent to the OpenAI API, which cuts token use and grounds the answers.",
        "Generates spending analysis, including spending patterns, budget suggestions and unusual trend detection."
      ],
      details: "",
      stack: ["Python", "FastAPI", "SQLite", "FAISS", "OpenAI API"],
      role: "Personal project",
      year: "2026",
      status: "live",
      links: { live: "https://wallet-whisperer-94.lovable.app", repo: "https://github.com/hellgate-coder/finance-ai-platform", writeup: "" }
    },
    {
      title: "React Analytics Dashboard",
      summary: "A React and Vite dashboard for portfolio, price and transaction data, with side navigation and separate Dashboard, Transaction and Support pages.",
      points: [
        "Dashboard page with portfolio, price and transaction sections, built from reusable card components.",
        "Transaction page with a table view, plus a Support page with contact cards.",
        "Responsive layout with a sidebar, a top navigation bar and a mobile drawer."
      ],
      details: "",
      stack: ["React", "Vite", "JavaScript"],
      role: "Personal project",
      year: "2024",
      status: "live",
      links: { live: "https://hellgate-coder.github.io/react-dashboard/", repo: "https://github.com/hellgate-coder/react-dashboard", writeup: "" }
    },
    {
      title: "Telco Customer Churn: Five ML Classifiers",
      summary: "A benchmark of five machine-learning classifiers that predict which telecom customers will churn, weighing the cost of missed churners against unnecessary retention offers.",
      points: [
        "Cleaned and encoded 7,032 customer records into 40 features, with a stratified 80/20 train-test split.",
        "Compared Logistic Regression, KNN, Decision Tree, Random Forest and a neural network on accuracy, precision, recall, F1 and ROC-AUC.",
        "Logistic Regression had the best F1 score (0.609), and it tied with Random Forest for the top ROC-AUC (0.836)."
      ],
      details: "",
      stack: ["Python", "pandas", "scikit-learn", "Jupyter"],
      role: "Coursework, M.S. Information Systems (BIS 581)",
      year: "2026",
      status: "",
      links: { live: "", repo: "https://github.com/hellgate-coder/msis-telco-customer-churn", writeup: "" }
    },
    {
      title: "Health Insurance Charges: Multiple Linear Regression",
      summary: "An OLS regression of US health insurance charges that finds smoking, age, BMI and dependents to be the significant predictors.",
      points: [
        "Smokers average $32,050 in charges against $8,434 for non-smokers.",
        "The final model reached R-squared 0.741 on training data and 0.769 on test data.",
        "Checked multicollinearity with VIF; every predictor stayed below 10 on both sets."
      ],
      details: "",
      stack: ["Python", "statsmodels", "scikit-learn", "pandas"],
      role: "Coursework, M.S. Information Systems (BIS 581)",
      year: "2026",
      status: "",
      links: { live: "", repo: "https://github.com/hellgate-coder/msis-insurance-charges-regression", writeup: "" }
    },
    {
      title: "Titanic Survival with a Decision Tree",
      summary: "A depth-2 decision tree that predicts Titanic survival from sex and passenger class, with an interpretation of what drove survival.",
      points: [
        "Sex was the strongest predictor: 74% of women survived against 19% of men. Feature importance was 0.754 for sex and 0.246 for class.",
        "Reached 77.65% test accuracy (139 of 179), with only 2 false positives."
      ],
      details: "",
      stack: ["Python", "pandas", "scikit-learn", "Jupyter"],
      role: "Coursework, M.S. Information Systems (BIS 581)",
      year: "2026",
      status: "",
      links: { live: "", repo: "https://github.com/hellgate-coder/msis-titanic-decision-tree", writeup: "" }
    },
    {
      title: "Titanic Survival with a Neural Network",
      summary: "A small Keras neural network that predicts Titanic survival from age and fare, tuned with a grid search over batch size and epochs.",
      points: [
        "Built a 9-parameter network with two hidden ReLU units and grid-searched batch size and epochs.",
        "Reached 64.6% test accuracy on 268 held-out passengers, against 66.8% on the training data."
      ],
      details: "",
      stack: ["Python", "TensorFlow / Keras", "pandas", "scikit-learn"],
      role: "Coursework, M.S. Information Systems (BIS 581)",
      year: "2026",
      status: "",
      links: { live: "", repo: "https://github.com/hellgate-coder/msis-titanic-neural-network", writeup: "" }
    },
    {
      title: "CMU After Hours Food Service",
      summary: "A Streamlit and MySQL app that redistributes surplus Central Michigan University dining food to students for same-night pickup.",
      points: [
        "Role-based access for students, dining staff and administrators, with PBKDF2 password hashing and persistent login sessions.",
        "Students reserve up to two servings and get a QR pickup code. Staff post food, manage orders and verify pickups.",
        "Transaction-safe inventory claims, so each reservation is checked against stock. Administrators see analytics by date and dining hall, with CSV export."
      ],
      details: "",
      stack: ["Python", "Streamlit", "MySQL", "Pandas", "Altair"],
      role: "Group project, master's final project",
      year: "2026",
      status: "",
      links: { live: "", repo: "https://github.com/hellgate-coder/cmu-after-hours-food-service", writeup: "" }
    }
  ],

  education: [
    {
      school: "Central Michigan University",
      degree: "M.S. Information Systems · Business Data Analytics, SAP & AI",
      period: "Jan 2025 – Dec 2026 · Completed",
      location: "Mount Pleasant, MI",
      notes: "GPA 3.89 / 4.0 · Coursework: Database Management, Business Analytics, Data Visualization, Statistical Analysis, Machine Learning, Predictive Modeling, SAP Enterprise Systems, Enterprise Systems Management (SAP/Celonis)"
    },
    {
      school: "Vidya Jyothi Institute of Technology",
      degree: "B.Tech, Computer Science Engineering",
      period: "2022 – 2024",
      location: "Hyderabad, India",
      notes: "Full-stack development, SQL, computer networks, operating systems"
    }
  ],

  // Grouped skills. Only list what you can talk about in an interview.
  skills: {
    "Analytics": ["Python (Pandas, NumPy, Scikit-learn, Statsmodels)", "R", "SQL (CTEs, window functions, query optimization)", "Predictive modeling, forecasting, A/B testing"],
    "BI": ["Power BI (DAX, Power Query)", "Tableau", "Looker Studio", "Excel (PivotTables, XLOOKUP, what-if modeling)"],
    "Data & Cloud": ["ETL pipelines", "Data warehousing", "PostgreSQL, MySQL, MongoDB", "AWS (Lambda, S3, RDS), Azure, GCP"],
    "ERP & Process": ["Celonis (Process Explorer, PQL)", "SAP Analytics Cloud, SAP S/4HANA fundamentals", "Lean / Six Sigma fundamentals"],
    "AI & ML": ["LLM application development","LangChain, LlamaIndex, OpenAI API, Anthropic Claude API", "RAG pipelines, vector databases (Pinecone, ChromaDB)", "TensorFlow, PyTorch, NLP (NLTK, spaCy)"],
    "Web": ["TypeScript, JavaScript", "HTML, CSS", "React, Next.js, Node.js"],
    "Tools": ["Git / GitHub, Jira, Agile / Scrum", "Power Automate, Jupyter", "FERPA-compliant data management, GDPR / CCPA awareness"]
  },

  // Certifications and programs. Leave [] if none.
  recognition: [
    { title: "AWS Certified Cloud Practitioner", by: "Amazon Web Services", year: "" },
    { title: "Google Data Analytics Professional Certificate", by: "Google", year: "" },
    { title: "Microsoft Certified: Data Analyst Associate", by: "Microsoft", year: "" },
    { title: "Tableau Certified Data Analyst", by: "Tableau", year: "" },
    { title: "McKinsey Forward Program, Core Skills", by: "McKinsey.org · Completed Dec 5, 2026", year: "" }
  ]
};
