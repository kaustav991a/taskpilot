import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { users } from "@/lib/data";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";

export function Members() {
  const projectMembers = users.slice(0, 2);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Members</CardTitle>
        <CardDescription>
          The people collaborating on this project.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center gap-4">
        {projectMembers.map((member) => (
          <div key={member.id} className="flex items-center gap-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src={member.avatarUrl} alt={member.name} />
              <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{member.name}</p>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </div>
          </div>
        ))}
        <Button variant="outline" size="icon" className="h-10 w-10 rounded-full">
            <Plus className="h-5 w-5"/>
        </Button>
      </CardContent>
    </Card>
  );
}
