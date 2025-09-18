
"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CalendarDays, Loader2, List, Check, Lock } from "lucide-react";
import { subjects as allSubjects } from "@/lib/subjects";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format, startOfMonth } from "date-fns";
import { generateMonthlyPlan } from "@/ai/flows/monthlyPlanFlow";
import type { Topic } from "@/lib/types";

export default function MonthlyPlanPage() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentStandard, setStudentStandard] = useState<string>("10th"); // Default for public
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedMonth, setSelectedMonth] = useState<Date>(startOfMonth(new Date()));
  const [isGenerating, setIsGenerating] = useState(false);
  const [topics, setTopics] = useState<Topic[]>([]);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
      const storedDetails = localStorage.getItem("userDetails");
      if (storedDetails) {
        const parsedDetails = JSON.parse(storedDetails);
        setStudentStandard(parsedDetails.standard);
      } else {
        router.push("/home");
      }
    }
  }, [router]);

  const availableSubjects = useMemo(() => {
    if (!studentStandard) return [];
    return allSubjects.filter(subject => subject.standards.includes(studentStandard) || subject.standards.includes("All"));
  }, [studentStandard]);

  useEffect(() => {
    if (!selectedSubject || !studentStandard) {
      setTopics([]);
      return;
    }

    const handleGeneratePlan = async () => {
      setIsGenerating(true);
      setTopics([]);

      try {
        const result = await generateMonthlyPlan({
          subject: selectedSubject,
          standard: studentStandard,
          month: format(selectedMonth, "MMMM yyyy"),
        });
        setTopics(result.topics);
      } catch (error) {
        console.error("Failed to generate plan", error);
        toast({
          variant: "destructive",
          title: "Generation Failed",
          description: "Could not generate the study plan. Please try again.",
        });
      } finally {
        setIsGenerating(false);
      }
    };

    handleGeneratePlan();
  }, [selectedSubject, selectedMonth, studentStandard, toast]);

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
              <CardTitle className="font-headline text-3xl sm:text-4xl">Monthly Planner</CardTitle>
              <CardDescription>Generate a list of topics to cover for any subject.</CardDescription>
            </div>
          </div>

          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="font-headline">Create Your Plan</CardTitle>
              <CardDescription>Select a subject and month to automatically generate a list of topics.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div className="space-y-2">
                  <Label htmlFor="subject-select">Subject</Label>
                  <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                    <SelectTrigger id="subject-select">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableSubjects.map(subject => (
                        <SelectItem key={subject.id} value={subject.category}>{subject.category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Month</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarDays className="mr-2 h-4 w-4" />
                        {format(selectedMonth, "MMMM yyyy")}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={selectedMonth}
                        onSelect={(date) => date && setSelectedMonth(startOfMonth(date))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-xl flex items-center gap-2">
                    <List /> Topics to Cover in {format(selectedMonth, "MMMM")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isGenerating ? (
                      <div className="flex justify-center items-center h-40">
                          <Loader2 className="animate-spin mr-2"/>
                          <p className="text-muted-foreground">Generating your topic list...</p>
                      </div>
                  ) : topics.length > 0 ? (
                      <ul className="space-y-3">
                          {topics.map((topic, index) => (
                              <li key={index} className="flex items-start gap-3">
                                  <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                  <span>{topic.topicName}</span>
                              </li>
                          ))}
                      </ul>
                  ) : (
                      <div className="text-center py-10 text-muted-foreground">
                          <p>Your topic list will appear here once you select a subject.</p>
                      </div>
                  )}
                </CardContent>
              </Card>
               {!isLoggedIn && (
                    <div className="text-center text-sm text-muted-foreground p-4 bg-muted/50 rounded-md">
                        <Lock className="inline-block mr-2" />
                        Please <Link href="/" className="underline text-primary">login</Link> or <Link href="/signup" className="underline text-primary">sign up</Link> to save your plans.
                    </div>
                )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
