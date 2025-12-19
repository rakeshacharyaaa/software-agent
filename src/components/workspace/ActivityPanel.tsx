import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Terminal, Vote, History } from "lucide-react";

export function ActivityPanel() {
    return (
        <Card className="h-full border-none rounded-none border-t border-[#1F1F1F] bg-[#050505]">
            <CardHeader className="py-0 px-0 border-b border-[#1F1F1F] flex flex-row items-center justify-between h-10 bg-[#0A0A0A]">
                <div className="flex h-full">
                    <button className="flex items-center gap-2 px-4 h-full text-[11px] font-bold text-zinc-100 bg-[#050505] border-t-2 border-purple-500 uppercase tracking-wider">
                        <Terminal className="w-3 h-3" /> Agent Logs
                    </button>
                    <button className="flex items-center gap-2 px-4 h-full text-[11px] font-bold text-zinc-500 hover:text-zinc-300 uppercase tracking-wider transition-colors">
                        <Vote className="w-3 h-3" /> Voting Results
                    </button>
                    <button className="flex items-center gap-2 px-4 h-full text-[11px] font-bold text-zinc-500 hover:text-zinc-300 uppercase tracking-wider transition-colors">
                        <History className="w-3 h-3" /> Replacement History
                    </button>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <ScrollArea className="h-full px-4 py-3">
                    <div className="space-y-1.5 font-mono text-[11px] leading-relaxed">
                        <LogEntry
                            timestamp="14:20:01"
                            agent="Manager"
                            color="text-pink-500"
                            message="Task initialized: Build secure authentication dashboard."
                        />
                        <LogEntry
                            timestamp="14:20:05"
                            agent="Planner"
                            color="text-green-500"
                            message="Project structure generated. 3 components identified."
                        />
                        <LogEntry
                            timestamp="14:21:12"
                            agent="Coder"
                            color="text-blue-400"
                            message="Writing App.tsx logic. Integrating AuthProvider."
                        />
                        <LogEntry
                            timestamp="14:22:30"
                            agent="Coder"
                            color="text-red-500"
                            message="Error detected in JWT validation: Invalid secret reference."
                        />
                        <LogEntry
                            timestamp="14:22:35"
                            agent="Debugger"
                            color="text-yellow-500"
                            message="Analyzing Coder's error. Proposing fix for environment variables."
                        />
                        <LogEntry
                            timestamp="14:23:01"
                            agent="Coder"
                            color="text-blue-400"
                            message="Fix applied. Re-submitting module for testing."
                        />
                        <LogEntry
                            timestamp="14:24:15"
                            agent="Tester"
                            color="text-purple-400"
                            message="Running unit tests for App.tsx..."
                        />
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}

function LogEntry({ timestamp, agent, color, message }: { timestamp: string, agent: string, color: string, message: string }) {
    return (
        <div className="flex items-start gap-3 hover:bg-white/5 py-0.5 px-2 rounded -mx-2 transition-colors">
            <span className="text-zinc-600">[{timestamp}]</span>
            <span className={`font-bold ${color}`}>{agent}:</span>
            <span className={color === "text-red-500" ? "text-red-400" : "text-zinc-400"}>{message}</span>
        </div>
    )
}
