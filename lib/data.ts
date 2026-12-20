import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  User,
  Rocket,
  Code2,
  GraduationCap,
  Mail,
  GitBranch,
  Cloud,
  Layers,
  Database,
} from "lucide-react";

/* ============================================================
   CENTRAL CONTENT FILE — edit text, links and numbers here.
   Nothing else in the project needs to change.
   ============================================================ */

export const profile = {
  initials: "TD",
  name: "TEJASVI DARAK",
  role: "Data Analyst",
  location: "Hyderabad, India",
  linkedin: "https://www.linkedin.com/in/tejasvidarak",
  github: "https://github.com/tejudarak09",
  email: "tejudarak002@gmail.com",
  resumePath: "/resume.pdf",
};

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "about", label: "About", icon: User },
  { id: "projects", label: "Projects", icon: Rocket },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: Mail },
];

export const hero = {
  label: "DATA ANALYTICS PORTFOLIO",
  heading: "Turning Data Into Business Decisions",
  description:
    "Computer Science graduate focused on SQL, Python, Power BI, Tableau and Excel — dashboards, business insights and customer analytics.",
};

export interface MetricCard {
  title: string;
  value: string;
  description: string;
  badge: string;
  badgeTone: "gold" | "green" | "orange";
  icon: LucideIcon;
  seed: number;
}

/* Portfolio highlights — NOT employment or business-impact claims. */
export const metricCards: MetricCard[] = [
  {
    title: "MARKETING ROI",
    value: "7.04x",
    description: "Instagram marginal return identified",
    badge: "Flagship",
    badgeTone: "gold",
    icon: GitBranch,
    seed: 7,
  },
  {
    title: "CORE TECHNOLOGIES",
    value: "SQL + Python",
    description: "Analysis, cleaning and modelling",
    badge: "Stack",
    badgeTone: "green",
    icon: Code2,
    seed: 21,
  },
  {
    title: "BI & VISUALIZATION",
    value: "Power BI + Tableau",
    description: "Dashboards stakeholders can act on",
    badge: "BI Tools",
    badgeTone: "orange",
    icon: Cloud,
    seed: 42,
  },
  {
    title: "ANALYTICS PROJECTS",
    value: "07",
    description: "Marketing, sales, customer, HR and risk",
    badge: "Built",
    badgeTone: "green",
    icon: Layers,
    seed: 99,
  },
];

export const secondaryStats = [
  { label: "TRANSACTIONS ANALYSED", value: "1.07M" },
  { label: "MARKETING CHANNELS MODELLED", value: "07" },
  { label: "ANALYTICS PROJECTS", value: "07" },
  { label: "LIVE DASHBOARDS", value: "01" },
];

export const education = {
  degree: "Bachelor of Technology",
  field: "Computer Science and Engineering",
  school: "KL University",
  years: "2022 – 2026",
};

export interface JourneyEntry {
  title: string;
  description: string;
  tags: string[];
  year: string;
}

export const journeyEntries: JourneyEntry[] = [
  {
    title: "Retail Business Intelligence & Profitability Analysis",
    description:
      "Built a star-schema retail model in SQLite with 11 proven SQL KPI queries and a 17-measure DAX library — $2.30M sales at a 12.47% margin, and proof that discounts above 20% destroy $135K of profit.",
    tags: ["SQL", "Power BI", "DAX", "Excel"],
    year: "2024",
  },
  {
    title: "Customer Retention & Marketing Campaign Analytics",
    description:
      "Segmented 2,237 customers with RFM and recency bands in Python and SQL — Champions and Loyal customers drive 88.64% of spend, and campaign response falls from 23.93% for active customers to 5.58% for dormant ones.",
    tags: ["Python", "SQL", "Power BI", "Pandas"],
    year: "2025",
  },
  {
    title: "Marketing ROI, Sales Forecasting, HR Attrition & Credit Risk",
    description:
      "Four end-to-end analytics builds: marketing spend optimization across 209 weeks and 7 channels, sales forecasting over 1.07M transactions at 3.90% MAPE, and HR attrition and credit-risk models with ROC-AUC around 0.80 — each cross-checked in SQL with limitations stated openly.",
    tags: ["SQL", "Python", "Power BI", "Statistical Analysis"],
    year: "Dec 2026",
  },
];

