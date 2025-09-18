
"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { courses, type Course, tutorsData, type Tutor } from "@/lib/courses";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, User, BookCheck, BookText, Calculator, FlaskConical } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { PaymentDialog } from "@/components/payment-dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const allStandards = [
    "LKG", "UKG", "1st", "2nd", "3rd", "4th", "5th", "6th",
    "7th", "8th", "9th", "10th", "11th", "12th"
];

const allCategories = Array.from(new Set(courses.map(course => course.category)));

export default function CoursesPage() {
  const router = useRouter();
  const [isParent, setIsParent] = useState(false);
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>("All");
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
      router.push("/");
      return;
    }
    
    if (localStorage.getItem("parentName")) {
        setIsParent(true);
    }

    const storedDetails = localStorage.getItem("userDetails");
    if (storedDetails) {
      const parsedDetails = JSON.parse(storedDetails);
      setSelectedStandard(parsedDetails.standard);
    } else {
      router.push("/home");
    }
  }, [router]);

  useEffect(() => {
    let relevantCourses = courses;

    if (selectedStandard) {
        relevantCourses = relevantCourses.filter(course => course.standards.includes(selectedStandard) || course.standards.includes("All"));
    }
    
    if (selectedCategory && selectedCategory !== "All") {
        relevantCourses = relevantCourses.filter(course => course.category === selectedCategory);
    }

    setFilteredCourses(relevantCourses);

  }, [selectedStandard, selectedCategory]);
  
  const tutorsBySubject = useMemo(() => {
    const subjects: Record<string, Tutor[]> = {};
    tutorsData.forEach(tutor => {
      tutor.subjects.forEach(subject => {
        if (!subjects[subject]) {
          subjects[subject] = [];
        }
        if (!subjects[subject].find(t => t.name === tutor.name)) {
            subjects[subject].push(tutor);
        }
      });
    });
    return subjects;
  }, []);

  const subjectIcons: Record<string, React.ReactNode> = {
    "Language Arts": <BookText className="w-6 h-6 text-primary" />,
    "Mathematics": <Calculator className="w-6 h-6 text-primary" />,
    "Science": <FlaskConical className="w-6 h-6 text-primary" />,
    "Creative Arts": <User className="w-6 h-6 text-primary" />,
    "Social Studies": <User className="w-6 h-6 text-primary" />,
    "Technology": <User className="w-6 h-6 text-primary" />,
  };


  const handlePurchaseClick = (course: Course) => {
    setSelectedCourse(course);
    setIsPaymentDialogOpen(true);
  };
  
  const handleDialogClose = () => {
    setIsPaymentDialogOpen(false);
    setSelectedCourse(null);
  }

  return (
    <>
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/home">
                        <ArrowLeft/>
                        <span className="sr-only">Back to Home</span>
                    </Link>
                </Button>
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                    Available Courses
                    </h1>
                    <p className="text-muted-foreground">
                        Browse our wide range of courses.
                    </p>
                </div>
            </div>
             <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-4">
                <div className="w-full sm:w-auto">
                    <Label htmlFor="standard-select">Select Standard</Label>
                    <Select value={selectedStandard || ""} onValueChange={setSelectedStandard}>
                        <SelectTrigger id="standard-select" className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Select a standard" />
                        </SelectTrigger>
                        <SelectContent>
                            {allStandards.map(standard => (
                                <SelectItem key={standard} value={standard}>{standard.includes("th") ? `${standard} Standard` : standard}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="w-full sm:w-auto">
                    <Label htmlFor="category-select">Select Category</Label>
                    <Select value={selectedCategory || "All"} onValueChange={setSelectedCategory}>
                        <SelectTrigger id="category-select" className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                             <SelectItem value="All">All Categories</SelectItem>
                            {allCategories.map(category => (
                                <SelectItem key={category} value={category}>{category}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
          </div>
          
          {filteredCourses.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => (
                <Card key={course.id} className="flex flex-col">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                        <CardTitle className="font-headline">{course.title}</CardTitle>
                        <Badge variant="secondary">{course.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-4">
                     <p className="text-muted-foreground">{course.description}</p>
                     <div className="flex items-start gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4 mt-1 flex-shrink-0" />
                        <div>
                            <span className="font-medium text-foreground">Tutors:</span>
                            <span className="ml-1">{course.tutors.join(', ')}</span>
                        </div>
                     </div>
                  </CardContent>
                  <CardFooter className="flex flex-col items-stretch gap-2 mt-auto pt-4">
                     <Button onClick={() => handlePurchaseClick(course)}>
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Purchase Course Pack
                     </Button>
                    {!isParent && (
                        <Button asChild variant="outline" className="w-full">
                          <Link href={`/quizzes?category=${encodeURIComponent(course.category)}&standard=${selectedStandard || ''}`}>
                            <BookCheck className="mr-2 h-4 w-4"/>
                            View Quizzes & Exams
                          </Link>
                        </Button>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No courses available for the selected filters. Please try a different selection.</p>
            </div>
          )}

          <section className="w-full py-12 md:py-24">
            <div className="container px-0">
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
    {selectedCourse && (
        <PaymentDialog 
            isOpen={isPaymentDialogOpen} 
            onClose={handleDialogClose}
            course={selectedCourse}
        />
    )}
    </>
  );
}

    
