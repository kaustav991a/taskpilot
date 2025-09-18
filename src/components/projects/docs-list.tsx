
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { docs, users } from "@/lib/data";
import { FileText, Plus, MoreHorizontal, Eye, Tag } from "lucide-react";
import { format, parseISO } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export function DocsList() {
    const docAuthor = users[0];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                     <h2 className="text-xl font-semibold">Docs</h2>
                     <p className="text-muted-foreground">
                        Create beautiful docs, notes, and wikis for your projects and share with anyone.
                     </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Document
                </Button>
            </div>
            
            <Card className="p-6">
                 <div className="space-y-4">
                    {docs.map(doc => (
                        <div key={doc.id} className="flex items-center justify-between rounded-lg p-3 hover:bg-muted/50">
                            <div className="flex items-center gap-4">
                                <FileText className="h-6 w-6 text-muted-foreground" />
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-semibold">{doc.title}</h3>
                                        <Button variant="ghost" size="icon" className="h-6 w-6">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                        <div className="flex items-center gap-1.5">
                                            <Eye className="h-3 w-3" />
                                            <span>You viewed on {format(parseISO(doc.lastViewed), "MMM d, yyyy 'at' p")}</span>
                                        </div>
                                        <span>·</span>
                                        <span>Updated on {format(parseISO(doc.lastUpdated), "MMM d, yyyy 'at' p")} by {doc.updatedBy}</span>
                                    </div>
                                    <div className="mt-1">
                                        <Button variant="link" className="h-auto p-0 text-xs text-primary">
                                            <Tag className="mr-1 h-3 w-3" />
                                            Add tags
                                        </Button>
                                    </div>
                                </div>
                            </div>
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={docAuthor.avatarUrl} alt={docAuthor.name} />
                                <AvatarFallback>{docAuthor.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </div>
                    ))}
                 </div>
            </Card>
        </div>
    )
}
