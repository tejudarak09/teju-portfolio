import type { LucideIcon } from "lucide-react";
import { BarChart3, Cloud, DatabaseZap, LayoutDashboard, LineChart, Workflow } from "lucide-react";

/* ============================================================
   CENTRAL CONTENT FILE — Tejasvi Darak
   Data Analyst & Data Engineer portfolio.
   Every number below comes from a built, verified project.
   Personal learning projects — not employment claims.
   ============================================================ */

export const profile = {
  initials: "TD",
  name: "Tejasvi Darak",
  role: "Data Analyst & Data Engineer",
  location: "Hyderabad, India",
  linkedin: "https://www.linkedin.com/in/tejasvidarak/",
  github: "https://github.com/tejudarak09",
  email: "tejudarak002@gmail.com",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "demo", label: "Live Demo" },
  { id: "testing", label: "Testing" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  label: "DATA ANALYTICS · DATA ENGINEERING",
  heading: "Data Analyst & Data Engineer",
  description:
    "I build reliable data pipelines and turn the data they deliver into dashboards, models and decisions — SQL and Python at the core, from raw ingestion to a stakeholder-ready view.",
  meta: ["Hyderabad, India", "BTech CSE, KL University · 2026"],
};

export interface Capability {
  track: "analytics" | "engineering";
  title: string;
  icon: LucideIcon;
  description: string;
  skills: string[];
}

export const capabilities: Capability[] = [
  {
    track: "analytics",
    title: "Data Analytics",
    icon: BarChart3,
    description:
      "Business questions answered with evidence: KPI design, exploratory analysis, forecasting and regression models, and BI dashboards stakeholders can act on.",
    skills: [
      "SQL",
      "Python",
      "Power BI",
      "Tableau",
      "Excel",
      "KPI Design",
      "Forecasting & Regression",
      "RFM Segmentation",
    ],
  },
  {
    track: "engineering",
    title: "Data Engineering",
    icon: DatabaseZap,
    description:
      "Pipelines that land clean, tested, analytics-ready data: batch and streaming ingestion, dimensional modelling, data-quality checks and cloud lakehouse patterns.",
    skills: [
      "ETL / ELT",
      "PostgreSQL & MySQL",
      "dbt",
      "Apache Airflow",
      "Apache Kafka",
      "PySpark",
      "AWS S3 · Lambda · Glue · Athena",
      "Data Quality",
    ],
  },
];

/* Proof strip — verified project numbers, labelled as project work. */
export const proofStats = [
  { value: "1.07M", label: "transactions analysed", note: "Sales forecasting build" },
  { value: "50,000", label: "orders per pipeline build", note: "ETL + lakehouse projects" },
  { value: "48,029", label: "orders in a live dashboard", note: "Food delivery analytics" },
  { value: "38", label: "dbt data tests passing", note: "Medallion model checks" },
];

export const aboutParagraphs = [
  "I am a Computer Science and Engineering graduate (KL University, 2026) with a Data Science background, working across both sides of the data stack. As an analyst, I use SQL and Python to answer business questions — marketing ROI, sales forecasting, customer retention, HR attrition and credit risk — and present findings in Power BI, Tableau and Excel. As an engineer, I build the pipelines behind that analysis: batch ETL into PostgreSQL, Kafka and PySpark streaming, dbt medallion models, and a serverless AWS lakehouse.",
  "These are personal learning projects, built end to end on real datasets. I validate results independently — KPIs cross-checked in SQL, models compared against honest baselines — and I state assumptions and limitations openly rather than overselling a number.",
];

export const principles = [
  {
    title: "Validate, don't assume",
    text: "Headline numbers are reproduced a second way — usually in SQL — before they are reported.",
  },
  {
    title: "Honest baselines",
    text: "Forecasts and models are judged against naive and majority-class baselines, not in isolation.",
  },
  {
    title: "Limitations stated",
    text: "Observational data, small samples and proxy labels are called out in every project write-up.",
  },
];

export interface CaseStudy {
  overview: string;
  problem: string;
  architecture: string[];
  outputs: string[];
  dqChecks: string[];
}

export interface Project {
  id: string;
  title: string;
  track: "analytics" | "engineering";
  category: string;
  description: string;
  tags: string[];
  results: { value: string; label: string }[];
  /** Real URL, or undefined when there is nothing public to link. */
  link?: string;
  linkLabel?: string;
  caseStudy?: CaseStudy;
}

