

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { quizzes, type Quiz } from "@/lib/quizzes";
import { Home, ClipboardCheck } from "lucide-react";

export default function WrittenResultsPage() {
  const router = useRouter();
  const params = useParams();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const quizId = params.id as string;
    const foundQuiz = quizzes.find(q => q.id === quizId);

    if (foundQuiz) {
      setQuiz(foundQuiz);
      const storedAnswersRaw = localStorage.getItem(`written-exam-${quizId}-answers`);
      if (storedAnswersRaw) {
        const storedAnswers = JSON.parse(storedAnswersRaw);
        setUserAnswers(storedAnswers);
        
        const completedQuizzesRaw = localStorage.getItem('completedQuizzes');
        const completedQuizzes = completedQuizzesRaw ? JSON.parse(completedQuizzesRaw) : {};
        
        // For written exams, we can't auto-grade. We just mark it as completed.
        const newResult = {
            score: 'Pending', // Or some other indicator
            totalQuestions: foundQuiz.questions.length,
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

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16 flex items-center justify-center">
        <div className="container px-4 md:px-6">
          <Card className="w-full max-w-2xl mx-auto border-2 border-primary">
            <CardHeader className="text-center space-y-4">
              <ClipboardCheck className="h-12 w-12 mx-auto text-primary" />
              <CardTitle className="font-headline text-4xl">Exam Submitted!</CardTitle>
              <CardDescription className="text-base">
                You have successfully submitted the {quiz.title}.<br/> Your answers will be reviewed by a tutor shortly.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4 text-center">Your Submitted Answers</h3>
                <div className="space-y-4 max-h-60 overflow-y-auto pr-4 bg-muted/50 rounded-lg p-4">
                  {quiz.questions.map((q, index) => (
                    <div key={q.id}>
                      <p className="font-medium">{index + 1}. {q.text}</p>
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap pl-4 pt-2">
                        {userAnswers[q.id] || "Not Answered"}
                      </p>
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
                   <Link href="/home"><Home className="mr-2"/> Go to Homepage</Link>
                 </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
