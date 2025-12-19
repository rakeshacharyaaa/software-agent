import { Bot, CheckCircle2, Circle, Clock, AlertCircle, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress"; // We need to install standard progress or build one
import { cn } from "@/lib/utils";

interface AgentCardProps {
    name: string;
    role: string;
    status: "Active" | "Idle" | "Thinking" | "Approved" | "Waiting";
    confidence: number;
    errors: number;
    statusMessage: string;
    isWorking?: boolean;
}

export function AgentCard({ name, role, status, confidence, errors, statusMessage, isWorking }: AgentCardProps) {
    const isThinking = status === "Thinking";

    return (
        <div className={cn(
            "w-full rounded-xl border p-4 transition-all duration-200",
            isWorking
                ? "bg-[#110C1D] border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.1)]"
                : "bg-[#0A0A0A] border-[#1F1F1F] opacity-80 hover:opacity-100"
        )}>
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center border",
                        isWorking ? "bg-purple-900/20 border-purple-500/30 text-purple-400" : "bg-zinc-900 border-zinc-800 text-zinc-600"
                    )}>
                        <Bot className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className={cn("font-bold text-sm", isWorking ? "text-white" : "text-zinc-400")}>{name}</h3>
                        <div className="flex items-center gap-1.5">
                            {status === "Approved" && <CheckCircle2 className="w-3 h-3 text-green-500" />}
                            {status === "Thinking" && <Loader2 className="w-3 h-3 text-blue-500 animate-spin" />}
                            <span className={cn(
                                "text-[10px] uppercase font-bold tracking-wider",
                                status === "Approved" ? "text-green-500" :
                                    status === "Thinking" ? "text-blue-500" : "text-zinc-600"
                            )}>
                                {status}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Error Badge */}
                <div className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-500 flex items-center gap-1">
                    {errors} ERR
                </div>
            </div>

            {/* Confidence Bar */}
            <div className="space-y-1.5 mb-3">
                <div className="flex justify-between text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">
                    <span>Confidence</span>
                    <span className={cn(
                        confidence > 90 ? "text-green-500" :
                            confidence > 80 ? "text-blue-500" : "text-zinc-500"
                    )}>{confidence}%</span>
                </div>
                <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div
                        className={cn("h-full rounded-full",
                            confidence > 90 ? "bg-green-500" :
                                confidence > 80 ? "bg-blue-500" : "bg-zinc-700"
                        )}
                        style={{ width: `${confidence}%` }}
                    />
                </div>
            </div>

            {/* Footer Message */}
            <div className="text-[11px] text-zinc-500 truncate font-medium">
                {statusMessage}
            </div>
        </div>
    );
}