export const projects: Project[] = [
  {
    id: "marketing-roi",
    title: "Marketing Campaign ROI & Spend Optimization",
    track: "analytics",
    category: "Marketing Analytics · Dec 2026",
    description:
      "Modelled 209 weeks of marketing spend across 7 channels with OLS regression (R² 0.56) to estimate marginal returns by channel and identify where budget reallocation creates the most value. Every KPI cross-checked in SQL; an unreliable high-return channel with too little spend share was flagged and excluded from recommendations.",
    tags: ["SQL", "Python", "Power BI", "Regression"],
    results: [
      { value: "209", label: "weeks analysed" },
      { value: "7", label: "channels modelled" },
      { value: "0.56", label: "model R²" },
      { value: "7.04x", label: "Instagram marginal return" },
    ],
    link: "https://github.com/tejudarak09/marketing-campaign-roi",
  },
  {
    id: "sales-forecasting",
    title: "Sales Forecasting & Seasonality Analysis",
    track: "analytics",
    category: "Sales Analytics · Dec 2026",
    description:
      "Analysed 1.07M retail transactions covering £20.33M of revenue over 24 months, quantified seasonality (November index 1.76 vs February 0.62), and built a trend-plus-seasonality forecast model that beat a seasonal-naive baseline. Revenue and monthly totals reproduced independently in SQL.",
    tags: ["SQL", "Python", "Power BI", "Forecasting"],
    results: [
      { value: "1.07M", label: "transactions analysed" },
      { value: "£20.33M", label: "revenue over 24 months" },
      { value: "3.90%", label: "forecast MAPE" },
      { value: "1.76", label: "November seasonal index" },
    ],
    link: "https://github.com/tejudarak09/sales-forecasting-analytics",
  },
  {
    id: "hr-attrition",
    title: "HR Attrition Analytics",
    track: "analytics",
    category: "People Analytics · Dec 2026",
    description:
      "Analysed 1,470 employee records to find where attrition risk concentrates: Sales Representatives at 39.76%, overtime employees at 30.53% vs 10.44%, and first-year employees at 34.88%. Built a logistic-regression risk model and reported its limitations and majority-class baseline honestly.",
    tags: ["SQL", "Python", "Power BI", "Logistic Regression"],
    results: [
      { value: "1,470", label: "employees analysed" },
      { value: "16.12%", label: "attrition rate" },
      { value: "0.807", label: "model ROC-AUC" },
      { value: "39.76%", label: "Sales Rep attrition" },
    ],
    link: "https://github.com/tejudarak09/hr-attrition-analytics",
  },
  {
    id: "bank-loan-default",
    title: "Bank Loan Default & Credit Risk Analytics",
    track: "analytics",
    category: "Risk Analytics · Dec 2026",
    description:
      "Analysed 1,000 credit applicants to identify early risk signals and design practical risk tiers — a negative checking-account balance meant a 49.27% bad-credit rate vs 11.68% with no account. Logistic-regression model excluding demographic fields for fairness, with a cost-sensitive decision threshold.",
    tags: ["SQL", "Python", "Power BI", "Credit Risk"],
    results: [
      { value: "1,000", label: "applicants analysed" },
      { value: "30%", label: "bad-credit rate" },
      { value: "0.803", label: "model ROC-AUC" },
      { value: "49.27%", label: "bad rate, negative balance" },
    ],
    link: "https://github.com/tejudarak09/bank-loan-default-analytics",
  },
  {
    id: "retail-bi",
    title: "Retail Business Intelligence & Profitability Analysis",
    track: "analytics",
    category: "Business Intelligence",
    description:
      "Analyzed retail sales with SQL (joins, aggregations, CTEs) to find revenue and profitability patterns. Power BI DAX measures and dashboard-ready outputs tracking sales, margins, regions and product KPIs.",
    tags: ["SQL", "Power BI", "DAX", "Excel"],
    results: [
      { value: "$2.30M", label: "total sales" },
      { value: "$286,397", label: "total profit" },
      { value: "12.47%", label: "profit margin" },
      { value: "5,009", label: "orders analyzed" },
    ],
    link: "https://github.com/tejudarak09/retail-bi-profitability",
    caseStudy: {
      overview:
        "A retail BI build on the Superstore dataset: SQL star schema with 11 proven KPI queries, a 17-measure DAX library, and an Excel workbook of computed results — every number here was executed against the built database.",
      problem:
        "Retail leadership needs to know which products, regions and discount policies actually make money — and which quietly destroy margin.",
      architecture: [
        "DATA SOURCE — Superstore retail dataset",
        "SQLITE STAR SCHEMA — fact_sales with customer, product and geography dimensions",
        "SQL KPI LAYER — 11 proven queries: joins, CTEs, window functions",
        "DAX LIBRARY — 17 measures for revenue, profit, margin and AOV",
        "EXCEL WORKBOOK — 6 sheets of computed, reconciled results",
      ],
      outputs: [
        "$2,297,200.86 sales, $286,397.02 profit, 12.47% margin across 5,009 orders",
        "Discounts above 20% destroy $135,376.06 of profit",
        "Tables lose $17,725.48 despite $206,965.53 in sales; West is the best region",
        "Top customer by sales (Sean Miller, $25,043.05) is actually loss-making",
      ],
      dqChecks: [
        "Analysis ran twice with identical outputs — fully deterministic",
        "Every SQL query executed against the built database, not hand-written estimates",
        "Excel values reconciled exactly to the SQL outputs",
      ],
    },
  },
  {
    id: "customer-retention",
    title: "Customer Retention & Marketing Campaign Analytics",
    track: "analytics",
    category: "Customer Analytics",
    description:
      "Segmented 2,237 customers with RFM and recency-based retention bands in Python and SQL. Champions and Loyal customers drive 88.64% of spend, and campaign response drops sharply as customers go dormant — a clear case for earlier re-engagement.",
    tags: ["Python", "SQL", "Power BI", "Pandas"],
    results: [
      { value: "2,237", label: "customers segmented" },
      { value: "88.64%", label: "spend from Champions + Loyal" },
      { value: "27.18%", label: "accepted at least one campaign" },
      { value: "14.93%", label: "final campaign response" },
    ],
  },
  {
    id: "dasheats",
    title: "Food Delivery Analytics Engineering (DashEats)",
    track: "engineering",
    category: "Analytics Engineering · Live Dashboard",
    description:
      "A dbt medallion model over PostgreSQL feeding a live executive dashboard for food-delivery KPIs over 48,029 orders — revenue, average order value and on-time delivery — with 38 data tests green.",
    tags: ["dbt", "PostgreSQL", "SQL", "Streamlit"],
    results: [
      { value: "48,029", label: "orders in dashboard" },
      { value: "₹3.67 Cr", label: "total revenue" },
      { value: "₹766", label: "average order value" },
      { value: "88.3%", label: "on-time delivery" },
    ],
    link: "https://food-delivery-analytics-sknto3urot5hms9fkfbdbk.streamlit.app/",
    linkLabel: "Live Demo",
  },
  {
    id: "ecommerce-etl",
    title: "E-Commerce End-to-End Data Engineering Pipeline",
    track: "engineering",
    category: "Batch ETL · Orchestration",
    description:
      "A data engineering workflow that ingests e-commerce data, validates records, transforms raw datasets, stores structured data, and prepares analytics-ready outputs.",
    tags: ["Python", "SQL", "Apache Airflow", "PostgreSQL"],
    results: [
      { value: "50,000", label: "orders processed" },
      { value: "₹37.95 Cr", label: "total revenue" },
      { value: "₹8,916", label: "average order value" },
      { value: "38/38", label: "data-quality checks green" },
    ],
    link: "https://github.com/tejudarak09/ecommerce-etl-pipeline",
    caseStudy: {
      overview:
        "An end-to-end batch ETL pipeline that takes raw e-commerce order data from a Python generator, lands it in PostgreSQL staging, and orchestrates ELT into analytics-ready star-schema tables with Airflow.",
      problem:
        "Raw retail order data arrives messy — duplicates, nulls, inconsistent keys — and analysts need a clean, queryable model they can trust without re-cleaning every time.",
      architecture: [
        "DATA SOURCE — Python order-data generator",
        "PYTHON INGESTION — extract and load raw orders",
        "POSTGRESQL STAGING — raw landing tables",
        "DATA VALIDATION — 38 automated quality checks",
        "SQL TRANSFORMATIONS — cleanse, dedupe, conform",
        "ANALYTICS TABLES — fact_orders + dimensions",
      ],
      outputs: [
        "₹37.95 Cr total revenue across 50,000 orders",
        "₹8,916 average order value",
        "Electronics top category at ₹21.46 Cr",
        "Mumbai top city at ₹5.03 Cr",
      ],
      dqChecks: [
        "38 automated data-quality checks — all green",
        "Duplicate detection on order keys",
        "Null and range validation on amounts and dates",
        "Referential integrity between facts and dimensions",
        "Deterministic results verified across two full runs",
      ],
    },
  },
  {
    id: "realtime-fintxn",
    title: "Real-Time Financial Transactions Pipeline",
    track: "engineering",
    category: "Streaming · Fraud Detection",
    description:
      "A real-time streaming pipeline for financial transaction events with rule-based fraud detection, event-time processing, and a partitioned cloud data lake.",
    tags: ["Python", "Apache Kafka", "PySpark", "AWS S3"],
    results: [
      { value: "26,540", label: "transactions reconciled" },
      { value: "100%", label: "reconciled, zero loss" },
      { value: "₹25.13 Cr", label: "transaction volume" },
      { value: "68", label: "fraud alerts fired" },
    ],
    link: "https://github.com/tejudarak09/realtime-financial-transactions",
    caseStudy: {
      overview:
        "A real-time pipeline that streams financial transaction events through Kafka, processes them with PySpark Structured Streaming, applies rule-based fraud detection, and lands reconciled data in a partitioned S3 lake.",
      problem:
        "Transaction events arrive continuously and must be validated, screened for fraud patterns, and stored exactly once — restarts or duplicates must never corrupt the books.",
      architecture: [
        "EVENT SOURCE — synthetic transaction generator",
        "APACHE KAFKA — transaction event topics",
        "PYSPARK STRUCTURED STREAMING — event-time windows",
        "FRAUD DETECTION — HIGH_VALUE / NEW_DEVICE / VELOCITY rules",
        "PARTITIONED PARQUET — S3 data lake",
        "RECONCILIATION — exactly-once accounting",
      ],
      outputs: [
        "₹25.13 Cr total transaction volume",
        "68 fraud alerts: HIGH_VALUE 30, NEW_DEVICE 25, VELOCITY 13",
        "Clean restart recovery verified",
      ],
      dqChecks: [
        "Exactly-once reconciliation: 100% of 26,540 transactions accounted for",
        "Zero message loss across producer restarts",
        "Event-time watermarking handles late-arriving data",
      ],
    },
  },
  {
    id: "urbankart-lakehouse",
    title: "UrbanKart Serverless Data Lakehouse",
    track: "engineering",
    category: "Cloud Lakehouse · AWS",
    description:
      "A serverless data lakehouse on AWS: raw files land in S3, Lambda transforms with a data-quality quarantine, curated Parquet is cataloged by Glue and queried with Athena.",
    tags: ["AWS S3", "Lambda", "Glue", "Athena", "Streamlit"],
    results: [
      { value: "50,000", label: "Indian e-commerce orders" },
      { value: "INR", label: "native currency data" },
      { value: "DQ", label: "quarantine pattern" },
      { value: "Parquet", label: "curated storage format" },
    ],
  },
];

