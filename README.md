# 🧾 AI Receipt

### Observability, Cost Intelligence & Sustainability for AI Workloads

**Understand what your AI applications cost, how much energy they consume, and where they can become more efficient.**

AI Receipt is a developer-focused observability and optimisation platform designed to provide visibility into the financial and environmental footprint of AI workloads.

It collects AI execution telemetry through OpenTelemetry, processes usage information, estimates API costs and environmental impact, and generates detailed AI usage receipts.

The platform is designed around gateway-free observability, platform-supported integrations and permission-based optimisation.

---

## 🎬 Project Demo



## 💡 The Problem

AI adoption is growing rapidly, but developers and organisations often lack visibility into the actual cost and environmental impact of their AI workloads.

When applications interact with multiple AI models and providers, understanding overall usage becomes difficult.

Some important questions remain unanswered:

- How many AI requests is an application making?
- Which models are consuming the most tokens?
- How much are these requests costing?
- What is the estimated energy consumption?
- What is the associated carbon footprint?
- Are there opportunities to reduce unnecessary AI usage?

Existing observability solutions primarily focus on application performance and infrastructure monitoring.

AI Receipt aims to bring financial and environmental intelligence into the same observability workflow.

## 🎯 Our Solution

AI Receipt introduces the concept of an **AI Usage Receipt**.

Similar to a financial receipt that explains what you purchased and how much you paid, an AI Receipt provides a breakdown of AI application usage.

It aims to help developers and organisations understand:

- AI request consumption
- Input and output token usage
- Model and provider utilisation
- Estimated API expenditure
- Estimated energy consumption
- Estimated carbon emissions
- Potential optimisation opportunities

The goal is not simply to monitor AI applications, but to make AI usage measurable, understandable and more efficient.

---

## ✨ Core Features

### 1. AI Usage Observability

Collect execution telemetry from AI-powered applications through OpenTelemetry and supported platform integrations.

Track available information such as:

- AI provider and model
- Input and output tokens
- Request timestamps
- Execution latency
- Errors and failures
- Trace IDs
- Tool-call metadata

### 2. Intelligent Cost Tracking

Translate AI usage into understandable financial information.

The receipt engine is designed to calculate:

- Cost per request
- Cost per model
- Total application expenditure
- Usage trends
- Budget forecasts

Cost calculations depend on provider pricing information and available usage metadata.

### 3. Environmental Impact Estimation

AI Receipt aims to make the environmental footprint of AI workloads more visible.

The estimation engine is designed to calculate:

- Estimated energy consumption
- Estimated carbon emissions (CO₂e)
- Model-level environmental impact
- Aggregated environmental footprint

Environmental calculations are estimates based on available model and infrastructure information, not direct measurements of provider data-centre emissions.

### 4. AI Optimisation Engine

The optimisation engine is designed to identify opportunities to reduce unnecessary AI expenditure and resource consumption.

Potential optimisation techniques include:

- Response caching
- Similarity detection
- Model recommendations
- Prompt compression
- Agent-loop detection

Optimisation actions depend on supported platform integrations and user permissions.

### 5. Developer and Organisation Dashboards

The planned dashboard provides two levels of visibility:

**Developer Dashboard**

- Individual AI application usage
- Model-level expenditure
- Request-level observability
- Environmental impact
- Optimisation recommendations

**Organisation Dashboard**

- Aggregated AI expenditure
- Application-level usage
- Model utilisation
- Budget forecasting
- Organisational environmental impact

---

## 🏗️ System Architecture

AI Receipt follows a gateway-free observability architecture.

AI inference requests travel directly to their respective providers. Observability data is collected independently through OpenTelemetry and supported platform integrations.

Optimisation is performed only through permitted integration points and with appropriate user approval.

### Architecture Overview

```mermaid
flowchart TB
    A[Developers and Organisations]
    B[AI Platforms / Applications]

    A --> B

    B --> C[Platform Integration Layer]

    C --> D[Pre / Post Hooks]
    C --> E[Extensions]
    C --> F[Platform APIs]

    D --> G[OpenTelemetry]
    E --> G
    F --> G

    G --> H[Local OTel Collector]

    H --> I[Common AI Receipt Backend]

    I --> J[Receipt Engine]
    I --> K[Optimisation Engine]

    J --> L[Token Tracking]
    J --> M[Cost Calculation]
    J --> N[Carbon Estimation]

    K --> O[Response Caching]
    K --> P[Model Recommendations]
    K --> Q[Prompt Optimisation]

    I --> R[(PostgreSQL + pgvector)]
    I --> S[(Redis)]

    R --> T[React + Vite Dashboard]
    S --> T

    T --> U[Developer Dashboard]
    T --> V[Organisation Dashboard]
```

### Architectural Principles

**Gateway-free observability**

The system is designed to observe AI execution without forcing every inference request through a central proxy.

**Separation of concerns**

Telemetry collection, receipt generation, optimisation and dashboard presentation are handled by separate components.

**Permission-based optimisation**

The platform does not assume unrestricted control over external AI applications. Optimisation depends on supported APIs, extensions or hooks and user approval.

**Centralised data processing**

The backend normalises and processes telemetry before presenting information through the dashboard.

---

## 🔄 How It Works

The proposed system follows this workflow:

