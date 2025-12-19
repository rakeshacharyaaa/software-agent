import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { RotateCw, ExternalLink, Monitor, StopCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PreviewPanel() {
    return (
        <Card className="h-full border-none rounded-none bg-[#050505] flex flex-col p-4 w-[400px]">
            {/* Browser Bar */}
            <div className="h-10 bg-[#110C1D] border border-[#1F1F1F] rounded-t-lg flex items-center justify-between px-3">
                <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50" />
                </div>
                <div className="flex-1 mx-4 h-6 bg-[#050505]/50 rounded text-[10px] text-zinc-500 flex items-center justify-center font-mono gap-1 border border-white/5">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    localhost:3000
                </div>
                <div className="flex items-center gap-2 text-zinc-600">
                    <RotateCw className="w-3 h-3 hover:text-white cursor-pointer" />
                    <ExternalLink className="w-3 h-3 hover:text-white cursor-pointer" />
                </div>
            </div>

            {/* Preview Content */}
            <CardContent className="flex-1 bg-[#0A0A0A] border-x border-b border-[#1F1F1F] rounded-b-lg p-6 relative overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-xl font-bold text-white mb-1">Project Dashboard</h1>
                        <div className="flex items-center gap-1.5 text-[10px] text-green-500 uppercase tracking-widest font-semibold">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            Live Preview
                        </div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#1F1F1F] flex items-center justify-center text-purple-400">
                        <Monitor className="w-5 h-5" />
                    </div>
                </div>

                {/* Mock Content */}
                <div className="space-y-4 opacity-50">
                    <div className="h-32 rounded-xl bg-[#141414] border border-[#222] p-4">
                        <div className="flex items-start justify-between">
                            <div className="w-1/3 h-2 bg-[#222] rounded-full" />
                            <div className="px-2 py-0.5 bg-green-500/10 text-green-500 text-[10px] rounded">72%</div>
                        </div>
                        <div className="mt-4 w-2/3 h-2 bg-[#222] rounded-full" />
                        <div className="mt-12 w-full h-3 bg-purple-900/30 rounded-full overflow-hidden">
                            <div className="w-2/3 h-full bg-purple-600 rounded-full" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="h-24 rounded-xl bg-[#141414] border border-[#222] p-4 flex flex-col justify-between">
                            <div className="w-1/2 h-2 bg-[#222] rounded-full" />
                            <div className="w-full h-8 bg-[#222] rounded-lg opacity-50" />
                        </div>
                        <div className="h-24 rounded-xl bg-[#141414] border border-[#222] p-4 flex flex-col justify-between">
                            <div className="w-1/2 h-2 bg-[#222] rounded-full" />
                            <div className="w-full h-8 bg-[#222] rounded-lg opacity-50" />
                        </div>
                    </div>
                </div>

                {/* Overlay Button */}
                <div className="absolute inset-x-6 bottom-6">
                    <Button className="w-full bg-[#1F1F1F] hover:bg-[#252525] text-zinc-500 text-xs tracking-widest uppercase border border-white/5 h-12">
                        Interactive Preview Disabled
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