export const workflowSteps = [
  {
    step: "Ingest",
    text: "Batch files, APIs and event streams landed raw and untouched, so every result can be traced back to source.",
  },
  {
    step: "Transform",
    text: "SQL and Python cleaning, deduplication and dimensional modelling into analytics-ready tables.",
  },
  {
    step: "Model",
    text: "KPI definitions, regression and forecasting models — always checked against an honest baseline.",
  },
  {
    step: "Visualize",
    text: "Power BI, Tableau and Streamlit dashboards designed around the decision, not the chart count.",
  },
  {
    step: "Decide",
    text: "A clear recommendation with its evidence, assumptions and limitations stated in plain language.",
  },
];

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Analytics & BI",
    description: "Analysis, modelling and stakeholder reporting",
    skills: [
      "SQL",
      "Python",
      "Pandas & NumPy",
      "Scikit-learn",
      "OLS & Logistic Regression",
      "Time-Series Forecasting",
      "KPI Design",
      "RFM Segmentation",
      "Power BI & DAX",
      "Tableau",
      "Excel & Power Query",
      "Streamlit",
      "Matplotlib & Seaborn",
    ],
  },
  {
    title: "Engineering & Cloud",
    description: "Pipelines, orchestration and lakehouse patterns",
    skills: [
      "ETL / ELT",
      "dbt",
      "Apache Airflow",
      "Apache Kafka",
      "PySpark",
      "Data Quality & Validation",
      "Star Schema Modelling",
      "AWS S3",
      "AWS Lambda",
      "AWS Glue",
      "Amazon Athena",
      "Parquet",
    ],
  },
  {
    title: "Languages & Databases",
    description: "Core programming and data stores",
    skills: [
      "Python",
      "SQL (CTEs, Window Functions)",
      "Java",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Git & GitHub",
      "Jupyter",
    ],
  },
];

