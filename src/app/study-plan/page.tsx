
"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { ListTodo, Plus, Trash2, CalendarIcon, ArrowLeft, Lock } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format, subDays, startOfDay, parseISO } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import Link from "next/link";

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

type StudyPlan = Record<string, Task[]>;

export default function StudyPlanPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<StudyPlan>({});
  const [newTask, setNewTask] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
    
    // Redirect parent away from this page
    if (localStorage.getItem("parentName")) {
        router.replace("/home");
        return;
    }
    
    if (loggedIn) {
        try {
        const storedTasks = localStorage.getItem("studyPlan");
        if (storedTasks) {
            setTasks(JSON.parse(storedTasks));
        } else {
            const yesterdayKey = format(subDays(new Date(), 1), "yyyy-MM-dd");
            const examplePreviousDayTasks: StudyPlan = {
            [yesterdayKey]: [
                { id: 1, text: "Review Chapter 4 of Physics", completed: true },
                { id: 2, text: "Complete Math homework (pg. 52)", completed: true },
                { id: 3, text: "Prepare for English quiz", completed: false },
            ]
            };
            setTasks(examplePreviousDayTasks);
            localStorage.setItem("studyPlan", JSON.stringify(examplePreviousDayTasks));
        }
        } catch (error) {
            console.error("Failed to parse tasks from localStorage", error);
            localStorage.removeItem("studyPlan");
        }
    }
  }, [router]);

  useEffect(() => {
    if (isLoggedIn && Object.keys(tasks).length > 0) {
      localStorage.setItem("studyPlan", JSON.stringify(tasks));
    }
  }, [tasks, isLoggedIn]);

  const todayKey = format(new Date(), "yyyy-MM-dd");
  const todayTasks = tasks[todayKey] || [];

  const handleAddTask = () => {
    if (newTask.trim() === "") return;
    const newTaskItem: Task = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };
    const updatedTodayTasks = [...todayTasks, newTaskItem];
    setTasks({ ...tasks, [todayKey]: updatedTodayTasks });
    setNewTask("");
  };

  const handleToggleTask = (id: number, dateKey: string) => {
    const updatedTasksForDate = (tasks[dateKey] || []).map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks({ ...tasks, [dateKey]: updatedTasksForDate });
  };

  const handleClearCompleted = () => {
    const activeTasks = todayTasks.filter(task => !task.completed);
    setTasks({ ...tasks, [todayKey]: activeTasks });
  };

  const completedCount = todayTasks.filter(task => task.completed).length;
  const totalCount = todayTasks.length;

  const plannedDates = useMemo(() => {
    return Object.keys(tasks)
        .filter(dateKey => tasks[dateKey].length > 0)
        .map(dateKey => parseISO(dateKey));
  }, [tasks]);

  const selectedDateKey = selectedDate ? format(selectedDate, "yyyy-MM-dd") : "";
  const selectedDateTasks = tasks[selectedDateKey] || [];

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container px-4 md:px-6 max-w-2xl mx-auto space-y-8">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="outline" size="icon" asChild>
              <Link href={isLoggedIn ? "/progress" : "/home"}>
                <ArrowLeft />
                <span className="sr-only">Back</span>
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                My Study Plan
              </h1>
              <p className="text-muted-foreground">
                Manage your daily tasks and track your progress.
              </p>
            </div>
          </div>
          
           {!isLoggedIn ? (
             <Card className="w-full text-center p-8">
                <Lock className="mx-auto h-12 w-12 text-muted-foreground mb-4"/>
                 <h2 className="text-2xl font-bold font-headline">Create Your Personal Study Plan</h2>
                 <p className="text-muted-foreground mt-2 mb-4">
                     Sign up to create and manage your daily study tasks, track your completion, and review past plans.
                 </p>
                 <Button asChild>
                     <Link href="/signup">Sign Up for Free</Link>
                 </Button>
            </Card>
          ) : (
            <>
              <Card className="w-full">
                <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <ListTodo /> Tasks for Today
                </CardTitle>
                <CardDescription>
                    {format(new Date(), "MMMM do, yyyy")}
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                <div className="flex gap-2">
                    <Input
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
                    placeholder="e.g., Read Chapter 5 of Science"
                    />
                    <Button onClick={handleAddTask}>
                    <Plus className="h-4 w-4" />
                    <span className="sr-only sm:not-sr-only sm:ml-2">Add Task</span>
                    </Button>
                </div>

                <ScrollArea className="h-64 w-full pr-4 border rounded-md">
                    <div className="p-4 space-y-3">
                    {todayTasks.length > 0 ? todayTasks.map((task) => (
                        <div
                        key={task.id}
                        className="flex items-center gap-3 p-3 rounded-md bg-muted/50 transition-colors"
                        >
                        <Checkbox
                            id={`task-${task.id}`}
                            checked={task.completed}
                            onCheckedChange={() => handleToggleTask(task.id, todayKey)}
                        />
                        <label
                            htmlFor={`task-${task.id}`}
                            className={`flex-1 text-sm cursor-pointer ${
                            task.completed ? "line-through text-muted-foreground" : ""
                            }`}
                        >
                            {task.text}
                        </label>
                        </div>
                    )) : (
                        <div className="text-center text-muted-foreground py-10">
                        <p>Your study plan for today is empty.</p>
                        <p className="text-xs">Add a task to get started!</p>
                        </div>
                    )}
                    </div>
                </ScrollArea>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">
                    {completedCount} of {totalCount} tasks completed.
                </p>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleClearCompleted}
                    disabled={completedCount === 0}
                >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear Completed
                </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <CalendarIcon /> Previous Days' Plans
                </CardTitle>
                <CardDescription>Select a date to view a past study plan.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col md:flex-row gap-8 items-start">
                <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                    modifiers={{ planned: plannedDates }}
                    modifiersClassNames={{ planned: "bg-primary/20" }}
                    disabled={(date) => startOfDay(date) >= startOfDay(new Date())}
                />
                <div className="flex-1 w-full">
                    {selectedDate && selectedDateKey !== todayKey ? (
                    <div>
                        <h3 className="font-semibold mb-4">
                        Plan for {format(selectedDate, "MMMM do, yyyy")}
                        </h3>
                        <ScrollArea className="h-48 w-full pr-4 border rounded-md">
                        <div className="p-4 space-y-3">
                            {selectedDateTasks.length > 0 ? selectedDateTasks.map(task => (
                            <div key={task.id} className="flex items-center gap-3 p-3 rounded-md bg-muted/50">
                                <Checkbox
                                id={`task-${task.id}-${selectedDateKey}`}
                                checked={task.completed}
                                onCheckedChange={() => handleToggleTask(task.id, selectedDateKey)}
                                />
                                <label
                                htmlFor={`task-${task.id}-${selectedDateKey}`}
                                className={`flex-1 text-sm cursor-pointer ${
                                    task.completed ? "line-through text-muted-foreground" : ""
                                }`}
                                >
                                {task.text}
                                </label>
                            </div>
                            )) : (
                            <div className="text-center text-muted-foreground py-10">
                                <p>No study plan for this day.</p>
                            </div>
                            )}
                        </div>
                        </ScrollArea>
                    </div>
                    ) : (
                    <div className="text-center text-muted-foreground h-full flex items-center justify-center p-8 border rounded-md">
                        <p>Select a previous date from the calendar to view its plan.</p>
                    </div>
                    )}
                </div>
                </CardContent>
              </Card>
            </>
          )}

        </div>
      </main>
    </div>
  );
}
