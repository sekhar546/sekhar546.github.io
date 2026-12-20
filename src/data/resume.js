export const resume = {
  name: "Raja Sekhar Reddy Gajjala",
  title: "Data Architect & Lead Data Engineer",
  tagline: "Regulated Data Platforms · AWS Lakehouse & Snowflake",
  email: "shekhar.rj@gmail.com",
  phone: "+1 (437) 322 - 9719",
  location: "Toronto, ON",
  linkedin: "https://www.linkedin.com/in/sekhar546/",
  github: "https://github.com/sekhar546",
  resumeUrl: "https://flowcv.com/resume/g788k45ums",

  stats: [
    { label: "Years Experience", value: 14, suffix: "+" },
    { label: "AWS Cost Savings", value: "$50K", suffix: "/mo" },
    { label: "Lakehouse Scale", value: "50M", suffix: "+/day" },
    { label: "Spark Failure Rate", value: "0.05", suffix: "%" },
  ],

  summary: [
    "Data Architect and Lead Data Engineer with 14+ years building regulated data platforms for banking and healthcare on AWS and Snowflake — lakehouse and medallion design, CDC ingestion, dimensional modeling, and governance for PHI/PII and financial data.",
    "Own architecture end to end: target-state design, source-to-target contracts, and ADR-driven trade-offs (Glue vs. EMR, Iceberg vs. Parquet), through to production Glue/PySpark, dbt, and Airflow pipelines.",
    "Track record of cost and reliability results: $50K/month in AWS savings, healthcare data latency cut from 24 hours to near real-time, and Spark job failures reduced to 0.05%.",
    "Apply AI to the engineering lifecycle: built a spec-driven GitHub Copilot agent framework at a Big Five Canadian bank that cut new-pipeline build time from 4 days to 2 hours; hands-on with RAG and local LLMs (LangChain, Ollama).",
  ],

  domains: [
    "Banking (Big Five)",
    "Healthcare (HIPAA)",
    "Lakehouse & Medallion",
    "PHI/PII Governance",
  ],

  heroBadges: [
    { label: "AWS Lakehouse", r: "0,245,255" },
    { label: "Snowflake", r: "255,77,170" },
    { label: "Apache Iceberg", r: "170,255,0" },
    { label: "PySpark & Glue", r: "170,102,255" },
    { label: "dbt Core", r: "255,255,255" },
    { label: "AI Agents & RAG", r: "0,245,255" },
  ],

  experience: [
    {
      title: "Senior Lead Software Engineer",
      company: "Virtusa",
      url: "https://www.virtusa.com",
      client: "Client: a Big Five Canadian bank",
      location: "Toronto, ON",
      period: "Aug 2025 — Present",
      tags: [
        "AWS",
        "Apache Iceberg",
        "AWS Glue",
        "PySpark",
        "Redshift",
        "Step Functions",
        "MWAA",
        "GitHub Copilot",
        "CI/CD",
      ],
      tracks: [
        {
          role: "Data Engineer & Architect — Enterprise AWS Lakehouse Platform",
          achievements: [
            "Leading data architecture for a new enterprise data platform — own the end-to-end target-state architecture, data flow plan, and data model for consolidating multiple internal Redshift platforms, Netezza, SQL Server, and external Parquet feeds into an AWS-hosted medallion (Bronze/Silver/Gold) lakehouse sized for 50M+ rows/day; authored 4+ ADRs aligning key trade-offs (Glue vs. EMR, Step Functions vs. MWAA, Iceberg vs. plain Parquet) with platform, security, and governance stakeholders.",
            "Conducting source-system discovery across these platforms — profiling schemas, volumes, data quality issues, and embedded business logic to produce source-to-target mappings and ingestion contracts that de-risk downstream build.",
            "Designing the layered data model — an immutable Bronze layer for auditability and replay, a conformed and deduplicated Silver layer, and consumption-ready Gold dimensional marts — with partitioning, schema evolution, and incremental/CDC load strategies on S3, the AWS Glue Data Catalog, and Apache Iceberg.",
            "Building PySpark-based AWS Glue ETL jobs for ingestion and cross-layer transformation — parameterized, reusable job templates with job bookmarks for incremental processing, embedded data quality validation, and audit logging aligned with banking regulatory controls.",
            "Automating pipeline orchestration with AWS Step Functions, EventBridge, Lambda, and S3 event triggers — dependency management, retry and failure handling, and CloudWatch/SNS alerting for observable, hands-off pipeline operations.",
          ],
        },
        {
          role: "Lead Data Engineer — Risk Reporting Data Pipelines",
          achievements: [
            "Engineered end-to-end risk reporting pipelines for a cash management product — delivered three production pipelines (Initial Load, Daily, Monthly) processing 10M+ records and scaling to 20M+, powering downstream risk reporting for Deposits and Loans.",
            "Architected ~35 complex Redshift stored procedures encapsulating financial calculation logic for deposit balances, loan and overdraft exposures, and EOD/MTD aggregations — tuned with distribution keys, sort keys, and materialized views, with built-in error handling and audit logging.",
            "Designed a spec-driven agentic development framework on GitHub Copilot — a multi-layer system of sub-agents, skills, hooks, and guardrails that enforces development standards and generates pipeline scaffolding — cut new-pipeline build time from 4 days to 2 hours; adopted by 6 engineers and growing.",
            "Orchestrated pipeline execution on Apache Airflow (MWAA) — dependency sequencing across pipeline tiers, with SLA monitoring and automated alerting to enforce on-time regulatory delivery.",
            "Built GitHub Actions CI/CD for AWS data pipelines across dev, QA, and production — code validation, builds, environment-specific configuration, and deployment validation.",
          ],
        },
      ],
    },
    {
      title: "Technology Lead",
      company: "ValueMomentum Inc.",
      url: "https://www.valuemomentum.com/",
      location: "Hyderabad, India",
      period: "Nov 2020 — Jun 2024",
      tags: [
        "AWS",
        "Snowflake",
        "EMR",
        "Redshift",
        "dbt Core",
        "Snowpark",
        "PySpark",
        "Step Functions",
      ],
      achievements: [
        "Designed an event-driven AWS data platform that eliminated manual pipeline interventions and improved operational efficiency by 40% — Lambda and Step Functions orchestrated PySpark on Amazon EMR into Redshift as the core warehouse, with curated data published to Snowflake for analytics.",
        "Built a zone-based S3 data lake (raw, curated, consumption) of Hive-partitioned Parquet tables in the Glue Data Catalog, queried through Athena and Spark SQL on EMR.",
        "Cut healthcare provider data latency from 24 hours to near real-time with a Snowpipe auto-ingest framework driven by storage event notifications, landing multi-format feeds (SQL Server CDC payloads, Parquet, fixed-width) into VARIANT staging tables.",
        "Replaced scheduled batch processing with an event-driven CDC pipeline on Snowflake Streams and serverless Tasks gated by SYSTEM$STREAM_HAS_DATA, running idempotent incremental MERGEs only when new data arrived and eliminating idle warehouse spend.",
        "Designed least-privilege governance across AWS and Snowflake — IAM role and S3 bucket policies and Redshift permission schemas for multi-team access; a Snowflake functional/access role hierarchy with row access policies and dynamic data masking enforcing PHI/PII boundaries for HIPAA audit readiness.",
        "Reduced AWS spend by $50K/month through EMR Spot and Graviton adoption and managed cluster scaling; tuned Redshift WLM, sort keys, and distribution styles, cutting query latency 30% without throughput loss.",
        "Made Snowflake spend predictable and attributable — isolated warehouses per workload (ingestion, multi-cluster BI, data science), dbt query tags for model-level cost attribution, Resource Monitors for limits, and unique-key incremental dbt models replacing full refreshes on multi-million-row Claims and Members data.",
        "Built audit-ready dbt quality gates — tests for uniqueness, referential integrity, and clinical rules, plus Snapshots for SCD Type 2 member eligibility — validated on every pull request against Snowflake zero-copy clones of production.",
        "Ran complex transformations natively in Snowpark for Python, including fixed-width parsing and clinical risk scoring, removing external compute clusters and keeping PHI within Snowflake's governed boundary.",
        "Reduced EMR Spark job failures to 0.05% by resolving systemic driver memory misconfiguration across production clusters.",
        "Trained and mentored engineers in Spark tuning, AWS, Databricks, and Snowflake, and introduced code review practices.",
      ],
    },
    {
      title: "Senior Software Engineer",
      company: "Diligent Global Tech",
      url: "https://diligentglobal.com/",
      location: "Hyderabad, India",
      period: "Feb 2020 — Nov 2020",
      tags: ["Talend", "Snowflake", "SSIS Migration", "ETL", "SQL"],
      achievements: [
        "Led migration of legacy SSIS ETL pipelines to Talend Enterprise for manufacturing and retail clients, including flat-file ingestion into Snowflake — cut pipeline execution time by 30%.",
        "Established ETL development standards — reusable components, error-handling conventions, and logging frameworks that reduced new development effort by 20%.",
      ],
    },
    {
      title: "Associate Software Engineer — Senior Software Engineer",
      company: "United Healthgroup / Optum Global Solutions",
      url: "https://www.optum.in/",
      location: "Hyderabad, India · Onshore: Pittsburgh, USA (2.5 yrs)",
      period: "Mar 2011 — Jan 2020",
      tags: ["Healthcare", "Medicaid / Medicare", "Talend", "SQL", "Data Marts", "ETL"],
      achievements: [
        "Deployed onshore to Pittsburgh, USA for 2.5 years — worked directly with US healthcare clients delivering clinical data reporting and pipelines for Medicaid and Medicare programs across 25 states.",
        "Owned business-critical reporting infrastructure for federal healthcare programs — 100% on-time delivery across high-stakes reporting cycles, avoiding penalties of $100K per report.",
        "Designed and built data pipelines consolidating healthcare data marts (claims, members, providers) to support new healthcare products, and introduced Talend ETL to replace manual reporting with automated aggregation.",
        "Built and mentored a reporting engineering team, establishing knowledge-sharing practices across multiple healthcare domains.",
      ],
    },
  ],

  projects: [
    {
      title: "Enterprise AWS Lakehouse Platform",
      category: "cloud",
      summary:
        "End-to-end medallion (Bronze/Silver/Gold) lakehouse architecture on AWS consolidating internal Redshift platforms, Netezza, SQL Server, and external Parquet feeds for a Big Five Canadian bank.",
      highlights: [
        "Sized for 50M+ rows/day on S3, AWS Glue Data Catalog, and Apache Iceberg.",
        "Authored 4+ ADRs aligning trade-offs (Glue vs. EMR, Step Functions vs. MWAA, Iceberg vs. Parquet).",
        "Reusable PySpark Glue ETL templates with job bookmarks, quality checks, and Step Functions/EventBridge orchestration.",
      ],
      tags: ["AWS", "Apache Iceberg", "AWS Glue", "PySpark", "Step Functions", "Medallion"],
    },
    {
      title: "Risk Reporting Pipelines & Agentic Dev Framework",
      category: "data",
      summary:
        "Production cash management risk reporting pipelines for Deposits and Loans paired with a spec-driven GitHub Copilot agent framework accelerating engineering delivery.",
      highlights: [
        "Initial Load, Daily, and Monthly pipelines processing 10M+ records scaling to 20M+.",
        "~35 tuned Redshift stored procedures orchestrated via MWAA with SLA monitoring and GitHub Actions CI/CD.",
        "Agentic dev framework (sub-agents, skills, hooks, guardrails) cut build time from 4 days to 2 hours across 6+ engineers.",
      ],
      tags: ["Redshift", "MWAA", "Airflow", "GitHub Actions", "GitHub Copilot"],
    },
    {
      title: "Healthcare Cloud Data Platform Modernization",
      category: "cloud",
      summary:
        "Event-driven AWS and Snowflake modernization cutting ingestion latency from 24 hours to near real-time while enforcing HIPAA-ready PHI/PII governance.",
      highlights: [
        "Snowpipe auto-ingest + Streams & serverless Tasks gated by SYSTEM$STREAM_HAS_DATA.",
        "$50K/mo AWS savings (EMR Spot/Graviton), 30% lower Redshift latency, and 0.05% Spark failure rate.",
        "Audit-ready dbt Core quality gates & SCD Type 2 snapshots validated on Snowflake zero-copy clones.",
      ],
      tags: ["Snowflake", "dbt Core", "AWS EMR", "Snowpark", "HIPAA"],
    },
    {
      title: "SEC EDGAR Financial-Document RAG",
      category: "ai",
      summary:
        "Retrieval-augmented generation pipeline over SEC EDGAR filings preserving filing structure so retrieved passages retain full document context.",
      highlights: [
        "PySpark ingestion into Delta Lake with section-aware 10-K chunking (Risk Factors, MD&A, Financial Statements).",
        "Vector embeddings stored in PostgreSQL with pgvector for structured semantic retrieval.",
        "Served through a FastAPI query layer for downstream document QA workflows.",
      ],
      tags: ["PySpark", "Delta Lake", "pgvector", "PostgreSQL", "FastAPI", "RAG"],
    },
  ],

  skills: {
    "Architecture & Cloud Platforms": [
      { name: "AWS (Glue, EMR, Lambda, Step Functions, Redshift, S3, MWAA)", level: 5 },
      { name: "Snowflake (Snowpipe, Streams, Tasks, Snowpark, RBAC)", level: 5 },
      { name: "Lakehouse & Medallion (Apache Iceberg, Delta Lake)", level: 5 },
      { name: "Azure (ADF, ADLS Gen2, Databricks, Synapse)", level: 4 },
      { name: "Governance & Quality (Unity Catalog, Glue Catalog, IAM, SLAs)", level: 5 },
      { name: "Dimensional Modeling, SCD Type 2 & CDC Patterns", level: 5 },
    ],
    "Data Engineering, Delivery & AI": [
      { name: "PySpark / Python / SQL / Spark SQL", level: 5 },
      { name: "dbt Core (Incremental, Snapshots, Testing, CI/CD)", level: 5 },
      { name: "Airflow (MWAA) / Step Functions / EventBridge", level: 5 },
      { name: "ADRs, Trade-off Analysis & Source-to-Target Mapping", level: 5 },
      { name: "PostgreSQL / Oracle / MS SQL / DuckDB", level: 4 },
      { name: "GitHub Copilot Agents, LangChain, Ollama & RAG", level: 4 },
    ],
  },

  skillCategories: [
    {
      category: "Data Architecture & Modeling",
      items: [
        "Lakehouse Architecture",
        "Medallion (Bronze/Silver/Gold) Design",
        "Dimensional Modeling",
        "SCD Type 2",
        "CDC Patterns",
        "Apache Iceberg",
        "Delta Lake",
      ],
    },
    {
      category: "Data Warehousing & Platforms",
      items: [
        "Snowflake (Snowpipes, Streams, Tasks, Time Travel, Zero Copy Cloning, Snowpark, Data Sharing, Dynamic Data Masking, Row-Level Security, Resource Monitors, RBAC, Query History)",
        "Databricks (Delta Lake, Unity Catalog, PySpark)",
        "dbt Core (Incremental Materialization, Snapshots, SCD Type 2, Data Quality Testing, Query Tagging, CI/CD Integration)",
      ],
    },
    {
      category: "Governance & Quality",
      items: [
        "Unity Catalog",
        "AWS Glue Data Catalog",
        "IAM-based Access Control",
        "Data Lineage",
        "Pipeline SLAs",
      ],
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "Oracle", "MS SQL", "DuckDB"],
    },
    {
      category: "Cloud Platforms",
      items: [
        "AWS (EMR, Glue, Lambda, Step Functions, Redshift, Athena, S3, SNS, IAM, MWAA)",
        "Azure (ADF, ADLS Gen2, Databricks, Synapse Analytics, Functions)",
      ],
    },
    {
      category: "Data Engineering & Processing",
      items: [
        "PySpark",
        "Python",
        "SQL",
        "Spark SQL",
        "Airflow (MWAA)",
        "dbt",
        "AWS Glue",
        "Hadoop/Hive",
        "DuckDB",
      ],
    },
    {
      category: "AI-Assisted Engineering",
      items: [
        "GitHub Copilot Agents (sub-agents, skills, hooks, guardrails)",
        "LangChain",
        "HuggingFace Transformers",
        "Ollama",
        "RAG Pipelines",
      ],
    },
    {
      category: "Architecture & Delivery",
      items: [
        "Architectural Decision Records (ADRs)",
        "Trade-off Analysis",
        "Source-to-Target Mapping",
        "Stakeholder Communication",
        "GitHub Actions CI/CD",
        "Git",
        "Agile",
      ],
    },
  ],

  radar: {
    labels: [
      "Architecture",
      "Cloud & Lakehouse",
      "Warehousing & dbt",
      "Pipelines & Spark",
      "Governance & SLAs",
      "AI & RAG",
    ],
    values: [5, 5, 5, 5, 5, 4],
  },

  typingTitles: [
    "Data Architect",
    "Lead Data Engineer",
    "AWS & Snowflake Lakehouse Architect",
    "AI-Assisted Data Engineering",
  ],

  education: [
    {
      degree: "Bachelor of Technology",
      field: "Computer Science & Engineering",
      institution: "Jawaharlal Nehru Technological University",
      location: "Anantapur, India",
      period: "Jun 2006 — May 2010",
    },
  ],

  languages: ["English", "French (Beginner)", "Telugu", "Hindi"],
};
