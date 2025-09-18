
"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { quizzes, type Quiz } from "@/lib/quizzes";
import { attendanceData } from "@/lib/attendance";
import { ArrowLeft, BarChart, CheckCircle2, XCircle, ListTodo, Lock, CalendarDays, Book, User, Sparkles, HeartHandshake } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Separator } from "@/components/ui/separator";

interface CompletedQuizInfo {
  quiz: Quiz;
  score: number | string;
  totalQuestions: number;
  completedAt: string;
}

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

type StudyPlan = Record<string, Task[]>;

interface SpecialRequest {
  id: number;
  subject: string;
  tutor: string;
  topic: string;
  status: 'Pending' | 'Approved' | 'Declined';
  requestedAt: string;
}

interface CounselingRequest {
  id: number;
  message: string;
  status: 'Received' | 'In Progress' | 'Completed';
  requestedAt: string;
}


export default function ProgressPage() {
  const router = useRouter();
  const [completedQuizzesInfo, setCompletedQuizzesInfo] = useState<CompletedQuizInfo[]>([]);
  const [userName, setUserName] = useState<string>('');
  const [studentStandard, setStudentStandard] = useState<string>('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isParent, setIsParent] = useState(false);
  const [studyTasks, setStudyTasks] = useState<Task[]>([]);
  const [specialRequests, setSpecialRequests] = useState<SpecialRequest[]>([]);
  const [counselingRequests, setCounselingRequests] = useState<CounselingRequest[]>([]);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
    
    if (localStorage.getItem("parentName")) {
        setIsParent(true);
    }

    if (loggedIn) {
        const storedDetailsRaw = localStorage.getItem('userDetails');
        if (storedDetailsRaw) {
            const storedDetails = JSON.parse(storedDetailsRaw);
            setUserName(storedDetails.studentName);
            setStudentStandard(storedDetails.standard);
        }

        const completedQuizzesRaw = localStorage.getItem('completedQuizzes');
        const completedQuizzes = completedQuizzesRaw ? JSON.parse(completedQuizzesRaw) : {};
        
        const info: CompletedQuizInfo[] = [];

        for (const quizId in completedQuizzes) {
            const quiz = quizzes.find(q => q.id === quizId);
            if (quiz) {
                const results = completedQuizzes[quizId];
                results.forEach((result: any) => {
                    info.push({
                        quiz,
                        score: result.score,
                        totalQuestions: result.totalQuestions,
                        completedAt: result.completedAt,
                    });
                });
            }
        }
        
        info.sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());

        setCompletedQuizzesInfo(info);
        
        const storedPlanRaw = localStorage.getItem("studyPlan");
        if (storedPlanRaw) {
            const storedPlan: StudyPlan = JSON.parse(storedPlanRaw);
            const allTasks = Object.values(storedPlan).flat();
            setStudyTasks(allTasks);
        }

        const storedSpecialRequests = localStorage.getItem("specialRequests");
        if (storedSpecialRequests) {
            setSpecialRequests(JSON.parse(storedSpecialRequests));
        }

        const storedCounselingRequests = localStorage.getItem("counselingRequests");
        if (storedCounselingRequests) {
            setCounselingRequests(JSON.parse(storedCounselingRequests));
        }

    } else {
        router.push("/");
    }
  }, [router]);

  const overallAttendance = useMemo(() => {
    const present = Object.values(attendanceData).filter(status => status === 'present').length;
    const absent = Object.values(attendanceData).filter(status => status === 'absent').length;
    return { present, absent };
  }, []);

  const overallQuizScore = useMemo(() => {
    const gradedQuizzes = completedQuizzesInfo.filter(q => typeof q.score === 'number');
    if (gradedQuizzes.length === 0) return { average: 0, total: 0 };
    const totalScore = gradedQuizzes.reduce((acc, curr) => acc + (curr.score as number), 0);
    const totalQuestions = gradedQuizzes.reduce((acc, curr) => acc + curr.totalQuestions, 0);
    const average = totalQuestions > 0 ? (totalScore / totalQuestions) * 100 : 0;
    return { average, total: gradedQuizzes.length };
  }, [completedQuizzesInfo]);
  
  const studyPlanProgress = useMemo(() => {
      const completedCount = studyTasks.filter(task => task.completed).length;
      const totalCount = studyTasks.length;
      const percentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
      return { completedCount, totalCount, percentage };
  }, [studyTasks]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container px-4 md:px-6">
            <div className="flex items-center gap-4 mb-8">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/home">
                        <ArrowLeft />
                        <span className="sr-only">Back to Home</span>
                    </Link>
                </Button>
                <div>
                    <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                        Progress Report
                    </h1>
                    <p className="text-muted-foreground">
                       {isLoggedIn ? `Showing progress for ${userName} (${studentStandard})` : 'A summary of performance.'}
                    </p>
                </div>
          </div>
          
          {!isLoggedIn ? (
             <Card className="w-full max-w-2xl mx-auto text-center p-8">
                <Lock className="mx-auto h-12 w-12 text-muted-foreground mb-4"/>
                 <h2 className="text-2xl font-bold font-headline">Track Your Progress</h2>
                 <p className="text-muted-foreground mt-2 mb-4">
                     Create an account to view your personalized progress report, including quiz scores, attendance, and study plan completion.
                 </p>
                 <Button asChild>
                     <Link href="/signup">Sign Up for Free</Link>
                 </Button>
            </Card>
          ) : (
            <div className="space-y-8">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-headline">
                                <BarChart /> Performance
                            </CardTitle>
                            <CardDescription>An overview of quiz and written exam results.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="text-center p-6 bg-muted rounded-lg">
                                <p className="text-muted-foreground">Average Score</p>
                                <p className="text-5xl font-bold">{overallQuizScore.average.toFixed(1)}%</p>
                                <p className="text-sm text-muted-foreground">across {overallQuizScore.total} completed tests</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-start justify-between">
                            <div>
                                <CardTitle className="flex items-center gap-2 font-headline">
                                    <CheckCircle2 /> Attendance Record
                                </CardTitle>
                                <CardDescription>Overall attendance summary.</CardDescription>
                            </div>
                            <Button variant="outline" size="icon" asChild>
                            <Link href="/attendance">
                                <CalendarDays />
                                <span className="sr-only">View Monthly Attendance</span>
                            </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div className="p-4 bg-muted rounded-lg">
                                    <p className="text-muted-foreground flex items-center justify-center gap-1 text-sm"><CheckCircle2 className="text-green-500" /> Present</p>
                                    <p className="text-3xl font-bold">{overallAttendance.present}</p>
                                    <p className="text-xs text-muted-foreground">days</p>
                                </div>
                                <div className="p-4 bg-muted rounded-lg">
                                    <p className="text-muted-foreground flex items-center justify-center gap-1 text-sm"><XCircle className="text-red-500" /> Absent</p>
                                    <p className="text-3xl font-bold">{overallAttendance.absent}</p>
                                    <p className="text-xs text-muted-foreground">days</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    {!isParent && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 font-headline">
                                    <ListTodo /> Study Plan Progress
                                </CardTitle>
                                <CardDescription>Your to-do list completion.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="text-center p-6 bg-muted rounded-lg">
                                    <p className="text-muted-foreground">Tasks Completed</p>
                                    <p className="text-5xl font-bold">{studyPlanProgress.completedCount}<span className="text-3xl text-muted-foreground">/{studyPlanProgress.totalCount}</span></p>
                                    <Button asChild variant="link" size="sm" className="mt-1">
                                        <Link href="/study-plan">View Study Plan</Link>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
                
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Mark List</CardTitle>
                        <CardDescription>A detailed list of all the tests completed.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {completedQuizzesInfo.length > 0 ? (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Quiz/Exam Title</TableHead>
                                        <TableHead>Subject</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Time</TableHead>
                                        <TableHead className="text-right">Mark</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {completedQuizzesInfo.map(({ quiz, score, totalQuestions, completedAt }, index) => (
                                        <TableRow key={`${quiz.id}-${index}`}>
                                            <TableCell className="font-medium">{quiz.title} <Badge variant={quiz.type === 'Written Exam' ? 'destructive' : 'secondary'} className="ml-2">{quiz.type}</Badge></TableCell>
                                            <TableCell>{quiz.category}</TableCell>
                                            <TableCell>{format(new Date(completedAt), "dd MMM yyyy")}</TableCell>
                                            <TableCell>{format(new Date(completedAt), "p")}</TableCell>
                                            <TableCell className="text-right font-semibold">{typeof score === 'number' ? `${score} / ${totalQuestions}` : score}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        ) : (
                            <div className="text-center py-10 border rounded-lg">
                                <p className="text-muted-foreground">No completed quizzes yet.</p>
                                {!isParent && (
                                    <Button asChild variant="link">
                                        <Link href="/subjects">Browse Subjects & Quizzes</Link>
                                    </Button>
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {isParent && (
                    <div className="space-y-8">
                        {specialRequests.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="font-headline flex items-center gap-2"><Sparkles /> Special Class Requests</CardTitle>
                                    <CardDescription>A history of all special class requests made by the student.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                     {specialRequests.map(req => (
                                        <Card key={req.id} className="bg-muted/50">
                                            <CardHeader className="flex flex-row items-start justify-between gap-4">
                                            <div>
                                                <CardTitle className="text-xl">Topic: {req.topic}</CardTitle>
                                                <CardDescription className="pt-2">Requested on {format(new Date(req.requestedAt), "PPP")}</CardDescription>
                                            </div>
                                            <Badge variant={req.status === 'Pending' ? 'secondary' : req.status === 'Approved' ? 'default' : 'destructive'}>{req.status}</Badge>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                                                    <div className="flex items-center gap-2">
                                                        <Book className="h-4 w-4" />
                                                        <span>Subject: <span className="font-semibold text-foreground">{req.subject}</span></span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <User className="h-4 w-4" />
                                                        <span>Tutor: <span className="font-semibold text-foreground">{req.tutor}</span></span>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </CardContent>
                            </Card>
                        )}
                        
                        {counselingRequests.length > 0 && (
                           <Card>
                                <CardHeader>
                                    <CardTitle className="font-headline flex items-center gap-2"><HeartHandshake /> Counseling Requests</CardTitle>
                                    <CardDescription>A history of all counseling requests made by the student.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {counselingRequests.map(req => (
                                        <Card key={req.id} className="bg-muted/50">
                                            <CardHeader className="flex flex-row items-start justify-between gap-4">
                                            <div>
                                                <CardTitle className="text-xl">Request from {format(new Date(req.requestedAt), "PPP")}</CardTitle>
                                                <CardDescription className="pt-2">Sent at {format(new Date(req.requestedAt), "p")}</CardDescription>
                                            </div>
                                            <Badge variant={req.status === 'Received' ? 'secondary' : req.status === 'Completed' ? 'default' : 'destructive'}>{req.status}</Badge>
                                            </CardHeader>
                                            <CardContent>
                                                <p className="text-sm text-muted-foreground whitespace-pre-wrap p-4 bg-background rounded-md">
                                                    {req.message}
                                                </p>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </CardContent>
                            </Card>
                           )}
                    </div>
                )}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
