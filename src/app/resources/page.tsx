
"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { resources, type Resource } from "@/lib/resources";
import { subjects as allSubjectsData } from "@/lib/subjects";
import type { PurchasedSubjectInfo } from "@/app/subjects/page";
import { ArrowLeft, Download, FileText, Video, Search, Heart, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const allSubjects = Array.from(new Set(resources.map(resource => resource.subject)));
const allStandards = [
    "LKG", "UKG", "1st", "2nd", "3rd", "4th", "5th", "6th",
    "7th", "8th", "9th", "10th", "11th", "12th"
];

export default function ResourcesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedStandard, setSelectedStandard] = useState<string>("10th"); // Default for public
  const [selectedSubject, setSelectedSubject] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredResources, setFilteredResources] = useState<Resource[]>([]);
  const [studentStandardDisplay, setStudentStandardDisplay] = useState<string>("");
  const [favoriteResources, setFavoriteResources] = useState<number[]>([]);
  const [purchasedSubjectIds, setPurchasedSubjectIds] = useState<number[]>([]);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);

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

      const storedFavorites = localStorage.getItem("favoriteResources");
      if (storedFavorites) {
        setFavoriteResources(JSON.parse(storedFavorites));
      }

      const purchasedInfoRaw = localStorage.getItem('purchasedSubjects');
      if(purchasedInfoRaw){
        const purchasedInfo: PurchasedSubjectInfo[] = JSON.parse(purchasedInfoRaw);
        setPurchasedSubjectIds(purchasedInfo.map(s => s.id));
      }

    } else {
        const standardText = selectedStandard.includes("th") || selectedStandard.includes("st") || selectedStandard.includes("nd") || selectedStandard.includes("rd")
            ? `${selectedStandard} Standard`
            : selectedStandard;
        setStudentStandardDisplay(standardText);
    }
  }, [router, isLoggedIn, selectedStandard]);

  useEffect(() => {
    let relevantResources = resources.filter(resource => resource.standard === selectedStandard);
    
    if (selectedSubject && selectedSubject !== "All") {
        relevantResources = relevantResources.filter(resource => resource.subject === selectedSubject);
    }
    
    if (searchQuery) {
        relevantResources = relevantResources.filter(resource => 
            resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            resource.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    setFilteredResources(relevantResources);

  }, [selectedStandard, selectedSubject, searchQuery]);

  const handleToggleFavorite = (resourceId: number) => {
    if (!isLoggedIn) {
        toast({ title: "Please log in to save favorites." });
        return;
    }
    let updatedFavorites: number[];
    if (favoriteResources.includes(resourceId)) {
      updatedFavorites = favoriteResources.filter(id => id !== resourceId);
      toast({ title: "Removed from Favorites" });
    } else {
      updatedFavorites = [...favoriteResources, resourceId];
      toast({ title: "Added to Favorites" });
    }
    setFavoriteResources(updatedFavorites);
    localStorage.setItem("favoriteResources", JSON.stringify(updatedFavorites));
  };

  const getLimitedResources = (allRes: Resource[]) => {
    if (isLoggedIn) {
        const subjectForResource = allSubjectsData.find(s => s.category === allRes[0]?.subject);
        const isSubjectPurchased = subjectForResource ? purchasedSubjectIds.includes(subjectForResource.id) : false;
        
        if(isSubjectPurchased) {
            return allRes;
        } else {
            return allRes.slice(0, 1);
        }
    }
    // Not logged in
    return allRes.slice(0, 1);
  };

  const videoResources = useMemo(() => filteredResources.filter(r => r.type === 'video'), [filteredResources]);
  const noteResources = useMemo(() => filteredResources.filter(r => r.type === 'note'), [filteredResources]);
  
  const displayVideoResources = getLimitedResources(videoResources);
  const displayNoteResources = getLimitedResources(noteResources);


  const UnlockCard = ({ resourceType, fullResourceList }: { resourceType: 'video' | 'note', fullResourceList: Resource[]}) => {
    const resourceName = resourceType === 'video' ? 'videos' : 'notes';
    const remainingCount = fullResourceList.length - 1;
    if (remainingCount <= 0) return null;

    if (!isLoggedIn) {
        return (
             <Card className="flex flex-col items-center justify-center text-center p-6 relative bg-secondary/50">
                <div className="absolute inset-0 bg-background/30 backdrop-blur-sm"></div>
                <div className="relative z-10">
                    <Lock className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-xl font-bold font-headline mb-2">Unlock More {resourceName.charAt(0).toUpperCase() + resourceName.slice(1)}</h3>
                    <p className="text-muted-foreground mb-4">
                        Sign up to access all {fullResourceList.length} {resourceName}.
                    </p>
                    <Button asChild>
                        <Link href="/signup">Create an Account</Link>
                    </Button>
                </div>
            </Card>
        )
    }

    const subjectForResource = allSubjectsData.find(s => s.category === fullResourceList[0]?.subject);
    const isSubjectPurchased = subjectForResource ? purchasedSubjectIds.includes(subjectForResource.id) : false;

    if (!isSubjectPurchased) {
        return (
             <Card className="flex flex-col items-center justify-center text-center p-6 relative bg-secondary/50">
                <div className="absolute inset-0 bg-background/30 backdrop-blur-sm"></div>
                <div className="relative z-10">
                    <Lock className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-xl font-bold font-headline mb-2">Want to see more?</h3>
                    <p className="text-muted-foreground mb-4">
                       Purchase the subject pack to unlock the {remainingCount} remaining {resourceName}.
                    </p>
                    <Button asChild>
                        <Link href={`/subjects?category=${fullResourceList[0]?.subject}`}>Purchase Pack</Link>
                    </Button>
                </div>
            </Card>
        )
    }
    return null;
  }


  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" asChild>
                <Link href="/home">
                    <ArrowLeft />
                    <span className="sr-only">Back to Home</span>
                </Link>
                </Button>
                <div className="space-y-1">
                <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                    Learning Resources
                </h1>
                <p className="text-muted-foreground">
                    Showing resources for {studentStandardDisplay}.
                </p>
                </div>
            </div>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-4">
                <div className="relative w-full sm:w-auto">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search resources..."
                        className="pl-8 sm:w-[200px]"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                {!isLoggedIn && (
                    <div className="w-full sm:w-auto">
                        <Label htmlFor="standard-select" className="sr-only">Select Standard</Label>
                        <Select value={selectedStandard} onValueChange={setSelectedStandard}>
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
                )}
                <div className="w-full sm:w-auto">
                    <Label htmlFor="subject-select" className="sr-only">Filter by Subject</Label>
                    <Select value={selectedSubject || "All"} onValueChange={setSelectedSubject}>
                        <SelectTrigger id="subject-select" className="w-full sm:w-[200px]">
                            <SelectValue placeholder="Filter by subject" />
                        </SelectTrigger>
                        <SelectContent>
                                <SelectItem value="All">All Subjects</SelectItem>
                            {allSubjects.map(subject => (
                                <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <Button variant="outline" size="icon" asChild>
                    <Link href={isLoggedIn ? "/favorite-resources" : "/signup"}>
                        <Heart className="text-red-500" />
                        <span className="sr-only">My Favorite Resources</span>
                    </Link>
                </Button>
            </div>
          </div>
          
          {filteredResources.length > 0 ? (
            <div className="space-y-10">
                {videoResources.length > 0 && (
                    <section>
                        <h2 className="text-2xl font-bold font-headline mb-6 flex items-center gap-3"><Video className="text-primary"/> Video Lessons</h2>
                         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {displayVideoResources.map((resource) => {
                                const isFavorite = favoriteResources.includes(resource.id);
                                return (
                                <Card key={resource.id} className="flex flex-col">
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                        <CardTitle className="font-headline">
                                            {resource.title}
                                        </CardTitle>
                                        <Badge variant="secondary">{resource.subject}</Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="flex-grow">
                                        <p className="text-muted-foreground">{resource.description}</p>
                                    </CardContent>
                                    <CardFooter className="mt-auto pt-4 flex items-center gap-2">
                                        <Button asChild className="w-full">
                                            <a href={resource.url} target="_blank" rel="noopener noreferrer">
                                                Watch Video
                                            </a>
                                        </Button>
                                        <TooltipProvider>
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Button
                                                        size="icon"
                                                        variant="outline"
                                                        onClick={() => handleToggleFavorite(resource.id)}
                                                    >
                                                        <Heart className={`h-5 w-5 ${isLoggedIn && isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
                                                        <span className="sr-only">Favorite</span>
                                                    </Button>
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    <p>{isLoggedIn ? 'Add to favorites' : 'Login to save favorites'}</p>
                                                </TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    </CardFooter>
                                </Card>
                            )})}
                            <UnlockCard resourceType="video" fullResourceList={videoResources} />
                        </div>
                    </section>
                )}

                {videoResources.length > 0 && noteResources.length > 0 && <Separator className="my-8" />}

                {noteResources.length > 0 && (
                    <section>
                         <h2 className="text-2xl font-bold font-headline mb-6 flex items-center gap-3"><FileText className="text-primary"/> Study Notes</h2>
                         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {displayNoteResources.map((resource) => {
                                const isFavorite = favoriteResources.includes(resource.id);
                                return (
                                <Card key={resource.id} className="flex flex-col">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                    <CardTitle className="font-headline">
                                        {resource.title}
                                    </CardTitle>
                                    <Badge variant="secondary">{resource.subject}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p className="text-muted-foreground">{resource.description}</p>
                                </CardContent>
                                <CardFooter className="mt-auto pt-4 flex items-center gap-2">
                                    <Button asChild className="w-full">
                                    <a href={resource.url} target="_blank" rel="noopener noreferrer">
                                        <Download className="mr-2 h-4 w-4" /> Download Notes
                                    </a>
                                    </Button>
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button
                                                    size="icon"
                                                    variant="outline"
                                                    onClick={() => handleToggleFavorite(resource.id)}
                                                >
                                                    <Heart className={`h-5 w-5 ${isLoggedIn && isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
                                                    <span className="sr-only">Favorite</span>
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>{isLoggedIn ? 'Add to favorites' : 'Login to save favorites'}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                </CardFooter>
                                </Card>
                            )})}
                            <UnlockCard resourceType="note" fullResourceList={noteResources} />
                        </div>
                    </section>
                )}

            </div>
          ) : (
            <div className="text-center py-16 border rounded-lg">
              <h3 className="text-2xl font-semibold">No Resources Found</h3>
              <p className="text-muted-foreground mt-2">
                There are currently no resources available for the selected filters.
                <br/>
                Please try a different selection.
              </p>
            </div>
          )}
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 EduConnect. All rights reserved.</p>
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
