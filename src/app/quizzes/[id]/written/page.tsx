

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { quizzes, type Quiz } from "@/lib/quizzes";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { parse, format } from "date-fns";

export default function WrittenQuizPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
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
    if (foundQuiz && foundQuiz.type === 'Written Exam') {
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

  const handleAnswerChange = (questionId: number, text: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: text,
    }));
  };
  
  const handleSubmitExam = () => {
      if (!quiz) return;
      const answeredQuestions = Object.values(answers).filter(ans => ans.trim() !== "").length;
      if (answeredQuestions !== quiz.questions.length) {
          toast({
              variant: "destructive",
              title: "Incomplete Exam",
              description: "Please answer all questions before submitting."
          });
          return;
      }
      // Store answers and navigate to results page
      localStorage.setItem(`written-exam-${quiz.id}-answers`, JSON.stringify(answers));
      router.push(`/quizzes/${quiz.id}/written-results`);
  }

  if (!isClient || !quiz) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-background items-center justify-center">
            <p>Loading Exam...</p>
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
                    <h2 className="text-2xl font-semibold">This exam is not yet available.</h2>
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


  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <Card className="w-full max-w-3xl mx-auto">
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
            </CardHeader>
            <CardContent className="space-y-8">
                {quiz.questions.map((question, index) => (
                    <div key={question.id} className="space-y-3">
                        <Label htmlFor={`question-${question.id}`} className="text-xl font-semibold">
                           Question {index + 1}: {question.text}
                        </Label>
                        <Textarea 
                            id={`question-${question.id}`}
                            value={answers[question.id] || ""}
                            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                            rows={8}
                            placeholder="Type your answer here..."
                        />
                    </div>
                ))}
            </CardContent>
            <CardFooter className="flex justify-end">
                <Button onClick={handleSubmitExam} className="bg-green-600 hover:bg-green-700">
                    Submit Exam
                </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
}

    