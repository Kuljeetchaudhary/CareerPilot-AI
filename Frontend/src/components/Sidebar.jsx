import { NavLink } from "react-router-dom";
import {
  BrainCircuit,
  LayoutDashboard,
  MessageSquare,
  FileUser,
  Settings,
  Sparkles,
 
  X,
} from "lucide-react";

function Sidebar({ open, setOpen }) {
  const links = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "AI Recruiter Chat",
      path: "/chats",
      icon: MessageSquare,
    },
  ];

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-800 bg-[#111827] text-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-600 p-2.5">
              <BrainCircuit size={24} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">CareerPilot</h1>
              <p className="text-xs text-slate-400">AI Career Agent</p>
            </div>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pt-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Workspace
          </p>

          <nav className="space-y-2">
            {links.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-violet-600 text-white shadow-lg shadow-violet-950/30"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  <Icon size={19} />
                  {link.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-9 px-5">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Candidate
          </p>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/20 p-2 text-blue-400">
                <FileUser size={20} />
              </div>

              <div>
                <p className="text-sm font-medium">Resume Profile</p>
                <p className="text-xs text-slate-400">Connected to AI agent</p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Backend profile configured
            </div>
          </div>
        </div>

        <div className="mt-auto p-5">
          <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-600/20 to-blue-600/10 p-4">
            <Sparkles className="mb-3 text-violet-400" size={22} />

            <h3 className="text-sm font-semibold">AI-powered recruitment</h3>

            <p className="mt-2 text-xs leading-5 text-slate-400">
              Get intelligent answers grounded in candidate information.
            </p>
          </div>

          <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 font-bold">
              CA
            </div>

            <div>
              <p className="text-sm font-medium">Career Agent</p>
              <p className="text-xs text-slate-500">Personal workspace</p>
            </div>

            <Settings className="ml-auto text-slate-500" size={18} />
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