**Step 1 — AI Execution**

A developer's application interacts directly with an AI provider.

**Step 2 — Telemetry Collection**

OpenTelemetry instrumentation captures available execution information, including token usage, model information, latency and errors.

**Step 3 — Telemetry Processing**

The local OpenTelemetry Collector forwards telemetry to the AI Receipt backend.

**Step 4 — Data Normalisation**

The FastAPI backend normalises incoming information and handles deduplication.

**Step 5 — Receipt Generation**

The Receipt Engine processes:

- Token consumption
- Provider pricing
- Estimated financial cost
- Estimated energy consumption
- Estimated carbon emissions

**Step 6 — Optimisation Analysis**

The Optimisation Engine analyses usage patterns and identifies potential improvements.

**Step 7 — Dashboard Visualisation**

Processed information is presented through developer and organisation dashboards.

---

## 🌱 Environmental Impact Estimation

AI Receipt treats environmental impact as an important dimension of AI observability.

AI inference requires computational resources, which consume electricity and contribute to environmental impacts.

The project aims to estimate the environmental footprint of AI requests using available information about:

- Model characteristics
- Token consumption
- Energy estimation factors
- Infrastructure assumptions
- Electricity carbon intensity

The general relationship is:

```text
Estimated Carbon Emissions (gCO₂e)

= Estimated Energy Consumption (kWh)
  × Carbon Intensity (gCO₂e/kWh)
```

Where available, the estimation engine can incorporate additional infrastructure and lifecycle assumptions.

### Important Distinction

AI Receipt reports estimated environmental impact, not directly measured energy consumption or actual emissions from an AI provider's data centre.

Estimation accuracy depends on the availability and quality of underlying model and infrastructure information.

---

## 🛠️ Technology Stack

| Component            | Technology              |
| -------------------- | ----------------------- |
| Frontend             | React                   |
| Build Tool           | Vite                    |
| Backend              | Python                  |
| API Framework        | FastAPI                 |
| Observability        | OpenTelemetry           |
| Telemetry Collection | OpenTelemetry Collector |
| Primary Database     | PostgreSQL              |
| Vector Storage       | pgvector                |
| Caching              | Redis                   |
| Containerisation     | Docker                  |
| Infrastructure       | Docker Compose          |

### Why These Technologies?

- **OpenTelemetry:** Vendor-neutral collection and standardisation of telemetry.
- **FastAPI:** API development and backend processing.
- **PostgreSQL:** Persistent storage of usage and receipt information.
- **pgvector:** Support for similarity-based optimisation workflows.
- **Redis:** Caching and temporary state management.
- **React and Vite:** Interactive developer-facing dashboards.
- **Docker Compose:** Coordinated local development infrastructure.

---

## 📂 Project Structure

The repository is being developed towards the following structure:

```text
ai_receipt/
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── services/
│   │   ├── engines/
│   │   └── models/
│   │
│   └── requirements.txt
│
├── config/
│   └── config.yaml
│
├── docs/
│   └── assets/
│       └── ai-receipt-demo.gif
│
├── config.yaml
├── docker-compose.yml
└── README.md
```

*This represents the intended project structure; components will be added as development progresses.*

---

## 🚀 Development Roadmap

| Phase | Development Area                      | Status      |
| ----- | ------------------------------------- | ----------- |
| 1     | Architecture and system design        | Completed   |
| 2     | OpenTelemetry Collector configuration | In progress |
| 3     | Telemetry ingestion backend           | Planned     |
| 4     | Data normalisation and deduplication  | Planned     |
| 5     | Receipt generation engine             | Planned     |
| 6     | Cost estimation engine                | Planned     |
| 7     | Environmental impact estimation       | Planned     |
| 8     | Optimisation engine                   | Planned     |
| 9     | Developer dashboard                   | Planned     |
| 10    | Organisation dashboard                | Planned     |
| 11    | Integration testing and deployment    | Planned     |

---

## 🔬 Engineering Challenges

Some of the important engineering challenges this project addresses include:

- Capturing telemetry across different AI providers.
- Handling inconsistent telemetry formats.
- Avoiding duplicate usage records.
- Maintaining accurate token and cost accounting.
- Estimating environmental impact with incomplete infrastructure data.
- Supporting different AI integration mechanisms.
- Identifying optimisation opportunities without interfering with normal application execution.
- Designing a scalable architecture for individual developers and organisations.

---

## ⚠️ Current Limitations

AI Receipt is under active development.

Environmental impact calculations are estimates and depend on the availability of model and infrastructure data.

Not all AI providers expose identical telemetry information. Some metrics, such as actual infrastructure energy consumption, may not be directly accessible.

Platform-specific optimisation requires supported integration mechanisms and appropriate permissions.

---

## 🎯 Project Vision

The long-term vision is to make AI usage as transparent as traditional cloud infrastructure expenditure.

Developers should be able to understand not only what their AI applications do, but also what those applications cost and what environmental impact they create.

**AI Receipt aims to make every AI workload accountable.**

---

## 👩‍💻 Contributors

Developed as an engineering project exploring AI observability, sustainable computing, backend systems and intelligent optimisation.

---

\<p align="center">
&#x20; \<b>AI Receipt — Making AI Usage Visible, Measurable and Optimisable.\</b>
\</p>
