
"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { subjects, type Subject } from "@/lib/subjects";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, User, BookCheck, Lock, CalendarClock } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { PaymentDialog } from "@/components/payment-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { addMonths, format, isAfter, parseISO } from "date-fns";
import type { PurchasedSubjectInfo } from "@/lib/types";

const allCategories = Array.from(new Set(subjects.map(subject => subject.category)));
const allStandards = [
    "LKG", "UKG", "1st", "2nd", "3rd", "4th", "5th", "6th",
    "7th", "8th", "9th", "10th", "11th", "12th"
];

const advancedCategories = ["Humanities", "Commerce", "Computer Science"];

export default function SubjectsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isParent, setIsParent] = useState(false);
  const [selectedStandard, setSelectedStandard] = useState<string>("10th"); // Default for public users
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [filteredSubjects, setFilteredSubjects] = useState<Subject[]>([]);
  const [availableCategories, setAvailableCategories] = useState<string[]>(allCategories);
  const [purchasedSubjectsInfo, setPurchasedSubjectsInfo] = useState<PurchasedSubjectInfo[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [studentStandardDisplay, setStudentStandardDisplay] = useState<string>("");
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
    
    if (localStorage.getItem("parentName")) {
        setIsParent(true);
    }
    
    const paramCategory = searchParams.get('category');
    if (paramCategory) {
        setSelectedCategory(paramCategory);
    }

    if (loggedIn) {
        const storedDetails = localStorage.getItem("userDetails");
        if (storedDetails) {
            const parsedDetails = JSON.parse(storedDetails);
            setSelectedStandard(parsedDetails.standard);
            const standardText = parsedDetails.standard.includes("th") || parsedDetails.standard.includes("st") || parsedDetails.standard.includes("nd") || parsedDetails.standard.includes("rd")
                ? `${parsedDetails.standard} Standard`
                : parsedDetails.standard;
            setStudentStandardDisplay(standardText);
        } else {
            router.push("/home");
        }
        
        refreshPurchasedSubjects();

    } else {
        // For public users
        const standardText = selectedStandard.includes("th") || selectedStandard.includes("st") || selectedStandard.includes("nd") || selectedStandard.includes("rd")
            ? `${selectedStandard} Standard`
            : selectedStandard;
        setStudentStandardDisplay(standardText);
    }
  }, [router, searchParams]);

  useEffect(() => {
    let relevantSubjects = subjects;
    const isAdvancedStandard = selectedStandard.startsWith("11th") || selectedStandard.startsWith("12th");

    if (!isAdvancedStandard) {
        relevantSubjects = relevantSubjects.filter(subject => !advancedCategories.includes(subject.category));
        setAvailableCategories(allCategories.filter(cat => !advancedCategories.includes(cat)));
    } else {
        setAvailableCategories(allCategories);
    }

    if (selectedStandard) {
        relevantSubjects = relevantSubjects.filter(subject => subject.standards.includes(selectedStandard) || subject.standards.includes("All"));
    }
    
    if (selectedCategory && selectedCategory !== "All") {
        relevantSubjects = relevantSubjects.filter(subject => subject.category === selectedCategory);
    }

    setFilteredSubjects(relevantSubjects);

  }, [selectedStandard, selectedCategory]);

  useEffect(() => {
    // When URL parameter for category is present, switch to "all" tab
    if(searchParams.get('category')) {
      setActiveTab("all");
    }
  }, [searchParams])
  
  const refreshPurchasedSubjects = () => {
    const purchasedInfoRaw = localStorage.getItem('purchasedSubjects');
    if (purchasedInfoRaw) {
        try {
            const purchasedInfo = JSON.parse(purchasedInfoRaw);
            setPurchasedSubjectsInfo(purchasedInfo);
        } catch (error) {
            console.error("Failed to parse purchased subjects from localStorage", error);
            setPurchasedSubjectsInfo([]);
        }
    }
  }
  
  const handlePurchaseClick = (subject: Subject) => {
    setSelectedSubject(subject);
    setIsPaymentDialogOpen(true);
  };
  
  const handleDialogClose = (wasPurchaseMade?: boolean) => {
    if (wasPurchaseMade) {
        refreshPurchasedSubjects();
    }
    setIsPaymentDialogOpen(false);
    setSelectedSubject(null);
  }

  const PurchaseButton = ({subject}: {subject: Subject}) => {
    if(!isLoggedIn) {
        return (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger className="w-full">
                        <Button className="w-full" disabled>
                             <Lock className="mr-2 h-4 w-4" />
                            Purchase Subject Pack
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Please log in to make a purchase.</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        )
    }
    
    const purchaseInfo = purchasedSubjectsInfo.find(ps => ps.id === subject.id);
    const hasBeenPurchased = !!purchaseInfo;

    if (hasBeenPurchased) {
        return (
            <Button onClick={() => handlePurchaseClick(subject)} className="w-full">
                <CalendarClock className="mr-2 h-4 w-4" />
                Renew Subscription
            </Button>
        )
    }

    return (
        <Button onClick={() => handlePurchaseClick(subject)} className="w-full">
            <ShoppingCart className="mr-2 h-4 w-4" />
            Purchase Subject Pack
        </Button>
    )
  }
  
  const purchasedSubjectIds = useMemo(() => purchasedSubjectsInfo.map(p => p.id), [purchasedSubjectsInfo]);
  const purchasedSubjectsList = useMemo(() => subjects.filter(s => purchasedSubjectIds.includes(s.id)), [subjects, purchasedSubjectIds]);
  
  const SubjectGrid = ({subjectList}: {subjectList: Subject[]}) => {
    
    if (subjectList.length === 0) {
       return (
            <div className="text-center py-16 border rounded-lg">
              <p className="text-muted-foreground">No subjects found for the selected filters.</p>
            </div>
        )
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {subjectList.map((subject) => {
                const purchaseInfo = purchasedSubjectsInfo.find(p => p.id === subject.id);
                const expiryDate = (purchaseInfo && purchaseInfo.expiryDate) ? parseISO(purchaseInfo.expiryDate) : null;
                const isActive = expiryDate ? isAfter(expiryDate, new Date()) : false;

                return (
                    <Card key={subject.id} className="flex flex-col">
                        <CardHeader>
                        <div className="flex justify-between items-start">
                            <CardTitle className="font-headline">{subject.title}</CardTitle>
                            <Badge variant="secondary">{subject.category}</Badge>
                        </div>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-4">
                            <p className="text-muted-foreground">{subject.description}</p>
                            
                            <div className="space-y-2">
                                {purchaseInfo?.tutor ? (
                                    <div>
                                        <Label className="text-sm">Your Tutor</Label>
                                        <div className="flex items-center gap-2 p-2 mt-2 border rounded-md bg-muted/50">
                                            <User className="h-4 w-4 text-muted-foreground" />
                                            <span className="font-medium text-foreground">{purchaseInfo.tutor}</span>
                                        </div>
                                    </div>
                                ) : (
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="View available tutors" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {subject.tutors.map(tutor => (
                                                <SelectItem key={tutor} value={tutor}>
                                                    {tutor}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            </div>

                        </CardContent>
                        <CardFooter className="flex flex-col items-stretch gap-2 mt-auto pt-4">
                        {isLoggedIn && purchaseInfo && expiryDate && (
                            <div className="text-xs text-muted-foreground border rounded-md p-2 w-full space-y-1">
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-foreground">Subscription Status</span>
                                    <Badge variant={isActive ? 'default' : 'destructive'} className={isActive ? "bg-green-100 text-green-800" : ""}>{isActive ? 'Active' : 'Expired'}</Badge>
                                </div>
                                <div className="flex items-center gap-2">
                                <CalendarClock className="h-4 w-4" />
                                <span>Expires on: {format(expiryDate, "dd MMM yyyy")}</span>
                                </div>
                            </div>
                        )}
                        <PurchaseButton subject={subject} />
                        {!isParent && (
                            <Button asChild variant="outline" className="w-full">
                                <Link href={`/quizzes?category=${encodeURIComponent(subject.category)}&standard=${selectedStandard || ''}`}>
                                <BookCheck className="mr-2 h-4 w-4"/>
                                View Quizzes & Exams
                                </Link>
                            </Button>
                        )}
                        </CardFooter>
                    </Card>
                )
            })}
        </div>
    )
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
                        Available Subjects
                    </h1>
                    <p className="text-muted-foreground">
                        {isLoggedIn ? `Showing subjects for ${studentStandardDisplay}` : `Browse subjects for ${studentStandardDisplay}`}
                    </p>
                 </div>
            </div>
             <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-4">
                 {!isLoggedIn && (
                    <div className="w-full sm:w-auto">
                        <Label htmlFor="standard-select" className="sr-only">Select Standard</Label>
                        <Select value={selectedStandard} onValueChange={setSelectedStandard}>
                            <SelectTrigger id="standard-select" className="w-full sm:w-[180px]">
                                <SelectValue placeholder="Select a standard" />
                            </SelectTrigger>
                            <SelectContent>
                                {allStandards.map(standard => (
                                    <SelectItem key={standard} value={standard}>{standard.includes("th") || standard.includes("st") || standard.includes("nd") || standard.includes("rd") ? `${standard} Standard` : standard}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                )}
                <div className="w-full sm:w-auto">
                    <Label htmlFor="category-select" className="sr-only">Filter by Category</Label>
                    <Select value={selectedCategory || "All"} onValueChange={setSelectedCategory}>
                        <SelectTrigger id="category-select" className="w-full sm:w-[200px]">
                            <SelectValue placeholder="Filter by category" />
                        </SelectTrigger>
                        <SelectContent>
                                <SelectItem value="All">All Categories</SelectItem>
                            {availableCategories.map(category => (
                                <SelectItem key={category} value={category}>{category}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
             </div>
          </div>
          
           {isLoggedIn ? (
               <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="mb-6 grid w-full grid-cols-2">
                    <TabsTrigger value="all">All Subjects</TabsTrigger>
                    <TabsTrigger value="purchased">Purchased Subjects ({purchasedSubjectsList.length})</TabsTrigger>
                  </TabsList>
                  <TabsContent value="all">
                    <SubjectGrid subjectList={filteredSubjects} />
                  </TabsContent>
                  <TabsContent value="purchased">
                     <SubjectGrid subjectList={purchasedSubjectsList} />
                  </TabsContent>
                </Tabs>
           ) : (
                <SubjectGrid subjectList={filteredSubjects} />
           )}
          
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
    {selectedSubject && (
        <PaymentDialog 
            isOpen={isPaymentDialogOpen} 
            onClose={handleDialogClose}
            subject={selectedSubject}
        />
    )}
    </>
  );
}
