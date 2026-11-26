/* ==========================================================
   ALL YOUR CONTENT LIVES HERE.
   Edit this file only — HTML/CSS/JS pick everything up.
   Empty string "" for a link = that button is hidden.
   ========================================================== */

const PROFILE = {
  name: "Simon V",
  fullName: "Simon Vinsentpowl",
  roles: "Aspiring Data Scientist | AI & Machine Learning Enthusiast | Developer",
  tagline: "Transforming Data into Intelligence. Building the Future with AI.",
  role: "Aspiring Data Scientist",
  typing: [
    "Data Scientist",
    "Machine Learning Engineer",
    "Generative AI Enthusiast",
    "Deep Learning Builder",
  ],
  summary:
    "Aspiring Data Scientist with hands-on experience in Python, SQL, Machine Learning, Deep Learning and Generative AI. I build and deploy end-to-end AI/ML projects, turning complex data into actionable business insights.",
  location: "Chennai, Tamil Nadu",
  email: "simon.vinsentpowl@gmail.com",
  phone: "+91 7904464763",            // TODO: confirm this is the number you want public
  phoneLink: "+917904464763",
  github: "https://github.com/SimonAdvika",
  linkedin: "https://www.linkedin.com/in/Simon-v-Advika",
  resume: "assets/Simon_V_Resume.pdf", // put your PDF here
};

const METRICS = [
  { value: 0.93, decimals: 2, label: "ROC-AUC · Churn Model" },
  { value: 9551, decimals: 0, label: "Restaurants Analysed" },
  { value: 7,    decimals: 0, label: "Live Deployed Apps" },
  { value: 8.5,  decimals: 1, label: "GPA · Rank Holder" },
];

const SKILLS = [
  { title: "Languages & Data",
    items: ["Python", "SQL", "Pandas", "NumPy", "Data Cleaning", "Feature Engineering"] },
  { title: "Machine Learning",
    items: ["Scikit-learn", "XGBoost", "CatBoost", "TensorFlow / Keras", "PyTorch", "LSTM", "CTGAN (GANs)", "ARIMA", "NLP"] },
  { title: "Evaluation & Explainability",
    items: ["ROC-AUC", "Precision / Recall / F1", "MAE / RMSE", "Threshold Tuning", "Calibration", "SHAP", "Fairness Auditing"] },
  { title: "Deployment & Tools",
    items: ["Streamlit", "FastAPI", "Docker", "AWS ECR / ECS", "Git", "GitHub"] },
  { title: "Visualization",
    items: ["Matplotlib", "Seaborn", "Power BI"] },
];

