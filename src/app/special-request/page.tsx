
"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Send, Clock, Book, User, Lock } from "lucide-react";
import { subjects, tutorsData } from "@/lib/subjects";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Separator } from "@/components/ui/separator";

const allSubjects = Array.from(new Set(subjects.map(subject => subject.category)));

interface SpecialRequest {
  id: number;
  subject: string;
  tutor: string;
  topic: string;
  status: 'Pending' | 'Approved' | 'Declined';
  requestedAt: string;
}

export default function SpecialRequestPage() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedTutor, setSelectedTutor] = useState<string>("");
  const [topic, setTopic] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestHistory, setRequestHistory] = useState<SpecialRequest[]>([]);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
        const storedRequests = localStorage.getItem("specialRequests");
        if (storedRequests) {
            setRequestHistory(JSON.parse(storedRequests));
        }
    }
  }, [router]);

  useEffect(() => {
    if (isLoggedIn && requestHistory.length > 0) {
        localStorage.setItem("specialRequests", JSON.stringify(requestHistory));
    }
  }, [requestHistory, isLoggedIn]);


  const availableTutors = useMemo(() => {
    if (!selectedSubject) return [];
    return tutorsData.filter(tutor => tutor.subjects.includes(selectedSubject));
  }, [selectedSubject]);

  const handleSubjectChange = (subject: string) => {
    setSelectedSubject(subject);
    setSelectedTutor(""); // Reset tutor selection when subject changes
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubject || !selectedTutor || !topic) {
      toast({
        variant: "destructive",
        title: "Incomplete Form",
        description: "Please select a subject, tutor, and provide a topic.",
      });
      return;
    }

    setIsSubmitting(true);
    
    const newRequest: SpecialRequest = {
        id: Date.now(),
        subject: selectedSubject,
        tutor: selectedTutor,
        topic: topic,
        status: 'Pending',
        requestedAt: new Date().toISOString()
    };

    // Simulate API call
    setTimeout(() => {
      setRequestHistory(prev => [newRequest, ...prev]);
      toast({
        title: "Request Sent!",
        description: `Your request for a special class on "${topic}" has been sent to ${selectedTutor}.`,
      });
      setSelectedSubject("");
      setSelectedTutor("");
      setTopic("");
      setIsSubmitting(false);
    }, 1500);
  };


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
                  <CardTitle className="font-headline text-3xl sm:text-4xl">Special Class Requests</CardTitle>
                  <CardDescription>Request a one-on-one session or view your past requests.</CardDescription>
                </div>
            </div>

            <Card className="w-full max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle className="font-headline">Make a New Request</CardTitle>
                    <CardDescription>Need extra help? Fill out the form below.</CardDescription>
                </CardHeader>
                {isLoggedIn ? (
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="subject-select">Subject</Label>
                            <Select value={selectedSubject} onValueChange={handleSubjectChange}>
                            <SelectTrigger id="subject-select">
                                <SelectValue placeholder="Select a subject" />
                            </SelectTrigger>
                            <SelectContent>
                                {allSubjects.map(subject => (
                                <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                                ))}
                            </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="tutor-select">Tutor</Label>
                            <Select value={selectedTutor} onValueChange={setSelectedTutor} disabled={!selectedSubject}>
                            <SelectTrigger id="tutor-select">
                                <SelectValue placeholder={!selectedSubject ? "Select a subject first" : "Select a tutor"} />
                            </SelectTrigger>
                            <SelectContent>
                                {availableTutors.map(tutor => (
                                <SelectItem key={tutor.name} value={tutor.name}>{tutor.name}</SelectItem>
                                ))}
                            </SelectContent>
                            </Select>
                        </div>
                        </div>

                        <div className="space-y-2">
                        <Label htmlFor="topic-suggestion">Topic Suggestion</Label>
                        <Textarea
                            id="topic-suggestion"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g., 'I need help understanding photosynthesis reactions' or 'Help with solving quadratic equations'."
                            rows={4}
                        />
                        <p className="text-xs text-muted-foreground">
                            Please be as specific as possible with your topic.
                        </p>
                        </div>

                        <Button type="submit" disabled={isSubmitting} className="w-full">
                        <Send className="mr-2" />
                        {isSubmitting ? "Sending Request..." : "Send Request"}
                        </Button>
                    </form>
                  </CardContent>
                ) : (
                    <CardContent className="text-center text-muted-foreground p-8">
                        <Lock className="mx-auto h-12 w-12 mb-4" />
                        <p className="font-semibold">This is a protected feature.</p>
                        <p>Please <Link href="/" className="underline text-primary">login</Link> or <Link href="/signup" className="underline text-primary">create an account</Link> to request a special class.</p>
                    </CardContent>
                )}
            </Card>

            {isLoggedIn && requestHistory.length > 0 && (
                <div className="mt-12">
                    <Separator className="my-8"/>
                    <h2 className="text-2xl font-bold font-headline mb-4 text-center">Your Request History</h2>
                    <div className="space-y-4 max-w-2xl mx-auto">
                        {requestHistory.map(req => (
                            <Card key={req.id}>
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
                    </div>
                </div>
            )}
            
        </div>
      </main>
    </div>
  );
}
