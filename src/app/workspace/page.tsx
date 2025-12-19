import { AgentPanel } from "@/components/workspace/AgentPanel";
import { CodeWorkspace } from "@/components/workspace/CodeWorkspace";
import { ActivityPanel } from "@/components/workspace/ActivityPanel";
import { PreviewPanel } from "@/components/workspace/PreviewPanel";
import { Box, Play, Share2, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WorkspacePage() {
    return (
        <div className="flex h-screen w-full flex-col overflow-hidden bg-[#050505]">
            {/* Global Header */}
            <header className="h-16 flex-none flex items-center justify-between px-6 border-b border-[#1F1F1F] bg-[#0A0A0A]">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-purple-600 flex items-center justify-center">
                            <Box className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-sm font-bold text-white tracking-widest uppercase">Nexus Core</h1>
                            <p className="text-[10px] text-zinc-500 font-medium">Workspace</p>
                        </div>
                    </div>

                    <div className="h-8 w-[1px] bg-[#1F1F1F]" />

                    <div className="flex flex-col">
                        <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Active Construct</span>
                        <span className="text-xs text-zinc-300 font-medium">Auth Sentinel // v1.0.4</span>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#110C1D] border border-purple-500/30">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                        <span className="text-[10px] font-bold text-purple-300 tracking-wider">INTELLIGENCE SYNCHRONIZED</span>
                    </div>

                    <div className="flex items-center gap-4 text-zinc-500">
                        <Share2 className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                        <Settings className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                    </div>

                    <Button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs tracking-wide px-4 h-9 flex items-center gap-2">
                        <Play className="w-3 h-3 fill-current" />
                        Initiate Deployment
                    </Button>
                </div>
            </header>

            {/* Main Content Area */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left Sidebar: Agents */}
                <div className="flex-none hidden md:block">
                    <AgentPanel />
                </div>

                {/* Center/Right Area */}
                <div className="flex-1 flex flex-col min-w-0">
                    {/* Top: Editor and Preview */}
                    <div className="flex-1 flex min-h-0 bg-[#0A0A0A]">
                        {/* Editor (Flexible) */}
                        <div className="flex-1 min-w-0">
                            <CodeWorkspace />
                        </div>
                        {/* Preview (Flexible or Fixed) */}
                        <div className="flex-none hidden xl:block border-l border-[#1F1F1F]">
                            <PreviewPanel />
                        </div>
                    </div>

                    {/* Bottom: Logs (Fixed height) */}
                    <div className="h-72 flex-none">
                        <ActivityPanel />
                    </div>
                </div>
            </div>
        </div>
    );
}
