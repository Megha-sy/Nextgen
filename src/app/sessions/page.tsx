
"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { sessions as staticSessions, type LiveSession } from "@/lib/sessions";
import { quizzes as staticQuizzes, type Quiz } from "@/lib/quizzes";
import { ArrowLeft, Star, UserCheck, XCircle, Book } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GoogleMeetIcon } from "@/components/icons";
import { isToday, isPast, isFuture, parse } from "date-fns";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { PurchasedSubjectInfo } from "@/app/subjects/page";
import { subjects as allSubjectsData } from "@/lib/subjects";


type ScheduleItem = (LiveSession & { scheduleType: 'session' }) | (Quiz & { scheduleType: 'exam' });


export default function SessionsPage() {
  const router = useRouter();
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [isParent, setIsParent] = useState(false);
  const [joinedSessions, setJoinedSessions] = useState<Record<number, boolean>>({});
  const [hasPurchasedSubjects, setHasPurchasedSubjects] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
      router.push("/");
      return;
    }
    if(localStorage.getItem("parentName")){
        setIsParent(true);
    }
    
    // Determine purchased subject categories
    const purchasedInfoRaw = localStorage.getItem('purchasedSubjects');
    const purchasedInfo: PurchasedSubjectInfo[] = purchasedInfoRaw ? JSON.parse(purchasedInfoRaw) : [];
    setHasPurchasedSubjects(purchasedInfo.length > 0);
    
    let filteredSchedule: ScheduleItem[] = [];

    if (purchasedInfo.length > 0) {
        const purchasedSubjectIds = new Set(purchasedInfo.map(p => p.id));
        const purchasedCategories = new Set(
            allSubjectsData
                .filter(subject => purchasedSubjectIds.has(subject.id))
                .map(subject => subject.category)
        );

        const sessionsWithType: (LiveSession & {scheduleType: 'session'})[] = staticSessions
            .filter(s => purchasedCategories.has(s.category))
            .map(s => ({...s, scheduleType: 'session'}));
        
        const scheduledQuizzes: (Quiz & {scheduleType: 'exam'})[] = staticQuizzes
        .filter(q => q.scheduledDate && q.scheduledTime)
        .filter(q => purchasedCategories.has(q.category))
        .map(q => ({...q, scheduleType: 'exam'}));

        filteredSchedule = [...sessionsWithType, ...scheduledQuizzes];
    }
    
    setSchedule(filteredSchedule);

    const storedJoined = localStorage.getItem("joinedSessions");
    if (storedJoined) {
        try {
            setJoinedSessions(JSON.parse(storedJoined));
        } catch (e) {
            setJoinedSessions({});
        }
    }
  }, [router]);

  const handleJoinSession = (sessionId: number) => {
    const updatedJoined = { ...joinedSessions, [sessionId]: true };
    setJoinedSessions(updatedJoined);
    localStorage.setItem("joinedSessions", JSON.stringify(updatedJoined));
  };


  const getSessionStatus = (session: LiveSession): { status: 'live' | 'today' | 'upcoming' | 'past', label: string } => {
    const now = new Date();
    const sessionStartDateTime = parse(`${session.date} ${session.startTime}`, 'yyyy-MM-dd HH:mm', new Date());
    const sessionEndDateTime = parse(`${session.date} ${session.endTime}`, 'yyyy-MM-dd HH:mm', new Date());
    
    if (isPast(sessionEndDateTime)) {
        return { status: 'past', label: 'Completed' };
    }
    
    if (now >= sessionStartDateTime && now <= sessionEndDateTime) {
        return { status: 'live', label: 'Live' };
    }
    
    if (isToday(sessionStartDateTime) && isFuture(sessionStartDateTime)) {
        return { status: 'today', label: 'Today' };
    }

    return { status: 'upcoming', label: 'Scheduled' };
  }
  
  const sortedSchedule = useMemo(() => {
    return schedule
      .map(item => {
        let date, startTime, status, label;
        if (item.scheduleType === 'session') {
            const { status: s, label: l } = getSessionStatus(item);
            status = s;
            label = l;
            date = item.date;
            startTime = item.startTime;
        } else { // exam
            const scheduledDateTime = parse(`${item.scheduledDate} ${item.scheduledTime}`, 'yyyy-MM-dd HH:mm', new Date());
            if (isPast(scheduledDateTime)) {
                 status = 'past';
                 label = 'Completed';
            } else if (isToday(scheduledDateTime) && isFuture(scheduledDateTime)) {
                status = 'today';
                label = 'Today';
            } else {
                status = 'upcoming';
                label = 'Scheduled';
            }
            date = item.scheduledDate;
            startTime = item.scheduledTime;
        }
        return { ...item, statusInfo: { status, label }, sortDate: parse(`${date} ${startTime}`, 'yyyy-MM-dd HH:mm', new Date()) };
      })
      .filter(item => item.statusInfo.status !== 'past')
      .sort((a, b) => {
          const statusOrder = { live: 1, today: 2, upcoming: 3 };
          if (a.scheduleType === 'session' && b.scheduleType === 'session') {
            const aStatus = statusOrder[a.statusInfo.status as keyof typeof statusOrder];
            const bStatus = statusOrder[b.statusInfo.status as keyof typeof statusOrder];
            if (aStatus !== bStatus) {
                return aStatus - bStatus;
            }
          }
          return a.sortDate.getTime() - b.sortDate.getTime();
      });
  }, [schedule]);


  const studentSessions = sortedSchedule.filter(item => item.scheduleType === 'session') as (LiveSession & { scheduleType: 'session', statusInfo: { status: 'live' | 'today' | 'upcoming' | 'past', label: string } })[];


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
            <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                Upcoming Schedule
            </h1>
            <p className="text-muted-foreground">
                {isParent ? "View your child's scheduled classes and exams for subscribed subjects." : "Join your scheduled live classes for subscribed subjects here."}
            </p>
            </div>
          </div>
          
          {sortedSchedule.length > 0 ? (
            isParent ? (
                <Card>
                    <CardHeader>
                        <CardTitle>Full Schedule</CardTitle>
                        <CardDescription>Here is the schedule of upcoming classes and exams for your child.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Time</TableHead>
                                    <TableHead>Event</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Tutor/Subject</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Attendance</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {sortedSchedule.map((item) => {
                                    const { status, label } = item.statusInfo;
                                    const dateStr = item.scheduleType === 'session' ? item.date : item.scheduledDate!;
                                    const timeStr = item.scheduleType === 'session' ? `${item.startTime} - ${item.endTime}` : item.scheduledTime!;
                                    const eventDate = parse(dateStr, 'yyyy-MM-dd', new Date());
                                    const formattedDate = eventDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
                                    
                                    return (
                                        <TableRow key={`${item.scheduleType}-${item.id}`}>
                                            <TableCell className="font-medium">{formattedDate}</TableCell>
                                            <TableCell>{timeStr}</TableCell>
                                            <TableCell>{item.title}</TableCell>
                                            <TableCell>
                                                <Badge variant={item.scheduleType === 'session' ? 'default' : 'destructive'}>
                                                    {item.scheduleType === 'session' ? 'Live Class' : item.type}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{item.scheduleType === 'session' ? item.tutor : item.category}</TableCell>
                                            <TableCell>
                                                {status === 'live' && <Badge variant="destructive" className="animate-pulse-red">{label}</Badge>}
                                                {status === 'today' && <Badge variant="secondary">{label}</Badge>}
                                                {status === 'upcoming' && <Badge variant="outline">{label}</Badge>}
                                            </TableCell>
                                            <TableCell className="text-right">
                                               {item.scheduleType === 'session' ? (
                                                 joinedSessions[item.id] ? (
                                                   <Badge className="bg-green-100 text-green-800 border-green-300">
                                                       <UserCheck className="mr-1 h-3.5 w-3.5"/>
                                                       Joined
                                                   </Badge>
                                                 ) : (status === 'upcoming' || status === 'today') ? (
                                                    <Badge variant="outline" className="font-normal">-</Badge>
                                                 ) : (
                                                    <Badge variant="outline" className="border-red-300">
                                                        <XCircle className="mr-1 h-3.5 w-3.5 text-red-500"/>
                                                        Absent
                                                    </Badge>
                                                 )
                                               ) : (
                                                 <Badge variant="outline" className="font-normal">-</Badge>
                                               )}
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {studentSessions.map((session) => {
                    const {status, label} = session.statusInfo;
                    const sessionDate = parse(session.date, 'yyyy-MM-dd', new Date());
                    const formattedDate = sessionDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
                    const isJoined = joinedSessions[session.id];

                    return (
                        <Card key={session.id} className={`flex flex-col`}>
                          <CardHeader>
                            <div className="flex justify-between items-start">
                              <CardTitle className="font-headline">
                                {session.title}
                              </CardTitle>
                              {status === 'live' && (
                                <Badge variant="destructive" className="animate-pulse-red">{label}</Badge>
                              )}
                              {status === 'today' && (
                                 <div className="flex items-center gap-1 text-sm font-semibold text-secondary-foreground">
                                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                                    {label}
                                </div>
                              )}
                              {status === 'upcoming' && (
                                <Badge variant="outline">{label}</Badge>
                              )}
                            </div>
                             <CardDescription>
                                Tutor: <span className="font-medium text-foreground">{session.tutor}</span>
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="flex-grow space-y-2">
                             {isJoined && (
                                <Badge variant="secondary" className="w-fit bg-green-100 text-green-800">
                                  <UserCheck className="mr-1 h-3.5 w-3.5"/>
                                  You have joined this session
                                </Badge>
                             )}
                            <p className="text-sm">
                                <span className="font-semibold">Subject:</span> {session.category}
                            </p>
                            <p className="text-sm">
                                <span className="font-semibold">Date:</span> {formattedDate}
                            </p>
                             <p className="text-sm">
                                <span className="font-semibold">Time:</span> {session.startTime} - {session.endTime}
                            </p>
                          </CardContent>
                          <CardFooter className="mt-auto pt-4">
                            <Button asChild className="w-full" disabled={status === 'upcoming'} onClick={() => handleJoinSession(session.id)}>
                                <a href={session.joinUrl} target="_blank" rel="noopener noreferrer">
                                    <GoogleMeetIcon className="mr-2 h-5 w-5"/>
                                    {isJoined ? 'Rejoin with' : 'Join with'} {session.platform}
                                </a>
                            </Button>
                          </CardFooter>
                        </Card>
                    )
                })}
                </div>
            )
          ) : (
            <div className="text-center py-16 border rounded-lg">
              <h3 className="text-2xl font-semibold">{hasPurchasedSubjects ? "No Upcoming Sessions" : "No Subscriptions Found"}</h3>
              <p className="text-muted-foreground mt-2">
                {hasPurchasedSubjects 
                  ? "There are no live or upcoming sessions scheduled for your subscribed subjects."
                  : "You need to purchase a subject pack to see its schedule."
                }
              </p>
               {!hasPurchasedSubjects && (
                  <Button asChild className="mt-4">
                      <Link href="/subjects">
                          <Book className="mr-2 h-4 w-4" />
                          Browse Subjects
                      </Link>
                  </Button>
               )}
            </div>
          )}
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Next Gen. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
