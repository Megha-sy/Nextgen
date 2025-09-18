
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { resources, type Resource } from "@/lib/resources";
import { ArrowLeft, Download, FileText, Video, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

export default function FavoriteResourcesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [favoriteResources, setFavoriteResources] = useState<Resource[]>([]);
  const [favoriteResourceIds, setFavoriteResourceIds] = useState<number[]>([]);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
      router.push("/");
      return;
    }

    const storedFavorites = localStorage.getItem("favoriteResources");
    if (storedFavorites) {
        const ids = JSON.parse(storedFavorites);
        setFavoriteResourceIds(ids);
        const posts = resources.filter(post => ids.includes(post.id));
        setFavoriteResources(posts);
    }
  }, [router]);

  const handleToggleFavorite = (resourceId: number) => {
    let updatedFavorites: number[];
    if (favoriteResourceIds.includes(resourceId)) {
      updatedFavorites = favoriteResourceIds.filter(id => id !== resourceId);
      toast({ title: "Removed from Favorites" });
    } else {
      updatedFavorites = [...favoriteResourceIds, resourceId];
      toast({ title: "Added to Favorites" });
    }
    setFavoriteResourceIds(updatedFavorites);
    const updatedFavoriteItems = resources.filter(post => updatedFavorites.includes(post.id));
    setFavoriteResources(updatedFavoriteItems);
    localStorage.setItem("favoriteResources", JSON.stringify(updatedFavorites));
  };
  
  const videoResources = favoriteResources.filter(r => r.type === 'video');
  const noteResources = favoriteResources.filter(r => r.type === 'note');

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="outline" size="icon" asChild>
              <Link href="/resources">
                <ArrowLeft />
                <span className="sr-only">Back to Resources</span>
              </Link>
            </Button>
            <div className="space-y-1">
              <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                My Favorite Resources
              </h1>
              <p className="text-muted-foreground">
                Your collection of saved learning materials.
              </p>
            </div>
          </div>
          
          {favoriteResources.length > 0 ? (
            <div className="space-y-10">
                {videoResources.length > 0 && (
                    <section>
                        <h2 className="text-2xl font-bold font-headline mb-6 flex items-center gap-3"><Video className="text-primary"/> Favorited Videos</h2>
                         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {videoResources.map((resource) => (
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
                                        <Button
                                            size="icon"
                                            variant="outline"
                                            onClick={() => handleToggleFavorite(resource.id)}
                                        >
                                            <Heart className="h-5 w-5 fill-red-500 text-red-500" />
                                            <span className="sr-only">Unfavorite</span>
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    </section>
                )}

                {videoResources.length > 0 && noteResources.length > 0 && <Separator className="my-8" />}

                {noteResources.length > 0 && (
                    <section>
                         <h2 className="text-2xl font-bold font-headline mb-6 flex items-center gap-3"><FileText className="text-primary"/> Favorited Notes</h2>
                         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {noteResources.map((resource) => (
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
                                     <Button
                                        size="icon"
                                        variant="outline"
                                        onClick={() => handleToggleFavorite(resource.id)}
                                    >
                                        <Heart className="h-5 w-5 fill-red-500 text-red-500" />
                                        <span className="sr-only">Unfavorite</span>
                                    </Button>
                                </CardFooter>
                                </Card>
                            ))}
                        </div>
                    </section>
                )}
            </div>
          ) : (
            <div className="text-center py-16 border rounded-lg">
              <h3 className="text-2xl font-semibold">No Favorite Resources Yet</h3>
              <p className="text-muted-foreground mt-2">
                Click the heart icon on any resource to add it to your favorites.
              </p>
              <Button asChild variant="link" className="mt-2">
                <Link href="/resources">Browse Resources</Link>
              </Button>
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
