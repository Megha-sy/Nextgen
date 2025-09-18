
"use client"
import { Header } from "@/components/header";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { tutorsData, type Tutor } from "@/lib/subjects";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, BookText, Calculator, FlaskConical, Award, ClipboardCheck, UserCheck, Video, Laptop, Globe, Atom, Dna } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Home() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isParent, setIsParent] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
    const parent = localStorage.getItem("parentName");
    if(parent){
      setIsParent(true);
    }
  }, []);

  const tutorsBySubject = useMemo(() => {
    const subjects: Record<string, Tutor[]> = {};
    tutorsData.forEach(tutor => {
      tutor.subjects.forEach(subject => {
        if (!subjects[subject]) {
          subjects[subject] = [];
        }
        // Avoid adding duplicate tutors to the same subject list
        if (!subjects[subject].find(t => t.name === tutor.name)) {
            subjects[subject].push(tutor);
        }
      });
    });
    return subjects;
  }, []);

  const subjectIcons: Record<string, React.ReactNode> = {
    "English": <BookText className="w-6 h-6 text-primary" />,
    "Hindi": <BookText className="w-6 h-6 text-primary" />,
    "Maths": <Calculator className="w-6 h-6 text-primary" />,
    "Physics": <Atom className="w-6 h-6 text-primary" />,
    "Chemistry": <FlaskConical className="w-6 h-6 text-primary" />,
    "Biology": <Dna className="w-6 h-6 text-primary" />,
    "Social": <Globe className="w-6 h-6 text-primary" />,
  };


  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-40 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-4">
                  <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    {isParent ? "Support Your Child's Learning Journey" : "Unlock Your Potential with Personalized Tutoring"}
                  </h1>
                  <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
                    {isParent 
                      ? "Monitor progress, view schedules, and manage subscriptions to provide the best academic support for your child." 
                      : "Next Gen provides one-on-one online tutoring to help students excel academically. Get matched with the perfect tutor for your learning style and goals."
                    }
                  </p>
                </div>
                 <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/subjects">
                      Browse Subjects
                    </Link>
                  </Button>
                  {isParent ? (
                     <Button asChild size="lg" variant="outline">
                        <Link href="/progress">
                         View Progress Report
                        </Link>
                    </Button>
                  ) : (
                    <Button asChild size="lg" variant="outline">
                      <Link href="/resources">
                        View Resources
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                 <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Meet Our Expert Tutors</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Our dedicated tutors are experts in their fields, committed to helping you succeed.
                        </p>
                    </div>
                </div>
                <div className="max-w-4xl mx-auto">
                   <Accordion type="single" collapsible className="w-full">
                        {Object.entries(tutorsBySubject).map(([subject, tutors]) => (
                            <AccordionItem value={subject} key={subject}>
                                <AccordionTrigger className="text-2xl font-headline hover:no-underline">
                                    <div className="flex items-center gap-4">
                                        {subjectIcons[subject] || <User className="w-6 h-6 text-primary" />}
                                        {subject}
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="grid gap-4 md:grid-cols-2 pt-4">
                                        {tutors.map((tutor: Tutor) => (
                                          <TooltipProvider key={tutor.name}>
                                            <Tooltip>
                                              <TooltipTrigger asChild>
                                                <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
                                                    <CardHeader className="flex flex-row items-center gap-4">
                                                        <div className="grid place-items-center bg-muted rounded-full size-12">
                                                        <User className="w-6 h-6 text-muted-foreground" />
                                                        </div>
                                                        <div>
                                                            <CardTitle className="text-xl font-bold">{tutor.name}</CardTitle>
                                                        </div>
                                                    </CardHeader>
                                                </Card>
                                              </TooltipTrigger>
                                              <TooltipContent className="max-w-xs space-y-2 p-4">
                                                <div>
                                                  <p className="font-bold">Qualification</p>
                                                  <p className="text-sm text-muted-foreground">{tutor.qualification}</p>
                                                </div>
                                                <div>
                                                  <p className="font-bold">Experience</p>
                                                  <p className="text-sm text-muted-foreground">{tutor.experience}</p>
                                                </div>
                                                <div>
                                                    <p className="font-bold">Teaches</p>
                                                     <div className="text-sm text-muted-foreground flex flex-wrap gap-x-2">
                                                        {tutor.subjects.map((subj, index) => (
                                                            <Link key={subj} href={`/subjects?category=${encodeURIComponent(subj)}`} className="underline hover:text-primary">
                                                                {subj}{index < tutor.subjects.length - 1 ? ',' : ''}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                              </TooltipContent>
                                            </Tooltip>
                                          </TooltipProvider>
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                   </Accordion>
                </div>
            </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Why Choose Next Gen?</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We provide a comprehensive learning ecosystem designed for student success.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
              <Card className="text-center h-full flex flex-col">
                <CardHeader className="items-center">
                   <div className="grid place-items-center bg-primary/10 rounded-full size-12 mb-2">
                     <UserCheck className="w-6 h-6 text-primary" />
                   </div>
                  <CardTitle className="font-headline text-2xl">Personalized Provisions</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">Tailored learning paths, special class requests, and a personal study planner to match each student's unique needs.</p>
                </CardContent>
              </Card>
               <Card className="text-center h-full flex flex-col">
                <CardHeader className="items-center">
                   <div className="grid place-items-center bg-primary/10 rounded-full size-12 mb-2">
                     <Award className="w-6 h-6 text-primary" />
                   </div>
                  <CardTitle className="font-headline text-2xl">Highly Skilled Tutors</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">Learn from a diverse team of experienced educators and subject matter experts dedicated to your growth.</p>
                </CardContent>
              </Card>
               <Card className="text-center h-full flex flex-col">
                <CardHeader className="items-center">
                   <div className="grid place-items-center bg-primary/10 rounded-full size-12 mb-2">
                     <ClipboardCheck className="w-6 h-6 text-primary" />
                   </div>
                  <CardTitle className="font-headline text-2xl">Assessment & Progress</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">Track your performance with regular quizzes, exams, and a detailed progress report to see how far you've come.</p>
                </CardContent>
              </Card>
              <Card className="text-center h-full flex flex-col">
                <CardHeader className="items-center">
                   <div className="grid place-items-center bg-primary/10 rounded-full size-12 mb-2">
                     <Video className="w-6 h-6 text-primary" />
                   </div>
                  <CardTitle className="font-headline text-2xl">Flexible Learning</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">Access a library of pre-recorded videos and notes to learn at your own pace, anytime, anywhere.</p>
                </CardContent>
              </Card>
              <Card className="text-center h-full flex flex-col">
                <CardHeader className="items-center">
                   <div className="grid place-items-center bg-primary/10 rounded-full size-12 mb-2">
                     <Laptop className="w-6 h-6 text-primary" />
                   </div>
                  <CardTitle className="font-headline text-2xl">Interactive Live Sessions</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">Engage with tutors in real-time through live doubt-clearing sessions, workshops, and problem-solving classes.</p>
                </CardContent>
              </Card>
               <Card className="text-center h-full flex flex-col">
                <CardHeader className="items-center">
                   <div className="grid place-items-center bg-primary/10 rounded-full size-12 mb-2">
                     <BookText className="w-6 h-6 text-primary" />
                   </div>
                  <CardTitle className="font-headline text-2xl">Rich Content Library</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">Explore a vast collection of study materials, including notes, videos, quizzes, and exams for comprehensive learning.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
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
    
