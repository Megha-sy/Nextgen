
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { addMonths, subMonths, format } from "date-fns";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle } from "lucide-react";
import { attendanceData, type AttendanceStatus } from "@/lib/attendance";
import { Badge } from "@/components/ui/badge";

export default function AttendancePage() {
  const router = useRouter();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>({});

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
      router.push("/");
    } else {
        // For demonstration, we use the mock data directly.
        // In a real app, you'd fetch this for the logged-in student.
        setAttendance(attendanceData);
    }
  }, [router]);

  const handlePrevMonth = () => {
    setCurrentMonth((prev) => subMonths(prev, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth((prev) => addMonths(prev, 1));
  };

  const isNextMonthDisabled = currentMonth.getMonth() === new Date().getMonth() && currentMonth.getFullYear() === new Date().getFullYear();

  const presentDays = Object.keys(attendance).filter(dateStr => {
      const date = new Date(dateStr);
      return date.getMonth() === currentMonth.getMonth() && date.getFullYear() === currentMonth.getFullYear() && attendance[dateStr] === 'present';
  });

  const absentDays = Object.keys(attendance).filter(dateStr => {
      const date = new Date(dateStr);
      return date.getMonth() === currentMonth.getMonth() && date.getFullYear() === currentMonth.getFullYear() && attendance[dateStr] === 'absent';
  });


  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="font-headline">My Attendance</CardTitle>
              <CardDescription>View your attendance record for each month.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <Button variant="outline" size="icon" onClick={handlePrevMonth}>
                  <ChevronLeft />
                  <span className="sr-only">Previous Month</span>
                </Button>
                <h3 className="text-xl font-semibold">{format(currentMonth, "MMMM yyyy")}</h3>
                <Button variant="outline" size="icon" onClick={handleNextMonth} disabled={isNextMonthDisabled}>
                  <ChevronRight />
                  <span className="sr-only">Next Month</span>
                </Button>
              </div>
              <div className="rounded-md border flex justify-center">
                 <Calendar
                    month={currentMonth}
                    onMonthChange={setCurrentMonth}
                    modifiers={{
                        present: presentDays.map(d => new Date(d)),
                        absent: absentDays.map(d => new Date(d)),
                    }}
                    modifiersClassNames={{
                        present: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full',
                        absent: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-full',
                    }}
                 />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
                 <Card className="p-4">
                    <CardHeader className="p-0 pb-2">
                        <CardTitle className="text-base font-medium flex items-center justify-center gap-2"><CheckCircle2 className="text-green-500" /> Present</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <p className="text-3xl font-bold">{presentDays.length}</p>
                        <p className="text-xs text-muted-foreground">days</p>
                    </CardContent>
                 </Card>
                 <Card className="p-4">
                    <CardHeader className="p-0 pb-2">
                         <CardTitle className="text-base font-medium flex items-center justify-center gap-2"><XCircle className="text-red-500" /> Absent</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <p className="text-3xl font-bold">{absentDays.length}</p>
                         <p className="text-xs text-muted-foreground">days</p>
                    </CardContent>
                 </Card>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
