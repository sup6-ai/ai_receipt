# ⚡ AI Receipt

### What did that AI task really cost?

**See your AI usage. Understand its cost. Reduce unnecessary consumption.**

AI Receipt is a gateway-free AI observability and permission-based optimisation platform designed to help developers and organisations understand the financial and environmental impact of their AI usage.

It brings available AI usage telemetry into a common platform, generates task-level receipts, estimates cost and carbon impact, and identifies opportunities to optimise AI workflows—with user approval.

\<p align="center">   \<!-- Replace with your actual project demo GIF -->   \<img src="docs/assets/ai-receipt-demo.gif" alt="AI Receipt product demonstration" width="900"/> \</p>

\<p align="center">   \<b>Prompt → Usage Telemetry → Cost & Carbon → Optimisation → AI Receipt\</b> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Project-AI%20Receipt-6366F1?style=for-the-badge](https://img.shields.io/badge/Project-AI%20Receipt-6366F1?style=for-the-badge)"/>   \<img src="[https://img.shields.io/badge/Architecture-Gateway--Free-0EA5E9?style=for-the-badge](https://img.shields.io/badge/Architecture-Gateway--Free-0EA5E9?style=for-the-badge)"/>   \<img src="[https://img.shields.io/badge/Telemetry-OpenTelemetry-7C3AED?style=for-the-badge](https://img.shields.io/badge/Telemetry-OpenTelemetry-7C3AED?style=for-the-badge)"/>   \<img src="[https://img.shields.io/badge/Status-In%20Development-orange?style=for-the-badge](https://img.shields.io/badge/Status-In%20Development-orange?style=for-the-badge)"/> \</p>

---

## 🎬 See AI Receipt in Action

**One AI task. One transparent receipt.**

\<!-- Replace this link with your actual demo video -->

\<p align="center">
&#x20; \<a href="YOUR_DEMO_VIDEO_LINK">
&#x20;   \<img src="docs/assets/demo-thumbnail.png" alt="Watch AI Receipt demonstration" width="800"/>
&#x20; \</a>
\</p>

The planned demonstration follows a real supported AI workflow:

1. A developer submits a task through the supported VS Code integration.
2. Available AI usage telemetry is collected.
3. AI Receipt processes the usage information.
4. The receipt engine calculates estimated consumption cost and environmental impact.
5. The optimisation engine identifies potential improvements.
6. The user reviews and approves supported optimisation actions.

> Demo media will be replaced with recordings of the working implementation. Illustrative data will never be presented as real usage.

---

## 🌍 The Problem

AI-powered development is becoming part of everyday engineering. But understanding its actual resource consumption is difficult.

Developers and organisations often struggle to answer:

- How much does an individual AI task cost?
- Which projects consume the most AI resources?
- How much input and output token usage is involved?
- Are repeated prompts and context submissions wasting resources?
- What is the estimated environmental impact?
- Could the same task be completed more efficiently?
- Can Finance, Engineering and Sustainability understand the same usage data?

Most usage dashboards focus on aggregate numbers.

**AI Receipt aims to connect AI activity with the work that created it.**

---

## 💡 Our Solution

AI Receipt provides a common observability and optimisation layer across supported AI applications.

| Capability             | What it does                                                     |
| ---------------------- | ---------------------------------------------------------------- |
| AI Usage Monitoring    | Collects available usage and execution telemetry                 |
| Task-level Receipts    | Associates available activity with tasks and projects            |
| Cost Estimation        | Calculates estimated consumption costs                           |
| Carbon Estimation      | Estimates environmental impact using configured factors          |
| Optimisation Engine    | Identifies caching, repetition and model-selection opportunities |
| Budget Intelligence    | Tracks usage and estimates budget trends                         |
| Organisation Analytics | Aggregates available usage across teams and projects             |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A["Developers and Organisations"]
    B["AI Applications"]
    C["Platform Integration Layer"]
    D["Pre/Post Hooks"]
    E["Extensions"]
    F["Platform APIs"]
    G["Optimisation Interface"]
    H["OpenTelemetry Collector"]
    I["Common AI Receipt Backend"]
    J["Optimisation Engine"]
    K["Receipt Engine"]
    L["Redis"]
    M["PostgreSQL + pgvector"]
    N["React + Vite Dashboard"]

    A --> B
    B --> C
    C --> D
    C --> E
    C --> F
    D --> G
    E --> G
    F --> H
    G --> H
    H --> I
    I --> J
    I --> K
    J --> L
    K --> M
    L --> N
    M --> N
```

**Architectural principle:** AI inference requests travel directly to their respective providers. AI Receipt is not designed as a mandatory AI gateway.

### Technology Stack

| Layer          | Technologies                                               |
| -------------- | ---------------------------------------------------------- |
| Integration    | VS Code Extension, GitHub Copilot APIs and supported hooks |
| Telemetry      | OpenTelemetry, local OTel Collector                        |
| Backend        | Python, FastAPI                                            |
| Optimisation   | Python algorithms, Redis                                   |
| Database       | PostgreSQL, pgvector                                       |
| Frontend       | React, Vite                                                |
| Infrastructure | Docker, Docker Compose                                     |

---

## 🧾 What Does an AI Receipt Look Like?

A receipt is intended to make the resource consumption of an AI task understandable.

### Example — Illustrative Receipt

| Metric             |                       Example |
| ------------------ | ----------------------------: |
| Task               |        Fix authentication bug |
| AI application     | Supported VS Code integration |
| Model              |                 Example model |
| Input tokens       |                         1,240 |
| Output tokens      |                           380 |
| Execution duration |                   4.2 seconds |
| Estimated cost     |                        $0.024 |
| Estimated carbon   |                   0.18 g CO₂e |
| Status             |                     Completed |

**Important:** These values are illustrative, not measured project results. Actual receipts will distinguish provider-reported telemetry, calculated estimates and unavailable information.

---

## 🌱 Optimisation Intelligence

AI Receipt is designed to identify unnecessary AI consumption and present actionable recommendations.

| Optimisation           | Intended benefit                                     |
| ---------------------- | ---------------------------------------------------- |
| Exact response caching | Avoid eligible repeated requests                     |
| Similarity detection   | Identify potentially reusable responses              |
| Model recommendations  | Suggest a suitable lower-cost model                  |
| Prompt compression     | Reduce redundant input                               |
| Agent loop detection   | Flag repeated operations without observable progress |
| Historical analysis    | Discover recurring usage patterns                    |

Optimisation decisions are rule-based. The platform does not need another LLM simply to decide whether an optimisation rule applies.

**User approval comes first.** Recommendations are not treated as realised savings until their effects are measured.

---

## 📊 Dashboard Experience

The planned dashboard provides two perspectives:

### Developer Dashboard

- Individual AI usage
- Task-level receipts
- Model and token usage
- Estimated expenditure
- Estimated carbon footprint
- Optimisation suggestions
- Budget outlook

### Organisation Dashboard

- Department and team usage
- Project-level expenditure
- Usage comparisons
- Environmental estimates
- Budget monitoring
- Organisational analytics

\<p align="center">
&#x20; \<!-- Replace with actual dashboard screenshots -->
&#x20; \<img src="docs/assets/dashboard-overview\.png" alt="AI Receipt dashboard overview" width="800"/>
\</p>

---

## 🔐 Privacy and Responsible Observability

AI Receipt follows a gateway-free, permission-based approach.

- AI requests travel directly to their providers.
- Prompt and response collection is opt-in where applicable.
- Secrets and credentials must not be collected.
- Supported integration mechanisms determine what information can be accessed.
- Missing telemetry is represented as missing, not fabricated.
- Cost and carbon calculations disclose their assumptions.
- Optimisation actions require user approval where supported.

---

## 🚀 Getting Started

> Setup instructions will be updated as the team finalises the integrated implementation.

### Prerequisites

- Python
- Node.js and npm
- Docker Desktop
- Git
- Visual Studio Code
- GitHub Copilot access for the integration demonstration

### Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd AI-Receipt
```

### Start the integrated application

```bash
docker compose up --build
```

Follow the setup instructions in the relevant integration, backend and frontend directories.

See [Installation Guide](docs/INSTALLATION.md) for the complete setup.

---

## 🗺️ Roadmap

- [x] Define gateway-free architecture
- [x] Define four-member technical responsibilities
- [ ] Configure supported GitHub Copilot telemetry
- [ ] Set up local OpenTelemetry Collector
- [ ] Build telemetry normalisation pipeline
- [ ] Implement receipt generation
- [ ] Implement cost estimation
- [ ] Implement carbon estimation
- [ ] Integrate optimisation recommendations
- [ ] Build developer dashboard
- [ ] Build organisation dashboard
- [ ] Demonstrate an end-to-end real AI task
- [ ] Evaluate optimisation quality and measured savings

---

## 👥 Team

AI Receipt is developed collaboratively by a four-member team.

| Member   | Responsibility                               |
| -------- | -------------------------------------------- |
| Member 1 | GitHub Copilot Integration and OpenTelemetry |
| Member 2 | Optimisation Engine and Algorithms           |
| Member 3 | Backend, Database and Receipt Engine         |
| Member 4 | React Frontend and Dashboard                 |

---

## 📚 Documentation

| Document                                       | Description                              |
| ---------------------------------------------- | ---------------------------------------- |
| [Architecture](docs/ARCHITECTURE.md)           | System design and component interactions |
| [Installation](docs/INSTALLATION.md)           | Local setup instructions                 |
| [Integrations](docs/INTEGRATIONS.md)           | Supported AI application integrations    |
| [Telemetry](docs/TELEMETRY.md)                 | Data collection and normalisation        |
| [Cost Calculation](docs/COST_CALCULATION.md)   | Pricing and cost estimation              |
| [Carbon Estimation](docs/CARBON_ESTIMATION.md) | Environmental estimation methodology     |
| [Security](docs/SECURITY.md)                   | Privacy, permissions and safeguards      |
| [Contributing](CONTRIBUTING.md)                | Team development workflow                |

---

## 🎯 Our Vision

We believe AI usage should be as transparent as any other engineering resource.

AI Receipt aims to help developers understand what their AI tasks consume, help organisations make informed decisions, and encourage more efficient AI usage.

**Right model. Right prompt. Right amount of AI.**

---

\<p align="center">
&#x20; \<b>AI RECEIPT\</b>\<br/>
&#x20; Understand the cost of intelligence.
\</p>
