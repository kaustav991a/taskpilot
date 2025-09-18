
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, Settings, Ghost, Package } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { notifications, users } from "@/lib/data";
import { formatDistanceToNow, parseISO } from "date-fns";


export function NotificationsPanel() {
  const hasNotifications = notifications.length > 0;
  const user = users[0];

  return (
    <Card className="border-0 shadow-none">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <CardTitle className="text-lg">Notifications</CardTitle>
        </div>
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <Settings className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="all" className="w-full">
          <div className="flex items-center justify-between border-b px-4">
            <TabsList className="justify-start rounded-none border-b-0 bg-transparent p-0">
              <TabsTrigger
                value="all"
                className="rounded-none border-b-2 border-transparent bg-transparent px-3 py-3 shadow-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                All
              </TabsTrigger>
              <TabsTrigger
                value="assigned"
                className="rounded-none border-b-2 border-transparent bg-transparent px-3 py-3 shadow-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                Assigned
              </TabsTrigger>
              <TabsTrigger
                value="mentioned"
                className="rounded-none border-b-2 border-transparent bg-transparent px-3 py-3 shadow-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                Mentioned
              </TabsTrigger>
              <TabsTrigger
                value="shared"
                className="rounded-none border-b-2 border-transparent bg-transparent px-3 py-3 shadow-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                Shared
              </TabsTrigger>
              <TabsTrigger
                value="overdue"
                className="rounded-none border-b-2 border-transparent bg-transparent px-3 py-3 shadow-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                Overdue
              </TabsTrigger>
              <TabsTrigger
                value="reminders"
                className="rounded-none border-b-2 border-transparent bg-transparent px-3 py-3 shadow-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                Reminders
              </TabsTrigger>
            </TabsList>
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 gap-1 text-sm">
                  <span>Show All</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Unread Only</DropdownMenuItem>
                <DropdownMenuItem>Read Only</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <TabsContent value="all" className="p-4">
            {hasNotifications ? (
              <div className="space-y-4">
                <div className="rounded-lg bg-muted/50 p-3">
                    <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={user.avatarUrl} alt={user.name} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="text-sm">
                                <span className="font-semibold">{user.name}</span> mentioned you in a comment in task <span className="font-semibold">home</span>.
                            </p>
                            <div className="mt-1.5 flex items-center gap-2">
                                <span className="flex items-center gap-1.5 rounded-md bg-background px-2 py-0.5 text-xs">
                                    <Package className="h-3 w-3 text-muted-foreground"/>
                                    test
                                </span>
                                 <span className="text-xs text-muted-foreground">TES-1</span>
                            </div>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {formatDistanceToNow(parseISO(notifications[0].timestamp), { addSuffix: true })}
                        </span>
                    </div>
                </div>
              </div>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center gap-4 text-muted-foreground">
                <Ghost className="h-16 w-16" />
                <p>No notifications.</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
