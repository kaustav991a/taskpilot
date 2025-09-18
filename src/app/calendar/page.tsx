import AppLayout from "@/components/app-layout";
import { FullCalendar } from "@/components/calendar/full-calendar";
import { tasks } from "@/lib/data";

export default function CalendarPage() {
  // For demonstration, we'll pass all tasks to the calendar
  const events = tasks.map(task => ({
    id: task.id,
    title: task.title,
    date: new Date(task.dueDate),
    projectId: task.projectId,
  }));

  return (
    <AppLayout>
      <FullCalendar events={events} />
    </AppLayout>
  );
}