export const education = {
  degree: "Bachelor of Technology",
  field: "Computer Science and Engineering",
  school: "KL University",
  years: "2022 – 2026",
};

export const certifications = [
  { name: "Google Data Analytics Professional", issuer: "Google · Coursera" },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services" },
  { name: "Microsoft Azure Fundamentals", issuer: "Microsoft" },
  { name: "GitHub Foundations", issuer: "GitHub" },
];

export interface Service {
  title: string;
  icon: LucideIcon;
  description: string;
  deliverables: string[];
}

/* Services grounded in the built projects below — no client/employer claims. */
export const services: Service[] = [
  {
    title: "BI Dashboards & KPI Reporting",
    icon: LayoutDashboard,
    description:
      "Decision-ready dashboards in Power BI, Tableau, Excel and Streamlit, built on defined KPIs and reconciled measures.",
    deliverables: ["KPI design & DAX measures", "Executive dashboard views", "Margin, revenue & retention reporting"],
  },
  {
    title: "SQL / Python Analysis & Forecasting",
    icon: LineChart,
    description:
      "Exploratory analysis, segmentation, regression and forecasting that answer a business question with evidence.",
    deliverables: ["Marketing ROI & spend optimisation", "Sales forecasting & seasonality", "RFM, attrition & credit-risk models"],
  },
  {
    title: "ETL / ELT Pipelines & Data Quality",
    icon: Workflow,
    description:
      "Batch and streaming pipelines that land clean, tested, analytics-ready tables instead of raw dumps.",
    deliverables: ["Airflow-orchestrated batch ETL", "Kafka + PySpark streaming", "dbt models with automated data tests"],
  },
  {
    title: "Cloud Data Platforms on AWS",
    icon: Cloud,
    description:
      "Serverless lakehouse patterns on AWS — raw landing, transformation, quarantine for bad data, and SQL access on top.",
    deliverables: ["S3 + Lambda transformation", "Glue catalog & Athena queries", "Curated Parquet with DQ quarantine"],
  },
];

