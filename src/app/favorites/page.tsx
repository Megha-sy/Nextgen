
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { blogPosts, type BlogPost } from "@/lib/blog";
import { ArrowLeft, PlayCircle, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function FavoritesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [favoritePosts, setFavoritePosts] = useState<BlogPost[]>([]);
  const [favoritePostIds, setFavoritePostIds] = useState<number[]>([]);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
      router.push("/");
      return;
    }

    const storedFavorites = localStorage.getItem("favoriteBlogPosts");
    if (storedFavorites) {
        const ids = JSON.parse(storedFavorites);
        setFavoritePostIds(ids);
        const posts = blogPosts.filter(post => ids.includes(post.id));
        setFavoritePosts(posts);
    }
  }, [router]);

  const handleToggleFavorite = (postId: number) => {
    let updatedFavorites: number[];
    if (favoritePostIds.includes(postId)) {
      updatedFavorites = favoritePostIds.filter(id => id !== postId);
      toast({ title: "Removed from Favorites" });
    } else {
      updatedFavorites = [...favoritePostIds, postId];
      toast({ title: "Added to Favorites" });
    }
    setFavoritePostIds(updatedFavorites);
    const posts = blogPosts.filter(post => updatedFavorites.includes(post.id));
    setFavoritePosts(posts);
    localStorage.setItem("favoriteBlogPosts", JSON.stringify(updatedFavorites));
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
                My Favorites
              </h1>
              <p className="text-muted-foreground">
                Your collection of saved blog posts.
              </p>
            </div>
          </div>
          
          {favoritePosts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {favoritePosts.map((post) => (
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
                     <Button
                        size="icon"
                        variant="secondary"
                        className="absolute top-2 right-2 rounded-full h-9 w-9"
                        onClick={() => handleToggleFavorite(post.id)}
                    >
                        <Heart className="h-5 w-5 fill-red-500 text-red-500" />
                        <span className="sr-only">Unfavorite</span>
                    </Button>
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
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border rounded-lg">
              <h3 className="text-2xl font-semibold">No Favorites Yet</h3>
              <p className="text-muted-foreground mt-2">
                Click the heart icon on any blog post to add it to your favorites.
              </p>
              <Button asChild variant="link" className="mt-2">
                <Link href="/blog">Browse Blog</Link>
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
