import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AgentCard } from "./AgentCard";
import { LayoutGrid } from "lucide-react";

const agents = [
    {
        name: "Planner",
        role: "Architect",
        status: "Approved",
        confidence: 98,
        errors: 0,
        statusMessage: "Finalized architecture for Auth flow",
        isWorking: true
    },
    {
        name: "Coder",
        role: "Full Stack Dev",
        status: "Thinking",
        confidence: 86,
        errors: 1,
        statusMessage: "Implementing JWT validation logic",
        isWorking: true
    },
    {
        name: "Tester",
        role: "QA Engineer",
        status: "Idle",
        confidence: 92,
        errors: 0,
        statusMessage: "Waiting for code submission",
        isWorking: false
    },
    {
        name: "Debugger",
        role: "Troubleshooter",
        status: "Idle",
        confidence: 95,
        errors: 0,
        statusMessage: "Standing by",
        isWorking: false
    },
    {
        name: "Reviewer",
        role: "Code Reviewer",
        status: "Idle",
        confidence: 88,
        errors: 0,
        statusMessage: "Standing by",
        isWorking: false
    },
] as const;

export function AgentPanel() {
    return (
        <Card className="h-full border-none rounded-none border-r border-[#1F1F1F] bg-[#050505] w-[300px] flex flex-col">
            <CardHeader className="pb-4 pt-5 px-5 border-b border-[#1F1F1F]">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-zinc-100">
                        <LayoutGrid className="w-4 h-4 text-purple-400" />
                        <CardTitle className="text-sm font-bold tracking-wider">ARCHONS</CardTitle>
                    </div>
                    <span className="text-[10px] text-zinc-500 font-mono">5 ACTIVE</span>
                </div>
            </CardHeader>
            <CardContent className="p-0 flex-1">
                <ScrollArea className="h-full">
                    <div className="space-y-3 p-4">
                        {agents.map((agent) => (
                            <AgentCard
                                key={agent.name}
                                {...agent}
                            />
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