export interface SkillCategory {
  title: string;
  skills: string[];
}

/* Skill groupings synced to Teju's CV. */
export const skillCategories: SkillCategory[] = [
  {
    title: "CORE ANALYSIS",
    skills: [
      "SQL",
      "Python",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Statistical Analysis",
    ],
  },
  {
    title: "PYTHON LIBRARIES",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn"],
  },
  {
    title: "BI & VISUALIZATION",
    skills: [
      "Power BI",
      "Tableau",
      "Microsoft Excel",
      "Data Visualization",
      "Business Intelligence",
      "DAX",
      "Power Query",
    ],
  },
  { title: "DATABASES", skills: ["MySQL", "PostgreSQL", "SQLite"] },
  {
    title: "ANALYTICS METHODS",
    skills: [
      "RFM Segmentation",
      "Cohort Analysis",
      "Regression Analysis",
      "Forecasting",
      "A/B Testing",
      "KPI Reporting",
    ],
  },
  {
    title: "ALSO BUILT WITH",
    skills: [
      "ETL/ELT",
      "Apache Airflow",
      "Apache Kafka",
      "PySpark",
      "dbt",
      "AWS (S3)",
      "Java",
    ],
  },
];

export interface CaseStudy {
  overview: string;
  problem: string;
  architecture: string[];
  architectureNote?: string;
  dataSource: string;
  ingestion: string;
  transformation: string;
  storage: string;
  dqChecks: string[];
  techUsed: string[];
  outputs: string[];
  challenges: string[];
  future: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  results: { value: string; label: string }[];
  /** Real URL, or undefined when there is nothing public to link. */
  link?: string;
  /** Label for the link button. Defaults to "GitHub". */
  linkLabel?: string;
  /** Full case study for completed builds. */
  caseStudy?: CaseStudy;
}

export const projects: Project[] = [
  {
    id: "marketing-roi",
    title: "Marketing Campaign ROI & Spend Optimization",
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
        "POWER BI — dashboard assembled on Windows from the proven outputs",
      ],
      architectureNote: "This is the actual implemented analysis.",
      dataSource:
        "Superstore retail dataset: 9,994 order lines across products, customers and regions.",
      ingestion:
        "CSV loaded into SQLite staging tables, then modeled into a star schema with fact_sales and conformed dimensions.",
      transformation:
        "11 SQL KPI queries — category and subcategory profitability, regional margins, discount-band analysis, customer profitability — executed against the built database, identical across two full runs.",
      storage:
        "SQLite star schema; Excel workbook (6 sheets) with values reconciled exactly to the SQL outputs.",
      dqChecks: [
        "Analysis ran twice with identical outputs — fully deterministic",
        "Every SQL query executed against the built database, not hand-written estimates",
        "Excel values reconciled exactly to the SQL outputs",
        "Discount-band finding cross-validates the SQL Business Insights portfolio",
      ],
      techUsed: ["SQL", "Power BI", "DAX", "Excel"],
      outputs: [
        "$2,297,200.86 sales, $286,397.02 profit, 12.47% margin across 5,009 orders",
        "Discounts above 20% destroy $135,376.06 of profit",
        "Tables lose $17,725.48 despite $206,965.53 in sales; West is the best region",
        "Top customer by sales (Sean Miller, $25,043.05) is actually loss-making",
      ],
      challenges: [
        "Modeling the Superstore data into a clean star schema without losing order-line grain",
        "Making the discount-band profit analysis airtight enough to defend in an interview",
      ],
      future: [
        "Assemble the .pbix on Windows with PBIX_BUILD_GUIDE.md — the SQL outputs are the answer key",
        "Add a monthly profit-trend page once the dashboard is live",
      ],
    },
  },
  {
    id: "customer-retention",
    title: "Customer Retention & Marketing Campaign Analytics",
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
    title: "Food Delivery Analytics Dashboard",
    category: "Live Dashboard",
    description:
      "A live executive dashboard for food-delivery KPIs over 48,029 orders — revenue, average order value and on-time delivery — built on a dbt medallion model over PostgreSQL with 38 data tests green.",
    tags: ["SQL", "dbt", "PostgreSQL", "Streamlit"],
    results: [
      { value: "48,029", label: "orders in dashboard" },
      { value: "₹3.67 Cr", label: "total revenue" },
      { value: "₹766", label: "average order value" },
      { value: "88.3%", label: "on-time delivery" },
    ],
    link: "https://food-delivery-analytics-sknto3urot5hms9fkfbdbk.streamlit.app/",
    linkLabel: "Live Demo",
  },
];

