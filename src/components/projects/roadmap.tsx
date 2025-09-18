
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { ChevronDown, MoreHorizontal, ChevronLeft, ChevronRight, MessageSquare, Folder } from "lucide-react";
import { addDays, differenceInDays, format, startOfWeek } from 'date-fns';

interface Milestone {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  progress: number;
  openTasks: number;
}

interface RoadmapProps {
  milestones: Milestone[];
}

const TimelineHeader = () => {
  const today = new Date();
  const startDate = startOfWeek(today, { weekStartsOn: 1 }); // Start on Monday
  const days = Array.from({ length: 35 }, (_, i) => addDays(startDate, i));

  return (
    <div className="sticky top-0 z-10 bg-background">
        <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2">
                 <Button variant="outline" size="icon" className="h-8 w-8">
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                 <Button variant="outline" size="icon" className="h-8 w-8">
                    <ChevronRight className="h-4 w-4" />
                </Button>
                <h3 className="text-lg font-semibold">{format(today, 'MMMM yyyy')}</h3>
            </div>
             <div>
                {/* D/W/M/Y toggles would go here */}
            </div>
        </div>
        <div className="grid grid-cols-[250px_1fr]">
            <div className="py-2 pl-4 text-sm font-medium text-muted-foreground">Active Milestones</div>
            <div className="grid grid-cols-35 border-l">
                {days.map((day, index) => (
                <div key={index} className="border-r p-2 text-center">
                    <p className="text-xs text-muted-foreground">{format(day, 'EEE')}</p>
                    <p className={`text-sm font-medium ${format(day, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd') ? 'text-primary' : ''}`}>
                    {format(day, 'd')}
                    </p>
                </div>
                ))}
            </div>
        </div>
    </div>
  );
};

const MilestoneBar = ({ milestone, timelineStartDate }: { milestone: Milestone, timelineStartDate: Date }) => {
    const offset = differenceInDays(milestone.startDate, timelineStartDate);
    const duration = differenceInDays(milestone.endDate, milestone.startDate) + 1;

    const barStyle = {
        gridColumnStart: offset + 1,
        gridColumnEnd: offset + 1 + duration,
    };

    return (
        <div style={barStyle} className="h-6 rounded-md bg-primary/20 p-1">
             <div style={{ width: `${milestone.progress}%` }} className="h-full rounded-sm bg-primary" />
        </div>
    );
};


export function Roadmap({ milestones }: RoadmapProps) {
  const timelineStartDate = startOfWeek(new Date(), { weekStartsOn: 1 });

  return (
    <div className="flex h-full flex-col">
        <div className="flex items-center justify-between pb-4">
            <h2 className="text-xl font-semibold">Roadmap</h2>
        </div>
        <div className="flex-1 overflow-auto rounded-lg border">
            <div className="relative">
                <TimelineHeader />
                <div className="grid grid-cols-[250px_1fr]">
                    {/* Milestone Details Column */}
                    <div className="space-y-2 border-r p-2">
                        {milestones.map(milestone => (
                            <div key={milestone.id} className="rounded-lg bg-muted/50 p-3">
                                <div className="flex items-center justify-between">
                                    <h4 className="font-semibold">{milestone.name}</h4>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold text-green-500">{milestone.progress}%</span>
                                        <Button variant="ghost" size="icon" className="h-6 w-6">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {format(milestone.startDate, 'MMM d')} - {format(milestone.endDate, 'MMM d')} ({differenceInDays(milestone.endDate, milestone.startDate) + 1} days)
                                </p>
                                {milestone.openTasks > 0 && (
                                    <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Folder className="h-3 w-3" />
                                            <span>{milestone.openTasks} Open Task{milestone.openTasks > 1 ? 's' : ''}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                         <Button variant="secondary" className="w-full">
                            + Add a Milestone
                        </Button>
                    </div>
                    {/* Timeline Grid */}
                    <div className="relative grid grid-cols-35 grid-rows-[repeat(auto-fill,4.5rem)] border-l">
                         {milestones.map((milestone, index) => (
                            <div key={milestone.id} className="contents" style={{ gridRow: index + 1}}>
                                 {/* Vertical grid lines */}
                                {Array.from({ length: 35 }).map((_, i) => (
                                    <div key={i} className="border-r"></div>
                                ))}
                                <MilestoneBar milestone={milestone} timelineStartDate={timelineStartDate} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}

