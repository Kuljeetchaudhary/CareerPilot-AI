# 🚀 CareerPilot AI

### Your Career. Your Story. AI-Powered.

CareerPilot AI is a Generative AI-powered career assistant built using **Groq API, FastAPI, and React**. It helps recruiters understand candidate profiles, analyze resume–job description compatibility, and interact with candidate information through AI-powered conversations.

## ✨ Features

- AI-powered resume understanding.
- Job description analysis.
- Resume–JD compatibility evaluation.
- Interactive recruiter–AI conversations.
- Context-aware responses.
- Streaming AI responses.

## 🛠️ Tech Stack

- **Backend:** Python, FastAPI, Pydantic, UV
- **Frontend:** React, Vite, JavaScript, CSS
- **AI:** Groq API, Large Language Models (LLMs), Prompt Engineering

## 📁 Project Structure

```text
CareerPilot-AI/
├── Backend/
│   ├── Helper/
│   ├── config/
│   ├── schema/
│   ├── tools/
│   ├── app.py
│   └── main.py
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── .env.example
├── pyproject.toml
├── uv.lock
└── README.md
```

## ⚙️ Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/CareerPilot-AI.git
cd CareerPilot-AI
```

**2. Backend setup**

```bash
cd Backend
uv sync
```

Configure your `.env` file with your Groq API key.

Add your resume PDF to `Backend/resumes/`.

```python
resume_file_path = Path("./resumes/")
```

Start the backend:

```bash
uv run python -m uvicorn app:app --reload
```

**3. Frontend setup**

```bash
cd Frontend
npm install
npm run dev
```

## 🔐 Security

Never commit API keys, `.env` files, or personal resumes to GitHub.

---

**CareerPilot AI — Powered by Groq. Built for Smarter Recruitment.**
