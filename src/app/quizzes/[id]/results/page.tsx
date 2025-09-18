

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { quizzes, type Quiz } from "@/lib/quizzes";
import { CheckCircle2, Home, XCircle } from "lucide-react";

export default function QuizResultsPage() {
  const router = useRouter();
  const params = useParams();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const quizId = params.id as string;
    const foundQuiz = quizzes.find(q => q.id === quizId);

    if (foundQuiz) {
      setQuiz(foundQuiz);
      const storedAnswersRaw = localStorage.getItem(`quiz-${quizId}-answers`);
      if (storedAnswersRaw) {
        const storedAnswers = JSON.parse(storedAnswersRaw);
        setUserAnswers(storedAnswers);
        
        let correctAnswers = 0;
        foundQuiz.questions.forEach(q => {
          if (storedAnswers[q.id] === q.correctAnswer) {
            correctAnswers++;
          }
        });
        
        setScore(correctAnswers);
        const numTotalQuestions = foundQuiz.questions.length;
        setTotalQuestions(numTotalQuestions);
        
        // Mark quiz as completed with details
        const completedQuizzesRaw = localStorage.getItem('completedQuizzes');
        const completedQuizzes = completedQuizzesRaw ? JSON.parse(completedQuizzesRaw) : {};
        
        const newResult = {
            score: correctAnswers,
            totalQuestions: numTotalQuestions,
            completedAt: new Date().toISOString()
        };

        if (!completedQuizzes[quizId]) {
            completedQuizzes[quizId] = [];
        }
        
        completedQuizzes[quizId].push(newResult);
        localStorage.setItem('completedQuizzes', JSON.stringify(completedQuizzes));
      }
    } else {
      router.push("/quizzes");
    }
  }, [router, params.id]);

  if (!isClient || !quiz) {
    return <div className="flex items-center justify-center min-h-screen">Loading results...</div>;
  }

  const scorePercentage = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;
  const passed = scorePercentage >= 50;

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16 flex items-center justify-center">
        <div className="container px-4 md:px-6">
          <Card className={`w-full max-w-2xl mx-auto border-2 ${passed ? 'border-green-500' : 'border-red-500'}`}>
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-4xl">{passed ? "Congratulations!" : "Keep Practicing!"}</CardTitle>
              <CardDescription>You have completed the {quiz.title}.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <p className="text-lg text-muted-foreground">Your Score</p>
                <p className="text-6xl font-bold">{score} <span className="text-3xl text-muted-foreground">/ {totalQuestions}</span></p>
                <p className={`text-2xl font-semibold ${passed ? 'text-green-600' : 'text-red-600'}`}>
                  ({scorePercentage.toFixed(2)}%)
                </p>
              </div>
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4 text-center">Review Your Answers</h3>
                <div className="space-y-4 max-h-60 overflow-y-auto pr-4">
                  {quiz.questions.map((q, index) => (
                    <div key={q.id} className="p-3 rounded-lg bg-muted/50">
                      <p className="font-medium">{index + 1}. {q.text}</p>
                      <div className="flex items-center gap-2 mt-2 text-sm">
                        {userAnswers[q.id] === q.correctAnswer ? (
                          <CheckCircle2 className="text-green-500 h-5 w-5" />
                        ) : (
                          <XCircle className="text-red-500 h-5 w-5" />
                        )}
                        <span>Your answer: <span className="font-semibold">{userAnswers[q.id] || "Not Answered"}</span></span>
                      </div>
                       {userAnswers[q.id] !== q.correctAnswer && (
                           <div className="flex items-center gap-2 mt-1 text-sm text-green-600">
                               <CheckCircle2 className="h-5 w-5" />
                               <span>Correct answer: <span className="font-semibold">{q.correctAnswer}</span></span>
                           </div>
                       )}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardContent className="flex flex-col sm:flex-row gap-2 justify-center">
                 <Button asChild>
                   <Link href="/quizzes">Take Another Quiz</Link>
                 </Button>
                 <Button asChild variant="outline">
                   <Link href="/home"><Home /> Go to Homepage</Link>
                 </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
