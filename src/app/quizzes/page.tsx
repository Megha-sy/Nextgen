

"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { quizzes, type Quiz } from "@/lib/quizzes";
import { subjects } from "@/lib/subjects";
import type { PurchasedSubjectInfo } from "@/app/subjects/page";
import { ArrowLeft, BookOpenCheck, Clock, CheckCircle2, Edit, CalendarDays, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format, parse } from 'date-fns';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function QuizzesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [filteredQuizzes, setFilteredQuizzes] = useState<Quiz[]>([]);
  const [completedQuizzes, setCompletedQuizzes] = useState<Record<string, boolean>>({});
  const [pageTitle, setPageTitle] = useState("Quizzes & Written Exams");
  const [purchasedSubjectIds, setPurchasedSubjectIds] = useState<number[]>([]);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
        const completedQuizzesRaw = localStorage.getItem('completedQuizzes');
        if (completedQuizzesRaw) {
            setCompletedQuizzes(JSON.parse(completedQuizzesRaw));
        }

        const purchasedInfoRaw = localStorage.getItem('purchasedSubjects');
        if(purchasedInfoRaw){
          const purchasedInfo: PurchasedSubjectInfo[] = JSON.parse(purchasedInfoRaw);
          setPurchasedSubjectIds(purchasedInfo.map(s => s.id));
        }
    }

    const paramCategory = searchParams.get('category');
    const paramStandard = searchParams.get('standard');

    let studentStandard = paramStandard;
    if (!studentStandard) {
        const storedDetails = localStorage.getItem("userDetails");
        if (storedDetails) {
            const parsedDetails = JSON.parse(storedDetails);
            studentStandard = parsedDetails.standard;
        } else {
            // Default for public users if no standard is passed
            studentStandard = "10th";
        }
    }
    
    if (paramCategory) {
        setPageTitle(`${paramCategory} Quizzes & Written Exams`);
    }

    let relevantQuizzes = quizzes.filter(quiz => quiz.standard === studentStandard);
    
    if (paramCategory && paramCategory !== "All") {
        relevantQuizzes = relevantQuizzes.filter(quiz => quiz.category === paramCategory);
    }

    setFilteredQuizzes(relevantQuizzes);

  }, [router, searchParams, isLoggedIn]);
  
  const quizzesByCategory = useMemo(() => {
    return filteredQuizzes.reduce((acc, quiz) => {
        (acc[quiz.category] = acc[quiz.category] || []).push(quiz);
        return acc;
    }, {} as Record<string, Quiz[]>);
  }, [filteredQuizzes]);

  const getBadgeVariant = (type: Quiz['type']) => {
      switch(type) {
          case 'Written Exam':
              return 'destructive';
          case 'Quiz':
          default:
              return 'secondary';
      }
  }

  const getQuizButton = (quiz: Quiz, isFirstQuiz: boolean) => {
    const isCompleted = completedQuizzes[quiz.id];
    const buttonText = isCompleted ? 'Retake' : (quiz.type === 'Written Exam' ? "Take Exam" : "Start Quiz");
    const pagePath = quiz.type === 'Written Exam' ? `/quizzes/${quiz.id}/written` : `/quizzes/${quiz.id}`;

    if (!isLoggedIn) {
        return (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger className="w-full">
                        <Button className="w-full" disabled>
                            <Lock className="mr-2 h-4 w-4" />
                            {buttonText}
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Please log in to take this test.</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        );
    }
    
    const subjectForQuiz = subjects.find(s => s.category === quiz.category);
    const isSubjectPurchased = subjectForQuiz ? purchasedSubjectIds.includes(subjectForQuiz.id) : false;
    
    // Allow first quiz for unpurchased subjects, lock the rest
    if (!isSubjectPurchased && !isFirstQuiz) {
        return (
             <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger className="w-full">
                        <Button className="w-full" disabled>
                            <Lock className="mr-2 h-4 w-4" />
                            {buttonText}
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Purchase the subject pack to unlock all tests.</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        )
    }

    if(quiz.scheduledDate && quiz.scheduledTime) {
      const scheduledDateTime = parse(`${quiz.scheduledDate} ${quiz.scheduledTime}`, 'yyyy-MM-dd HH:mm', new Date());
      if (new Date() < scheduledDateTime && !isCompleted) {
        return (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger className="w-full">
                         <Button asChild className="w-full" disabled>
                            <Link href={pagePath}>
                                View Details
                            </Link>
                         </Button>
                    </TooltipTrigger>
                     <TooltipContent>
                        <p>This test is locked until the scheduled time.</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        );
      }
    }
    
    return (
        <Button asChild className="w-full">
            <Link href={pagePath}>{buttonText}</Link>
        </Button>
    )
  }


  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" asChild>
                <Link href="/subjects">
                    <ArrowLeft />
                    <span className="sr-only">Back to Subjects</span>
                </Link>
                </Button>
                <div className="space-y-1">
                <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                    {pageTitle}
                </h1>
                <p className="text-muted-foreground">
                    Test your knowledge with our quizzes and written exams.
                </p>
                </div>
            </div>
          </div>
          
          {Object.keys(quizzesByCategory).length > 0 ? (
            Object.entries(quizzesByCategory).map(([category, quizzes]) => (
              <div key={category} className="mb-12">
                  <h2 className="text-2xl font-bold font-headline mb-6">{category}</h2>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {quizzes.map((quiz, index) => {
                      const isCompleted = completedQuizzes[quiz.id];
                      const isFirstQuiz = index === 0;
                      
                      return (
                          <Card key={quiz.id} className="flex flex-col">
                          <CardHeader>
                              <div className="flex justify-between items-start">
                              <CardTitle className="font-headline">
                                  {quiz.title}
                              </CardTitle>
                              <Badge variant={getBadgeVariant(quiz.type)}>{quiz.type}</Badge>
                              </div>
                              <CardDescription>{quiz.category}</CardDescription>
                          </CardHeader>
                          <CardContent className="flex-grow space-y-4">
                              <p className="text-muted-foreground">{quiz.description}</p>
                              <div className="flex items-center text-sm text-muted-foreground gap-4 flex-wrap">
                                 {quiz.type === 'Written Exam' ? (
                                      <div className="flex items-center gap-1">
                                          <Edit className="h-4 w-4" />
                                          <span>{quiz.questions.length} Questions</span>
                                      </div>
                                 ) : (
                                      <div className="flex items-center gap-1">
                                          <BookOpenCheck className="h-4 w-4" />
                                          <span>{quiz.questions.length} Questions</span>
                                      </div>
                                 )}
                                  <div className="flex items-center gap-1">
                                      <Clock className="h-4 w-4" />
                                      <span>{quiz.duration} min</span>
                                  </div>
                              </div>
                              {quiz.scheduledDate && quiz.scheduledTime && (
                                 <div className="flex items-center gap-2 text-sm text-primary font-semibold p-2 bg-primary/10 rounded-md">
                                   <CalendarDays className="h-4 w-4" />
                                   <span>
                                      {format(parse(quiz.scheduledDate, 'yyyy-MM-dd', new Date()), 'dd MMM yyyy')} at {quiz.scheduledTime}
                                   </span>
                                 </div>
                              )}
                          </CardContent>
                          <CardFooter className="flex-col items-stretch mt-auto pt-4 space-y-2">
                              {isCompleted && isLoggedIn ? (
                                  <Badge variant="outline" className="justify-center border-green-500 text-green-600 bg-green-50">
                                      <CheckCircle2 className="mr-2 h-4 w-4"/>
                                      Completed
                                  </Badge>
                              ) : (
                                   <Badge variant="outline" className="justify-center">Not Started</Badge>
                              )}
                              {getQuizButton(quiz, isFirstQuiz)}
                          </CardFooter>
                          </Card>
                      )
                  })}
                  </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 border rounded-lg">
              <h3 className="text-2xl font-semibold">No Quizzes Found</h3>
              <p className="text-muted-foreground mt-2">
                There are currently no quizzes or exams available for the selected filters.
              </p>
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