export const coreStack = [
  "SQL", "Python", "Power BI", "Tableau", "PostgreSQL", "dbt",
  "Apache Airflow", "Apache Kafka", "PySpark", "AWS",
];

/* Live demo showcase — DashEats, the one public running dashboard. */
export const liveDemo = {
  eyebrow: "Live Project Demo",
  title: "DashEats: food-delivery analytics, running live",
  description:
    "An analytics-engineering build that takes food-delivery orders in PostgreSQL through dbt medallion models — staging, intermediate and marts — guarded by 38 data tests, and serves the result as a Streamlit executive dashboard you can open right now.",
  url: "https://food-delivery-analytics-sknto3urot5hms9fkfbdbk.streamlit.app/",
  pipeline: ["PostgreSQL", "dbt staging", "dbt intermediate", "dbt marts", "38 data tests", "Streamlit dashboard"],
  kpis: [
    { value: "48,029", label: "orders in dashboard" },
    { value: "₹3.67 Cr", label: "total revenue" },
    { value: "₹766", label: "average order value" },
    { value: "88.3%", label: "on-time delivery" },
  ],
  explore: [
    "Revenue performance across the order base",
    "Average order value and what drives it",
    "On-time delivery rate as an operations KPI",
  ],
  note: "Code for the other projects is linked from their cards in the Projects section above.",
};

export interface TestingEvidence {
  title: string;
  detail: string;
  result: string;
}

export interface TestingCategory {
  id: string;
  label: string;
  title: string;
  summary: string;
  evidence: TestingEvidence[];
}

/*
 * Testing & validation evidence from the personal projects on this page.
 * Every count below comes from a built project — no coverage or CI claims.
 */