/* Earlier technical builds — kept for depth, below the analytics work. */
export const alsoBuiltProjects: Project[] = [
  {
    id: "ecommerce-etl",
    title: "E-Commerce End-to-End Data Engineering Pipeline",
    category: "Batch ETL",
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
        "DASHBOARD — query-ready for BI tools",
      ],
      architectureNote: "This is the actual implemented architecture.",
      dataSource:
        "Python-generated retail dataset modeled on real e-commerce order patterns: 50,000 orders from Indian customers, denominated in INR.",
      ingestion:
        "Python scripts extract order, customer and product records and load them into PostgreSQL staging tables.",
      transformation:
        "SQL transformations cleanse, deduplicate and conform records into a star schema with fact and dimension tables. Loads are idempotent and incremental, orchestrated by Apache Airflow.",
      storage:
        "PostgreSQL — staging schema for raw data, plus cleansed analytics marts with fact_orders and supporting dimensions.",
      dqChecks: [
        "38 automated data-quality checks — all green",
        "Duplicate detection on order keys",
        "Null and range validation on amounts and dates",
        "Referential integrity between facts and dimensions",
        "Deterministic results verified across two full runs",
      ],
      techUsed: ["Python", "SQL", "Apache Airflow", "PostgreSQL"],
      outputs: [
        "₹37.95 Cr total revenue across 50,000 orders",
        "₹8,916 average order value",
        "Electronics top category at ₹21.46 Cr",
        "Mumbai top city at ₹5.03 Cr",
      ],
      challenges: [
        "Designing idempotent incremental loads so re-runs never double-count revenue",
        "Duplicate detection across messy source keys without losing valid rows",
      ],
      future: [
        "Add Airflow SLA alerts and retry policies",
        "Partition large fact tables by month for faster scans",
      ],
    },
  },
  {
    id: "realtime-fintxn",
    title: "Real-Time Financial Transactions Pipeline",
    category: "Streaming",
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
      architectureNote: "This is the actual implemented architecture.",
      dataSource:
        "Python-generated financial transaction events: 26,540 transactions with amounts, devices, merchants and timestamps, denominated in INR.",
      ingestion:
        "A Python producer publishes transaction events to Kafka topics; the stream is consumed with checkpointing enabled.",
      transformation:
        "PySpark Structured Streaming applies event-time windowing and three rule-based fraud checks — HIGH_VALUE, NEW_DEVICE and VELOCITY — flagging suspicious events in-stream.",
      storage:
        "Partitioned Parquet files in an AWS S3 data lake (with a local-filesystem fallback), organized for time-range scans.",
      dqChecks: [
        "Exactly-once reconciliation: 100% of 26,540 transactions accounted for",
        "Zero message loss across producer restarts",
        "Event-time watermarking handles late-arriving data",
        "Fraud rules fired 68 times: HIGH_VALUE 30, NEW_DEVICE 25, VELOCITY 13",
      ],
      techUsed: ["Python", "Apache Kafka", "PySpark", "AWS S3"],
      outputs: [
        "₹25.13 Cr total transaction volume",
        "68 fraud alerts: HIGH_VALUE 30, NEW_DEVICE 25, VELOCITY 13",
        "Clean restart recovery verified",
      ],
      challenges: [
        "Guaranteeing exactly-once reconciliation across restarts",
        "Tuning event-time windows so late data is handled without stalling the stream",
      ],
      future: [
        "Add a streaming dashboard for live fraud-alert monitoring",
        "Move rule thresholds to a config store for tuning without redeploys",
      ],
    },
  },
];

