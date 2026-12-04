# Local Open-Weight AI Learning Path

An interactive, GitHub Pages-ready Next.js learning path focused on modern (2025–2026) locally hosted open-weight LLMs—covering model families, architectures, hardware/VRAM sizing, quantization, inference engines, KV-cache tuning, reasoning &amp; multimodal models, structured outputs &amp; MCP, local RAG, LoRA/QLoRA fine-tuning, evaluation, and secure serving.

## Features

- **14 Structured MDX Modules** (`Core`, `Applied`, and `Advanced`)—starting with an Introduction for cloud-AI users and Basic Concepts—with reading time estimates, competency tags, and learning outcomes.
- **Interactive Glossary Tooltips** on glossary terms across module lessons, plus a dedicated A–Z **Glossary** (`/glossary`).
- **Interactive VRAM &amp; Speed Estimator** (`VRAMCalculator`) with model and hardware presets for dense and MoE models.
- **Local Inference Stack Matrix** (`InferenceStackReference`) comparing `llama.cpp / Ollama`, `vLLM`, `SGLang`, and `MLX`.
- **Hands-on Drills &amp; Knowledge Checks**: multi-step `DecisionDrill` scenarios, `CommandChallenge` CLI drills, `Quiz` checks, and an open-ended `PracticeSandbox`.
- **Local Progress &amp; Readiness Dashboard** (`/progress`) stored in `localStorage`, plus a searchable A–Z **Glossary** (`/glossary`).

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Static Export &amp; GitHub Pages Deployment

This project is configured with `output: "export"`, `trailingSlash: true`, and `public/.nojekyll` for static hosting.

1. Push this repository to GitHub with `main` as your default branch.
2. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included workflow at `.github/workflows/deploy-pages.yml` automatically derives `NEXT_PUBLIC_BASE_PATH` (using `/<repo-name>` for project sites or `""` for `<owner>.github.io`), builds the static export into `./out`, and deploys to GitHub Pages on every push to `main`.

To test a project-subpath static build locally:

```bash
NEXT_PUBLIC_BASE_PATH=/Local_AI_Learning npm run build
```
