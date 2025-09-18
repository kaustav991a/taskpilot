
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Paperclip, Mic, Send } from "lucide-react";

export function Discussions() {
    return (
        <div className="flex h-full flex-col">
            <div className="flex-1 overflow-y-auto p-6">
                <div className="flex items-center justify-center">
                    <div className="my-4 h-px w-full bg-border" />
                    <span className="mx-4 flex-shrink-0 text-xs text-muted-foreground">Today</span>
                    <div className="my-4 h-px w-full bg-border" />
                </div>
                <div className="flex items-start gap-4">
                    <Avatar className="h-10 w-10">
                         <AvatarImage src="https://picsum.photos/seed/bot/40/40" alt="TaskPilot Bot" />
                        <AvatarFallback>TB</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <div className="flex items-baseline gap-2">
                            <p className="font-semibold">TaskPilot Bot</p>
                            <p className="text-xs text-muted-foreground">3:54 PM</p>
                        </div>
                        <div className="mt-1 rounded-lg bg-muted/50 p-3">
                            <p className="text-sm">
                                Welcome to the project discussions screen — a hub for all project members to share ideas, discuss progress, and find it all through our powerful search. Discussions aren&apos;t too useful without more of your workspace members, so go ahead and <a href="#" className="text-primary hover:underline">invite your teammates</a>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t bg-background p-4">
                <div className="relative">
                    <Input placeholder="Post a message..." className="w-full rounded-full bg-muted py-6 pl-12 pr-28" />
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                            <Paperclip className="h-4 w-4" />
                        </Button>
                    </div>
                    <div className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                            <Mic className="h-4 w-4" />
                        </Button>
                        <Button size="icon" className="h-8 w-8 rounded-full">
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
