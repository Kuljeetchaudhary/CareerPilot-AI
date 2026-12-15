import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import { Code } from "lucide-react";
import {
  ArrowRight,
  BrainCircuit,
  BriefcaseBusiness,
  FileText,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Zap,
  Target,
  UploadCloud,
  Mail,
 
  Phone,
  ExternalLink,
  
} from "lucide-react";

function Home() {
  const navigate = useNavigate();

  const socialLinks = [
    {
      name: "LinkedIn",
      description: "Connect professionally",
      href: "https://www.linkedin.com/in/kuljeet-a0ba7929b/",
      icon: BriefcaseBusiness,
      color: "text-[#0A66C2]",
      bg: "bg-blue-50",
    },
    {
      name: "GitHub",
      description: "Explore my projects",
      href: "https://github.com/Kuljeetchaudhary",
      icon: BriefcaseBusiness,
      color: "text-slate-800",
      bg: "bg-slate-100",
    },
    {
      name: "Email",
      description: "Let's get in touch",
      href: "mailto:kuljeetchaudhary9@gmail.com",
      icon: Mail,
      color: "text-rose-600",
      bg: "bg-rose-50",
    },
    {
      name: "Phone",
      description: "Contact me directly",
      href: "tel:YOUR_PHONE_NUMBER",
      icon: Phone,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  return (
    <DashboardLayout
      title="Dashboard"
      subtitle="Your intelligent recruitment workspace"
    >
      {/* Welcome / Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#17152f] via-[#34206e] to-[#5540c8] p-7 text-white shadow-xl md:p-11">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />
        <div className="absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-violet-100">
            <Sparkles size={14} />
            AI-POWERED CAREER INTELLIGENCE
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            Your career deserves
            <br />
            <span className="text-violet-300">intelligent decisions.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
            Meet CareerPilot AI, your intelligent candidate representative.
            Explore candidate information, technical skills, projects and
            experience through natural conversations.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/chats")}
              className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-violet-800 transition hover:-translate-y-0.5 hover:bg-violet-50"
            >
              Start AI Conversation
              <ArrowRight size={18} />
            </button>

            <a
              href="https://github.com/Kuljeetchaudhary"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <Code size={18} />
              GitHub
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 right-10 hidden opacity-20 lg:block">
          <BrainCircuit size={210} strokeWidth={0.7} />
        </div>
      </section>

      {/* Connect Section */}
      <section className="mt-10">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-800">Connect with me</h2>
          <p className="mt-1 text-sm text-slate-500">
            Find me across professional and developer platforms.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.name}
                href={social.href}
                target={
                  social.name === "LinkedIn" || social.name === "GitHub"
                    ? "_blank"
                    : undefined
                }
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg"
              >
                <div className={`rounded-xl p-3 ${social.bg} ${social.color}`}>
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-slate-800">{social.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {social.description}
                  </p>
                </div>

                <ExternalLink
                  size={16}
                  className="text-slate-400 transition group-hover:text-violet-600"
                />
              </a>
            );
          })}
        </div>
      </section>

      {/* Overview heading */}
      <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Your workspace</h2>
          <p className="mt-1 text-sm text-slate-500">
            Everything you need to explore candidate information.
          </p>
        </div>

        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-500" />
          AI service configured
        </span>
      </div>

      {/* Feature Cards */}
      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <FeatureCard
          icon={FileText}
          title="Resume Intelligence"
          description="Extract candidate skills, education, projects, certifications and experience."
          color="blue"
          status="Backend configured"
        />

        <FeatureCard
          icon={BriefcaseBusiness}
          title="Job Description Analysis"
          description="Understand job requirements and identify the skills a recruiter expects."
          color="violet"
          status="JD reader available"
        />

        <FeatureCard
          icon={MessageSquare}
          title="AI Recruiter Chat"
          description="Ask natural-language questions and receive answers grounded in the resume."
          color="emerald"
          status="Ready to chat"
          action={() => navigate("/chats")}
        />
      </div>

      {/* Workflow */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-2.5 text-violet-700">
            <Zap size={21} />
          </div>

          <div>
            <h2 className="font-bold text-slate-800">How CareerPilot works</h2>
            <p className="text-xs text-slate-500">
              Your AI recruitment workflow
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-7 md:grid-cols-3">
          <WorkflowStep
            number="01"
            icon={UploadCloud}
            title="Read candidate profile"
            description="Extract structured information from the candidate resume."
          />

          <WorkflowStep
            number="02"
            icon={Target}
            title="Understand job requirements"
            description="Extract skills, experience and qualifications from the JD."
          />

          <WorkflowStep
            number="03"
            icon={BrainCircuit}
            title="Ask the AI agent"
            description="Get evidence-based answers to recruiter questions."
          />
        </div>
      </section>

      {/* Trust Section */}
      <section className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
        <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
          <ShieldCheck size={25} />
        </div>

        <div>
          <h3 className="font-semibold text-slate-800">
            Resume-grounded AI responses
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            The assistant is instructed not to invent candidate experience or
            skills that are missing from the resume.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-200 py-6 text-center">
        <p className="text-sm text-slate-500">
          Built with{" "}
          <span className="font-semibold text-violet-600">CareerPilot AI</span>{" "}
          by Kuljeet Chaudhary
        </p>
        <p className="mt-1 text-xs text-slate-400">
          AI-powered candidate representation
        </p>
      </footer>
    </DashboardLayout>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  status,
  action,
}) {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50">
      <div className={`mb-5 inline-flex rounded-xl p-3 ${styles[color]}`}>
        <Icon size={23} />
      </div>

      <h3 className="text-base font-bold text-slate-800">{title}</h3>

      <p className="mt-3 min-h-[60px] text-sm leading-6 text-slate-500">
        {description}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-medium text-emerald-600">{status}</span>

        {action && (
          <button
            onClick={action}
            className="rounded-lg p-2 text-violet-600 transition hover:bg-violet-50"
            aria-label={`Open ${title}`}
          >
            <ArrowRight size={19} />
          </button>
        )}
      </div>
    </div>
  );
}

function WorkflowStep({ number, icon: Icon, title, description }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="rounded-xl bg-slate-100 p-3 text-slate-700">
          <Icon size={22} />
        </div>

        <span className="text-3xl font-black text-slate-100">{number}</span>
      </div>

      <h3 className="mt-5 font-bold text-slate-800">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  );
}

export default Home;
