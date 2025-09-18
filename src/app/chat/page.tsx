
"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Send, User, Lock } from "lucide-react";
import { subjects as allSubjects, tutorsData } from "@/lib/subjects";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import type { Tutor } from "@/lib/subjects";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { tutorChat } from "@/ai/flows/tutorChatFlow";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  sender: 'user' | 'tutor';
  text: string;
}

export default function ChatPage() {
  const router = useRouter();
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [availableTutors, setAvailableTutors] = useState<Tutor[]>([]);
  const [selectedTutor, setSelectedTutor] = useState<Tutor | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
      const userDetailsRaw = localStorage.getItem("userDetails");
      if (userDetailsRaw) {
        const userDetails = JSON.parse(userDetailsRaw);
        const studentStandard = userDetails.standard;
        
        const relevantSubjects = allSubjects.filter(subject => 
          subject.standards.includes(studentStandard) || subject.standards.includes("All")
        ).map(s => s.category);
        
        const tutorNames = new Set<string>();
        tutorsData.forEach(tutor => {
          if(tutor.subjects.some(subj => relevantSubjects.includes(subj))) {
              tutorNames.add(tutor.name);
          }
        });
        
        const tutors = tutorsData.filter(tutor => tutorNames.has(tutor.name));
        setAvailableTutors(tutors);
      } else {
        router.push("/signup");
      }
    } else {
        // For public users, show all tutors
        setAvailableTutors(tutorsData);
    }
  }, [router, isLoggedIn]);

  useEffect(() => {
    // Scroll to bottom when new messages are added
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  }, [messages]);

  const handleTutorSelect = (tutorName: string) => {
    const tutor = availableTutors.find(t => t.name === tutorName) || null;
    setSelectedTutor(tutor);
    setMessages([]); // Clear messages when changing tutor
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedTutor) return;

    const userMessage: Message = { sender: 'user', text: newMessage };
    setMessages(prev => [...prev, userMessage]);
    setNewMessage("");
    setIsSending(true);

    try {
        const response = await tutorChat({
            studentMessage: userMessage.text,
            tutorName: selectedTutor.name,
            tutorSubjects: selectedTutor.subjects,
        });
        
        const tutorMessage: Message = { sender: 'tutor', text: response.tutorResponse };
        setMessages(prev => [...prev, tutorMessage]);

    } catch (error) {
        console.error("AI chat failed:", error);
        toast({
            variant: "destructive",
            title: "Message Failed",
            description: "Could not get a response from the tutor. Please try again.",
        });
        // On failure, remove the user's message from chat and put it back in the input
        setMessages(prev => prev.filter(m => m !== userMessage));
        setNewMessage(userMessage.text);
    } finally {
        setIsSending(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
              <div className="flex items-center gap-4 mb-2">
                <Button variant="outline" size="icon" asChild>
                  <Link href="/home">
                    <ArrowLeft />
                    <span className="sr-only">Back to Home</span>
                  </Link>
                </Button>
                <div>
                  <CardTitle className="font-headline">Chat with a Tutor</CardTitle>
                  <CardDescription>Get instant help from our AI-powered tutors.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="tutor-select">Select a Tutor</Label>
                  <Select onValueChange={handleTutorSelect} value={selectedTutor?.name || ""}>
                    <SelectTrigger id="tutor-select">
                      <SelectValue placeholder="Choose a tutor to start a conversation" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableTutors.map(tutor => (
                        <SelectItem key={tutor.name} value={tutor.name}>
                          {tutor.name} ({tutor.subjects.join(', ')})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <Card className="h-[500px] flex flex-col">
                  {selectedTutor ? (
                    <>
                      <CardHeader className="flex flex-row items-center gap-4 p-4 border-b">
                        <Avatar>
                            <AvatarFallback><User/></AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{selectedTutor.name}</p>
                            <p className="text-sm text-muted-foreground">{selectedTutor.subjects.join(', ')}</p>
                        </div>
                      </CardHeader>
                      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                          <div className="space-y-4">
                            {messages.map((message, index) => (
                                <div key={index} className={`flex items-end gap-2 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    {message.sender === 'tutor' && <Avatar className="h-8 w-8"><AvatarFallback><User/></AvatarFallback></Avatar>}
                                    <div className={`rounded-lg px-4 py-2 max-w-sm ${message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                        <p>{message.text}</p>
                                    </div>
                                </div>
                            ))}
                             {isSending && (
                                <div className="flex items-end gap-2 justify-start">
                                    <Avatar className="h-8 w-8"><AvatarFallback><User/></AvatarFallback></Avatar>
                                    <div className="rounded-lg px-4 py-2 max-w-sm bg-muted">
                                        <p className="animate-pulse">Typing...</p>
                                    </div>
                                </div>
                            )}
                          </div>
                      </ScrollArea>
                      <CardFooter className="p-4 border-t">
                        {isLoggedIn ? (
                             <div className="flex gap-2 w-full">
                               <Input 
                                    placeholder="Type your message..." 
                                    value={newMessage}
                                    onChange={e => setNewMessage(e.target.value)}
                                    onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
                                    disabled={isSending}
                                />
                               <Button onClick={handleSendMessage} disabled={isSending || !newMessage.trim()}>
                                   <Send/>
                                   <span className="sr-only">Send</span>
                               </Button>
                            </div>
                        ) : (
                           <div className="w-full text-center text-sm text-muted-foreground p-4 bg-muted/50 rounded-md">
                               <Lock className="inline-block mr-2" />
                                Please <Link href="/" className="underline text-primary">login</Link> or <Link href="/signup" className="underline text-primary">sign up</Link> to chat with a tutor.
                            </div>
                        )}
                      </CardFooter>
                    </>
                  ) : (
                    <div className="flex-1 flex items-center justify-center text-muted-foreground">
                        <p>Please select a tutor to begin chatting.</p>
                    </div>
                  )}
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
