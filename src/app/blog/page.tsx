
"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { blogPosts, type BlogPost } from "@/lib/blog";
import { ArrowLeft, PlayCircle, Search, Heart, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const allCategories = Array.from(new Set(blogPosts.map(post => post.category)));
const allStandards = [
    "LKG", "UKG", "1st", "2nd", "3rd", "4th", "5th", "6th",
    "7th", "8th", "9th", "10th", "11th", "12th"
];

export default function BlogPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedStandard, setSelectedStandard] = useState<string>("10th"); // Default for public
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [studentStandardDisplay, setStudentStandardDisplay] = useState<string>("");
  const [favoritePosts, setFavoritePosts] = useState<number[]>([]);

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

      const storedFavorites = localStorage.getItem("favoriteBlogPosts");
      if (storedFavorites) {
          setFavoritePosts(JSON.parse(storedFavorites));
      }
    } else {
        const standardText = selectedStandard.includes("th") || selectedStandard.includes("st") || selectedStandard.includes("nd") || selectedStandard.includes("rd")
          ? `${selectedStandard} Standard`
          : selectedStandard;
        setStudentStandardDisplay(standardText);
    }
  }, [router, isLoggedIn, selectedStandard]);

  useEffect(() => {
    let relevantPosts = blogPosts.filter(post => post.standards.includes(selectedStandard) || post.standards.includes("All"));
    
    if (selectedCategory && selectedCategory !== "All") {
        relevantPosts = relevantPosts.filter(post => post.category === selectedCategory);
    }
    
    if (searchQuery) {
        relevantPosts = relevantPosts.filter(post => 
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    setFilteredPosts(relevantPosts);

  }, [selectedStandard, selectedCategory, searchQuery]);

  const handleToggleFavorite = (postId: number) => {
    if (!isLoggedIn) {
        toast({ title: "Please log in to save favorites." });
        return;
    }
    let updatedFavorites: number[];
    if (favoritePosts.includes(postId)) {
      updatedFavorites = favoritePosts.filter(id => id !== postId);
      toast({ title: "Removed from Favorites" });
    } else {
      updatedFavorites = [...favoritePosts, postId];
      toast({ title: "Added to Favorites" });
    }
    setFavoritePosts(updatedFavorites);
    localStorage.setItem("favoriteBlogPosts", JSON.stringify(updatedFavorites));
  };
  
  const displayPosts = isLoggedIn ? filteredPosts : filteredPosts.slice(0, 2);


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
                    Learning Blog
                </h1>
                <p className="text-muted-foreground">
                    Tips and tricks for {isLoggedIn ? studentStandardDisplay : 'all students'}.
                </p>
                </div>
            </div>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-4">
                <div className="relative w-full sm:w-auto">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search posts..."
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
                    <Label htmlFor="category-select" className="sr-only">Filter by Category</Label>
                    <Select value={selectedCategory || "All"} onValueChange={setSelectedCategory}>
                        <SelectTrigger id="category-select" className="w-full sm:w-[200px]">
                            <SelectValue placeholder="Filter by category" />
                        </SelectTrigger>
                        <SelectContent>
                                <SelectItem value="All">All Categories</SelectItem>
                            {allCategories.map(category => (
                                <SelectItem key={category} value={category}>{category}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <Button variant="outline" size="icon" asChild>
                    <Link href={isLoggedIn ? "/favorites" : "/signup"}>
                        <Heart className="text-red-500" />
                        <span className="sr-only">My Favorites</span>
                    </Link>
                </Button>
            </div>
          </div>
          
          {displayPosts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {displayPosts.map((post) => {
                const isFavorite = favoritePosts.includes(post.id);
                return (
                    <Card key={post.id} className="flex flex-col">
                        <div className="relative">
                            <img
                            src={post.thumbnailUrl}
                            alt={post.title}
                            className="rounded-t-lg object-cover w-full h-48"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <PlayCircle className="h-16 w-16 text-white/80"/>
                            </div>
                            <TooltipProvider>
                                <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        size="icon"
                                        variant="secondary"
                                        className="absolute top-2 right-2 rounded-full h-9 w-9"
                                        onClick={() => handleToggleFavorite(post.id)}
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

                        </div>
                        <CardHeader>
                            <Badge variant="secondary" className="w-fit mb-2">{post.category}</Badge>
                            <CardTitle className="font-headline text-xl">{post.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground text-sm">{post.description}</p>
                        </CardContent>
                        <CardFooter className="mt-auto pt-4">
                            <Button asChild className="w-full">
                            <a href={post.videoUrl} target="_blank" rel="noopener noreferrer">
                                Watch Video
                            </a>
                            </Button>
                        </CardFooter>
                    </Card>
                )
            })}
             {!isLoggedIn && filteredPosts.length > 2 && (
                    <Card className="flex flex-col items-center justify-center text-center p-6 relative bg-secondary/50">
                         <div className="absolute inset-0 bg-background/30 backdrop-blur-sm"></div>
                         <div className="relative z-10">
                            <Lock className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                            <h3 className="text-xl font-bold font-headline mb-2">Want to see more?</h3>
                            <p className="text-muted-foreground mb-4">
                                Sign up to unlock all {filteredPosts.length - 2} remaining posts and more resources.
                            </p>
                            <Button asChild>
                                <Link href="/signup">Create an Account</Link>
                            </Button>
                         </div>
                    </Card>
                )}
            </div>
          ) : (
            <div className="text-center py-16 border rounded-lg">
              <h3 className="text-2xl font-semibold">No Blog Posts Found</h3>
              <p className="text-muted-foreground mt-2">
                There are currently no blog posts available for the selected filters.
              </p>
            </div>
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
  );
}
