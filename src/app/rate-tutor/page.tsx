
"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { tutorsData, type Tutor } from "@/lib/subjects";
import { type PurchasedSubjectInfo } from "@/app/subjects/page";
import { ArrowLeft, Star, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type TutorRatings = Record<string, number>;

export default function RateTutorPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [rateableTutors, setRateableTutors] = useState<Tutor[]>([]);
  const [ratings, setRatings] = useState<TutorRatings>({});
  const [hoverRating, setHoverRating] = useState<Record<string, number>>({});

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      router.push("/");
      return;
    }
    
    // Parents should not be able to rate tutors
    if (localStorage.getItem("parentName")) {
        router.push("/home");
        return;
    }

    const purchasedInfoRaw = localStorage.getItem('purchasedSubjects');
    if (purchasedInfoRaw) {
        try {
            const purchasedInfo: PurchasedSubjectInfo[] = JSON.parse(purchasedInfoRaw);
            const subscribedTutorNames = new Set(purchasedInfo.map(p => p.tutor).filter(Boolean) as string[]);
            const tutors = tutorsData.filter(tutor => subscribedTutorNames.has(tutor.name));
            setRateableTutors(tutors);
        } catch (error) {
            console.error("Failed to parse purchased subjects:", error);
        }
    }

    const storedRatings = localStorage.getItem("tutorRatings");
    if (storedRatings) {
        try {
            setRatings(JSON.parse(storedRatings));
        } catch (error) {
            console.error("Failed to parse ratings:", error);
        }
    }
  }, [router]);

  const handleRateTutor = (tutorName: string, rating: number) => {
    const newRatings = { ...ratings, [tutorName]: rating };
    setRatings(newRatings);
    localStorage.setItem("tutorRatings", JSON.stringify(newRatings));
    toast({
      title: "Rating Submitted!",
      description: `You've rated ${tutorName} ${rating} star(s).`,
    });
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
            <div className="space-y-1">
              <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                Rate Your Tutors
              </h1>
              <p className="text-muted-foreground">
                Share your feedback on the tutors you've learned from.
              </p>
            </div>
          </div>
          
          {rateableTutors.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rateableTutors.map((tutor) => {
                const existingRating = ratings[tutor.name];
                const currentHover = hoverRating[tutor.name] || 0;
                return (
                    <Card key={tutor.name}>
                        <CardHeader className="flex flex-row items-center gap-4">
                             <div className="grid place-items-center bg-muted rounded-full size-12">
                                <User className="w-6 h-6 text-muted-foreground" />
                             </div>
                             <div>
                                <CardTitle className="font-headline text-xl">{tutor.name}</CardTitle>
                                <CardDescription>{tutor.subjects.join(", ")}</CardDescription>
                             </div>
                        </CardHeader>
                        <CardContent className="text-center" onMouseLeave={() => setHoverRating(prev => ({ ...prev, [tutor.name]: 0 }))}>
                           <div className="flex justify-center items-center gap-1">
                             {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    onClick={() => handleRateTutor(tutor.name, star)}
                                    onMouseEnter={() => setHoverRating(prev => ({ ...prev, [tutor.name]: star }))}
                                    className="disabled:opacity-70 disabled:cursor-not-allowed"
                                    disabled={!!existingRating}
                                    aria-label={`Rate ${star} star`}
                                >
                                    <Star 
                                        className={`w-8 h-8 transition-colors ${
                                            (existingRating || currentHover) >= star
                                            ? 'text-yellow-400 fill-yellow-400'
                                            : 'text-muted-foreground'
                                        }`}
                                    />
                                </button>
                            ))}
                           </div>
                           {existingRating && (
                                <p className="text-sm text-muted-foreground mt-2">You rated {existingRating} star(s).</p>
                           )}
                        </CardContent>
                    </Card>
                )
            })}
            </div>
          ) : (
            <div className="text-center py-16 border rounded-lg">
              <h3 className="text-2xl font-semibold">No Tutors to Rate Yet</h3>
              <p className="text-muted-foreground mt-2">
                Once you purchase a subject pack and select a tutor, you can rate them here.
              </p>
              <Button asChild variant="link" className="mt-2">
                <Link href="/subjects">Browse Subjects</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
