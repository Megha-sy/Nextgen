

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { quizzes, type Quiz, type Question } from "@/lib/quizzes";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Check, X, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { parse, format } from "date-fns";

export default function QuizTakingPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isClient, setIsClient] = useState(false);
  const [isLocked, setIsLocked] = useState(true);

  useEffect(() => {
    setIsClient(true);
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
      router.push("/");
      return;
    }

    const quizId = params.id as string;
    const foundQuiz = quizzes.find(q => q.id === quizId);
    if (foundQuiz) {
      if (foundQuiz.type === 'Written Exam') {
        router.replace(`/quizzes/${quizId}/written`);
        return;
      }
      setQuiz(foundQuiz);
      
      // Check if the quiz is time-locked
      if (foundQuiz.scheduledDate && foundQuiz.scheduledTime) {
        const scheduledDateTime = parse(`${foundQuiz.scheduledDate} ${foundQuiz.scheduledTime}`, 'yyyy-MM-dd HH:mm', new Date());
        if (new Date() < scheduledDateTime) {
          setIsLocked(true);
        } else {
          setIsLocked(false);
        }
      } else {
        setIsLocked(false);
      }

    } else {
      router.push("/quizzes");
    }
  }, [router, params.id]);

  const handleNextQuestion = () => {
    if (!quiz) return;
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleAnswerSelect = (questionId: number, answer: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answer,
    }));
  };
  
  const handleSubmitQuiz = () => {
      if (!quiz) return;
      if (Object.keys(selectedAnswers).length !== quiz.questions.length) {
          toast({
              variant: "destructive",
              title: "Incomplete Quiz",
              description: "Please answer all questions before submitting."
          });
          return;
      }
      // Store answers and navigate to results page
      localStorage.setItem(`quiz-${quiz.id}-answers`, JSON.stringify(selectedAnswers));
      router.push(`/quizzes/${quiz.id}/results`);
  }

  if (!isClient || !quiz) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-background items-center justify-center">
            <p>Loading Quiz...</p>
        </div>
    );
  }

  if (isLocked) {
     const scheduledDateTime = parse(`${quiz.scheduledDate} ${quiz.scheduledTime}`, 'yyyy-MM-dd HH:mm', new Date());
     return (
        <div className="flex min-h-screen w-full flex-col bg-background">
          <Header />
          <main className="flex-1 py-12 md:py-16 flex items-center justify-center">
            <Card className="w-full max-w-lg mx-auto text-center">
                <CardHeader>
                    <CardTitle className="font-headline">{quiz.title}</CardTitle>
                    <CardDescription>{quiz.category}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Clock className="h-16 w-16 mx-auto text-primary" />
                    <h2 className="text-2xl font-semibold">This quiz is not yet available.</h2>
                    <p className="text-muted-foreground">
                        It is scheduled to start on <br />
                        <span className="font-bold text-foreground">{format(scheduledDateTime, "MMMM do, yyyy")}</span> at <span className="font-bold text-foreground">{format(scheduledDateTime, "p")}</span>.
                    </p>
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full" variant="outline">
                        <Link href="/quizzes">Back to Quizzes</Link>
                    </Button>
                </CardFooter>
            </Card>
          </main>
        </div>
     )
  }

  const currentQuestion: Question = quiz.questions[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
              <div className="flex items-center gap-4 mb-4">
                  <Button variant="outline" size="icon" asChild>
                    <Link href="/quizzes">
                        <ArrowLeft />
                        <span className="sr-only">Back to Quizzes</span>
                    </Link>
                </Button>
                <div>
                  <CardTitle className="font-headline">{quiz.title}</CardTitle>
                  <CardDescription>{quiz.type} - {quiz.category}</CardDescription>
                </div>
              </div>
              <Progress value={progressPercentage} className="w-full" />
              <p className="text-sm text-muted-foreground text-center mt-2">Question {currentQuestionIndex + 1} of {quiz.questions.length}</p>
            </CardHeader>
            <CardContent className="space-y-6">
                <h2 className="text-xl font-semibold">{currentQuestion.text}</h2>
                <RadioGroup 
                    value={selectedAnswers[currentQuestion.id] || ""}
                    onValueChange={(value) => handleAnswerSelect(currentQuestion.id, value)}
                    className="space-y-4"
                >
                    {currentQuestion.options?.map((option, index) => (
                        <div key={index} className="flex items-center space-x-2">
                           <RadioGroupItem value={option} id={`option-${index}`} />
                           <Label htmlFor={`option-${index}`} className="text-base cursor-pointer">{option}</Label>
                        </div>
                    ))}
                </RadioGroup>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={handlePrevQuestion} disabled={currentQuestionIndex === 0}>
                    Previous
                </Button>
                {currentQuestionIndex < quiz.questions.length - 1 ? (
                    <Button onClick={handleNextQuestion}>
                        Next
                    </Button>
                ) : (
                    <Button onClick={handleSubmitQuiz} className="bg-green-600 hover:bg-green-700">
                        Submit Quiz
                    </Button>
                )}
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
}

    