export const testingCategories: TestingCategory[] = [
  {
    id: "data-tests",
    label: "Data Tests & DQ",
    title: "Automated checks inside the pipelines",
    summary:
      "Tests run where the data is modelled, so bad records fail loudly instead of quietly reaching a dashboard.",
    evidence: [
      {
        title: "dbt data tests — DashEats",
        detail:
          "38 tests across the medallion model: 14 unique, 14 not_null, 4 accepted_values, 3 relationships and 3 singular tests (no negative order totals, no orphan order items, sane delivery times).",
        result: "38 / 38 green",
      },
      {
        title: "Pipeline data-quality checks — E-Commerce ETL",
        detail:
          "Automated validation over 50,000 orders: duplicate detection on order keys, null and range checks on amounts and dates, and referential integrity between facts and dimensions.",
        result: "All checks green",
      },
      {
        title: "Quarantine pattern — UrbanKart Lakehouse",
        detail:
          "Records that fail data-quality rules are quarantined during the Lambda transform instead of landing in the curated Parquet layer queried through Glue and Athena.",
        result: "Bad data isolated",
      },
    ],
  },
  {
    id: "sql-reconciliation",
    label: "SQL Reconciliation",
    title: "Every headline number reproduced a second way",
    summary:
      "Analysis results are not trusted from one tool alone — KPIs are rebuilt independently in SQL and compared.",
    evidence: [
      {
        title: "Analytics KPIs cross-checked in SQL",
        detail:
          "Marketing ROI, HR attrition and credit-risk headline KPIs were each reproduced independently in SQL against the same data used for the Python analysis.",
        result: "Matched",
      },
      {
        title: "Sales forecasting totals, month by month",
        detail:
          "Revenue and monthly totals from 1.07M transactions were rebuilt in SQL and matched the Python figures for every one of the 24 months.",
        result: "24 / 24 months matched",
      },
      {
        title: "Retail BI workbook reconciled to SQL",
        detail:
          "Excel workbook values were reconciled exactly to the SQL star-schema outputs, and the full analysis ran twice with identical, deterministic results.",
        result: "Exact match, twice",
      },
    ],
  },
  {
    id: "model-validation",
    label: "Model Validation",
    title: "Models judged against honest baselines",
    summary:
      "A model score means little alone, so each one is reported against the simple baseline it has to beat — with limitations stated.",
    evidence: [
      {
        title: "Forecast holdout — Sales Forecasting",
        detail:
          "Trend-plus-seasonality model backtested on a 6-month holdout: 3.90% MAPE against 5.85% for a seasonal-naive baseline.",
        result: "Beats baseline",
      },
      {
        title: "Attrition model — HR Analytics",
        detail:
          "Logistic regression at ROC-AUC 0.807, reported alongside the majority-class baseline and the model's limitations rather than accuracy alone.",
        result: "ROC-AUC 0.807",
      },
      {
        title: "Credit-risk model — Bank Loan Default",
        detail:
          "Logistic regression at ROC-AUC 0.803 with demographic fields excluded on fairness grounds and a cost-sensitive decision threshold.",
        result: "ROC-AUC 0.803",
      },
      {
        title: "Unreliable channel excluded — Marketing ROI",
        detail:
          "A channel showing an extreme marginal return on too little spend share was flagged as unreliable and excluded from the budget recommendations.",
        result: "Flagged & excluded",
      },
    ],
  },
  {
    id: "streaming",
    label: "Streaming & Recovery",
    title: "Exactly-once accounting under restarts",
    summary:
      "Streaming pipelines are checked the hard way: stop them, restart them, and account for every event.",
    evidence: [
      {
        title: "Transaction reconciliation — Real-Time Pipeline",
        detail:
          "All 26,540 financial transaction events through Kafka and PySpark Structured Streaming were reconciled in the partitioned S3 lake.",
        result: "100% · zero loss",
      },
      {
        title: "Restart recovery",
        detail:
          "Producer restarts were tested with event-time watermarking for late-arriving data, verifying clean recovery without duplicates corrupting totals.",
        result: "Clean recovery",
      },
    ],
  },
];

export const contact = {
  heading: "Let's talk data.",
  text: "Interested in discussing data analytics, data engineering, dashboards or collaborative projects? The fastest way to reach me is email or LinkedIn.",
};

export const footerNote = "© 2026 Tejasvi Darak · Hyderabad, India";