/* categories: "ml" | "dl" | "nlp" | "ts" | "deploy"  */
const PROJECTS = [
  {
    title: "ChurnSense AI",
    subtitle: "Telecom Churn · GANs & Deep Learning",
    categories: ["dl", "ml", "deploy"],
    metric: { value: "0.93", label: "ROC-AUC" },
    description:
      "Compared 7 models for churn prediction, including CTGAN synthetic data augmentation. FT-Transformer performed best: recall 0.78, F1 0.76 on 1,318 test customers. Deployed on AWS ECS.",
    tools: ["Python", "PyTorch", "XGBoost", "CatBoost", "CTGAN", "AWS ECS"],
    github: "",  // TODO: exact repo URL
    demo: "https://ch-8ca42af4ac05488c99504a7985968a3f.ecs.ap-southeast-2.on.aws/",
  },
  {
    title: "Bank Customer Churn Prediction",
    subtitle: "Deep Learning",
    categories: ["dl", "ml", "deploy"],
    metric: { value: "DL", label: "Deep Learning" },
    description:
      "Deep learning model that predicts which bank customers are likely to leave, deployed as a live web app on AWS ECS.",
    tools: ["Python", "Deep Learning", "AWS ECS"],
    github: "",
    demo: "https://ch-6390e45faec04c6b9ce6a6cdb1b9608a.ecs.ap-southeast-2.on.aws/",
  },
  {
    title: "Employee Attrition & Risk Scoring",
    subtitle: "Explainable AI + Fairness Audit",
    categories: ["ml", "deploy"],
    metric: { value: "0.81", label: "ROC-AUC" },
    description:
      "SHAP-based driver analysis (income, job level, stock options, overtime) with a fairness audit across gender, age and marital status. Low / Medium / High risk tiers, packaged with Docker and deployed on AWS.",
    tools: ["Scikit-learn", "XGBoost", "SHAP", "Streamlit", "Docker", "AWS"],
    github: "",
    demo: "https://at-7b4550ade3814f0c868f2875853a3009.ecs.ap-southeast-2.on.aws/",
  },
  {
    title: "Review Sentiment Analysis",
    subtitle: "NLP with LSTM",
    categories: ["nlp", "dl", "deploy"],
    metric: { value: "80.3%", label: "Accuracy" },
    description:
      "LSTM classifier trained on 50,000 IMDB reviews (10K vocab, 200-token sequences): 0.81 F1 and 0.85 recall on a 25,000-review test set. Served as an interactive Streamlit app.",
    tools: ["TensorFlow", "Keras", "LSTM", "Scikit-learn", "Streamlit"],
    github: "",
    demo: "https://customer-review-sentiment-analysis-using-nlp-and-lstm-fqggake6.streamlit.app/",
  },
  {
    title: "Restaurant Rating Prediction",
    subtitle: "Regression · 9,551 Zomato restaurants",
    categories: ["ml", "deploy"],
    metric: { value: "0.64", label: "R² Score" },
    description:
      "Compared Linear Regression, Decision Tree, Random Forest and Gradient Boosting across 15 countries. Random Forest was best with MAE 0.25 on rated restaurants.",
    tools: ["Pandas", "Scikit-learn", "Random Forest", "Streamlit"],
    github: "",
    demo: "https://restaurant-intelligence-rating-prediction-system-nvmcfqldfsvhx.streamlit.app/",
  },
  {
    title: "Care Load & Placement Forecasting",
    subtitle: "Time-Series Forecasting",
    categories: ["ts", "ml", "deploy"],
    metric: { value: "14-day", label: "Forecast" },
    description:
      "Forecast of children in HHS care from daily data (Jan 2023 – Dec 2025) using lag and rolling features. Random Forest, Gradient Boosting and ARIMA vs a naive baseline, with a capacity-pressure alert dashboard.",
    tools: ["Pandas", "Statsmodels", "ARIMA", "Scikit-learn", "Streamlit"],
    github: "",
    demo: "https://predictive-forecasting-of-care-load-placement-demand-njoa6wmzh.streamlit.app/",
  },
  {
    title: "The Countdown",
    subtitle: "US Top 50 Analysis",
    categories: ["deploy"],
    metric: { value: "Live", label: "AWS ECS" },
    description:
      "Data analysis app for the US Top 50, deployed live on AWS ECS.",
    tools: ["Python", "Data Analysis", "AWS ECS"],
    github: "",
    demo: "https://to-236f7ec981814ba4a62c5d0dcce00afb.ecs.ap-southeast-2.on.aws/",
  },
];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "ml", label: "ML" },
  { key: "dl", label: "Deep Learning" },
  { key: "nlp", label: "NLP" },
  { key: "ts", label: "Time-Series" },
  { key: "deploy", label: "Deployed" },
];

const EXPERIENCE = [
  {
    role: "Data Science Intern",
    company: "Unified Mentor Pvt. Ltd.",
    period: "Aug 2026 – Present",
    points: [
      "Built an employee attrition risk-scoring model on a 1,470-record HR dataset (16% attrition) with 4 engineered features.",
      "Compared Logistic Regression, Random Forest and XGBoost; chose a calibrated Logistic Regression with a validation-tuned threshold: ROC-AUC 0.81, recall 0.58, F1 0.52.",
      "Converted probabilities into Low / Medium / High risk tiers for HR action.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Cognifyz IT Solutions Pvt. Ltd.",
    period: "Aug 2026 – Sep 2026",
    points: [
      "Analysed 9,551 Zomato restaurants across 15 countries and 141 cities; cleaned duplicates and missing values.",
      "Compared 4 regression models to predict rating; Random Forest reached R² 0.64 and MAE 0.25.",
    ],
  },
];

const CERTIFICATIONS = [
  {
    title: "Data Science with Generative AI",
    issuer: "Entri Elevate | Illinois, NSDC",
    period: "Apr 2026 – Apr 2027",
    status: "In Progress", // change to "Completed" when done
    covers: "Python, SQL, Statistics & EDA, ML & Deep Learning, Generative AI & LLMs, Power BI, hands-on projects",
  },
];

const EDUCATION = [
  {
    degree: "BCA in Data Science",
    school: "SRM Institute of Science and Technology, Chennai",
    period: "2025 – Present",
    note: "GPA 8.5 · Department Rank Holder",
  },
  {
    degree: "Diploma in Computer Engineering",
    school: "Vignesh Polytechnic College, Tiruvannamalai",
    period: "2021 – 2024",
    note: "78%",
  },
];
