import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bot, Zap, Code2, ArrowRight, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white overflow-hidden relative selection:bg-purple-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-6 py-4 md:px-12 bg-transparent backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-lg tracking-tight">Autonomous <span className="text-muted-foreground">AI</span></span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="#" className="hover:text-indigo-400 transition-colors">Research</Link>
          <Link href="#" className="hover:text-indigo-400 transition-colors">Documentation</Link>
          <Button variant="secondary" className="bg-[#1A1A1A] hover:bg-[#252525] text-white border border-[#333] rounded-md h-9 px-4">
            Sign In
          </Button>
        </div>
      </nav>

      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center pt-32 pb-20 px-4">

        {/* Version Badge */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#110C1D] border border-purple-500/30 text-xs font-medium text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
            <Zap className="w-3 h-3 fill-purple-300" />
            V2.0 AUTONOMOUS ENGINEERING ENGINE
          </div>
        </div>

        {/* Hero Title */}
        <h1 className="text-center text-6xl md:text-8xl font-bold tracking-tight mb-6 leading-[1.1]">
          Autonomous<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
            AI Software Team
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-center text-lg text-zinc-400 max-w-2xl mb-12 leading-relaxed">
          A Lovable-style AI app builder powered by an autonomous software engineering team. From planning to deployment, fully automated.
        </p>

        {/* Input Card */}
        <div className="w-full max-w-3xl relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative bg-[#0A0A0A] border border-[#1F1F1F] rounded-2xl p-4 shadow-2xl">
            <div className="min-h-[200px] relative">
              <Textarea
                placeholder="Describe the application you want to build..."
                className="w-full h-full min-h-[180px] bg-transparent border-none resize-none text-lg text-zinc-300 placeholder:text-zinc-600 focus-visible:ring-0 p-4"
              />
            </div>

            <div className="flex items-center justify-between border-t border-[#1F1F1F] pt-4 mt-2 px-2">
              <div className="flex gap-4 text-xs text-zinc-500 font-mono">
                <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#151515]">
                  <Code2 className="w-3 h-3" /> Next.js 15
                </span>
                <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#151515]">
                  <Zap className="w-3 h-3" /> High Performance
                </span>
              </div>
              <Link href="/workspace">
                <Button className="bg-zinc-100 hover:bg-white text-black font-medium rounded-lg px-4 py-2 flex items-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                  Build with AI Team
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full mt-24">
          <FeatureCard
            icon={<Bot className="w-6 h-6 text-purple-400" />}
            title="Autonomous Planning"
            description="Agents collaborate to architect your solution before writing a single line of code."
          />
          <FeatureCard
            icon={<Zap className="w-6 h-6 text-indigo-400" />}
            title="Self-Healing Tests"
            description="Integrated testers and debuggers catch and fix issues in real-time."
          />
          <FeatureCard
            icon={<Terminal className="w-6 h-6 text-blue-400" />}
            title="Transparent Logs"
            description="Complete visibility into every decision made by the autonomous team."
          />
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-[#0A0A0A] border border-[#1F1F1F] hover:border-purple-500/20 transition-colors group">
      <div className="w-12 h-12 rounded-lg bg-[#110C1D] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-zinc-100">{title}</h3>
      <p className="text-zinc-500 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
}
