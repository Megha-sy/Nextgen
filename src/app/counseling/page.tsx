
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Send, Clock, HeartHandshake, Lock } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Separator } from "@/components/ui/separator";

interface CounselingRequest {
  id: number;
  message: string;
  status: 'Received' | 'In Progress' | 'Completed';
  requestedAt: string;
}

export default function CounselingPage() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestHistory, setRequestHistory] = useState<CounselingRequest[]>([]);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
      const storedRequests = localStorage.getItem("counselingRequests");
      if (storedRequests) {
          setRequestHistory(JSON.parse(storedRequests));
      }
    }
  }, [router]);

  useEffect(() => {
    // Avoid writing to localStorage on initial render if history is empty
    if (isLoggedIn && requestHistory.length > 0) {
        localStorage.setItem("counselingRequests", JSON.stringify(requestHistory));
    }
  }, [requestHistory, isLoggedIn]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      toast({
        variant: "destructive",
        title: "Empty Message",
        description: "Please share a few words before sending your request.",
      });
      return;
    }

    setIsSubmitting(true);
    
    const newRequest: CounselingRequest = {
        id: Date.now(),
        message,
        status: 'Received',
        requestedAt: new Date().toISOString()
    };

    // Simulate API call
    setTimeout(() => {
      setRequestHistory(prev => [newRequest, ...prev]);
      toast({
        title: "Request Sent",
        description: "Thank you for reaching out. Someone will be in touch with you shortly.",
      });
      setMessage("");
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
                  <CardTitle className="font-headline text-3xl sm:text-4xl">Counseling Request</CardTitle>
                  <CardDescription>A safe and confidential space to seek support.</CardDescription>
                </div>
            </div>

            <Card className="w-full max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle className="font-headline">Talk to Someone</CardTitle>
                    <CardDescription>
                        Your well-being is important. If you're facing any challenges or just need to talk, please send us a message. This is a confidential request.
                    </CardDescription>
                </CardHeader>
                {isLoggedIn ? (
                    <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                        <Textarea
                            id="counseling-message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="You can share what's on your mind here. For example: 'I've been feeling very stressed about exams lately and would like to talk to someone.'"
                            rows={6}
                        />
                        <p className="text-xs text-muted-foreground">
                            Our team will review your request and get in touch to schedule a session.
                        </p>
                        </div>

                        <Button type="submit" disabled={isSubmitting} className="w-full">
                        <Send className="mr-2" />
                        {isSubmitting ? "Sending..." : "Send Confidential Request"}
                        </Button>
                    </form>
                    </CardContent>
                ) : (
                    <CardContent className="text-center text-muted-foreground p-8">
                        <Lock className="mx-auto h-12 w-12 mb-4" />
                        <p className="font-semibold">This is a protected feature.</p>
                        <p>Please <Link href="/" className="underline text-primary">login</Link> or <Link href="/signup" className="underline text-primary">create an account</Link> to send a counseling request.</p>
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
                                     <CardTitle className="text-xl">Request from {format(new Date(req.requestedAt), "PPP")}</CardTitle>
                                     <CardDescription className="pt-2">Sent at {format(new Date(req.requestedAt), "p")}</CardDescription>
                                   </div>
                                   <Badge variant={req.status === 'Received' ? 'secondary' : req.status === 'Completed' ? 'default' : 'destructive'}>{req.status}</Badge>
                                </CardHeader>
                                 <CardContent>
                                    <p className="text-sm text-muted-foreground whitespace-pre-wrap p-4 bg-muted/50 rounded-md">
                                        {req.message}
                                    </p>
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