export interface MoreProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  results: { value: string; label: string }[];
  /** Real URL, or undefined when there is nothing public to link. */
  link?: string;
  /** Label for the link button. Defaults to "GitHub". */
  linkLabel?: string;
}

export const moreProjects: MoreProject[] = [
  {
    id: "urbankart-lakehouse",
    title: "UrbanKart Serverless Data Lakehouse",
    description:
      "A serverless data lakehouse on AWS: raw files land in S3, Lambda transforms with a data-quality quarantine, curated Parquet is cataloged by Glue and queried with Athena.",
    tags: ["AWS S3", "Lambda", "Glue", "Athena", "Streamlit"],
    results: [
      { value: "50,000", label: "Indian e-commerce orders" },
      { value: "INR", label: "native currency data" },
      { value: "DQ", label: "quarantine pattern" },
    ],
    linkLabel: "Code on request",
  },
];

export const about =
  "I am a Computer Science and Engineering graduate with a Data Science background. I analyse business and customer data with SQL and Python, and present the findings in Power BI, Tableau and Excel dashboards that stakeholders can act on. My project work covers marketing campaign ROI and spend optimization, sales forecasting and seasonality, retail profitability, customer retention and RFM segmentation, churn analysis and A/B testing, and HR attrition and credit-risk modelling — each built end to end, from raw data to a decision-ready view, with assumptions and limitations stated clearly.";

export const certifications = [
  "Google Data Analytics Professional",
  "AWS Certified Cloud Practitioner",
  "Microsoft Azure Fundamentals",
  "GitHub Foundations",
];

export const contact = {
  heading: "Let's Build Something With Data.",
  text: "Interested in discussing data analytics, dashboards, or collaborative projects? Feel free to get in touch.",
};

/* Interactive analytics-workflow demo — simulated messages, no real execution. */
export const demoStages = ["QUESTION", "CLEAN", "ANALYZE", "VISUALIZE", "RECOMMEND"];

export const demoLogs: Record<string, string[]> = {
  QUESTION: [
    "[question] framing the business question…",
    "[question] KPI defined: revenue, margin, retention",
    "[question] success metric agreed with stakeholders",
  ],
  CLEAN: [
    "[clean] extracting data with SQL…",
    "[clean] 0 duplicates, 0 null keys after cleaning",
    "[clean] data validated and ready to analyse",
  ],
  ANALYZE: [
    "[analyze] running exploratory analysis in Python…",
    "[analyze] segmenting customers by RFM…",
    "[analyze] key drivers identified",
  ],
  VISUALIZE: [
    "[visualize] building Power BI dashboard…",
    "[visualize] KPIs, trends and segments charted",
    "[visualize] dashboard ready to share",
  ],
  RECOMMEND: [
    "[recommend] summarising findings…",
    "[recommend] top action: re-engage dormant customers early",
    "[recommend] decision-ready summary delivered",
  ],
};

export const demoErrorLogs = [
  "[analyze] running exploratory analysis in Python…",
  "[analyze] WARNING: discount column has inconsistent values",
  "[analyze] affected rows quarantined — 212 held for review",
  "[demo] analysis paused. Fix the data issue, then press Reset and run again.",
];

export const footerNote = "Built by Tejasvi Darak · Hyderabad, India";

export const cardIcon = Database;
