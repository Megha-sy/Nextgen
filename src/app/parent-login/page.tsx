
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, LogIn, Eye, EyeOff, KeyRound, User } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function ParentLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState('parent@example.com');
  const [password, setPassword] = useState('parentpassword');
  const [isClient, setIsClient] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (localStorage.getItem("isLoggedIn") === "true") {
      router.replace("/home");
    }
  }, [router]);

  const findUserByParentEmail = (parentEmail: string) => {
    const allUsersRaw = localStorage.getItem("allUsers");
    if (!allUsersRaw) {
      return null;
    }
    const allUsers = JSON.parse(allUsersRaw);
    return allUsers.find((user: any) => user.parentEmail?.toLowerCase() === parentEmail.toLowerCase());
  }

  const handleLogin = () => {
    const studentAccount = findUserByParentEmail(email);

    if (!studentAccount) {
       toast({ variant: "destructive", title: "Account Not Found", description: "No account is associated with this parent email. Please ensure your child's profile is set up correctly and the parent email matches." });
       return;
    }

    const storedParentPassword = studentAccount.parentPassword;
    if (password === storedParentPassword) {
        toast({ title: "Parent Login Successful!", description: `Welcome, ${studentAccount.parentName}!` });
        localStorage.setItem("userDetails", JSON.stringify(studentAccount));
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("parentName", studentAccount.parentName); 
        router.push("/home");
        router.refresh();
    } else {
        toast({ variant: "destructive", title: "Login Failed", description: "Invalid parent password. Please try again." });
    }
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    handleLogin();
    setIsSubmitting(false);
  };
  
  if (!isClient) {
    return null;
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 md:py-24">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="font-headline">Parent Login</CardTitle>
            <CardDescription>
              Enter your parent email and your parent password to access the dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
               <div className="space-y-2">
                <Label htmlFor="email">Parent Email</Label>
                <Input id="email" type="email" placeholder="e.g. parent@example.com" required value={email} onChange={e => setEmail(e.target.value)} />
              </div>

             <div className="space-y-2">
                <Label htmlFor="password">Parent Password</Label>
                <div className="relative">
                    <Input id="password" type={showPassword ? "text" : "password"} placeholder="Enter your parent password" required value={password} onChange={e => setPassword(e.target.value)} />
                    <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground" onClick={() => setShowPassword(p => !p)}>
                        {showPassword ? <EyeOff /> : <Eye />}
                    </Button>
                </div>
            </div>

              <Button type="submit" disabled={isSubmitting || !email} className="w-full">
                {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : <LogIn/>}
                {isSubmitting ? "Submitting..." : "Login as Parent"}
              </Button>
            </form>
            <div className="relative my-6">
                <Separator/>
                <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-background px-2 text-sm text-muted-foreground">OR</span>
            </div>
            <Button variant="outline" className="w-full" asChild>
                <Link href="/">
                    <User className="mr-2 h-4 w-4" />
                    Login as Student
                </Link>
            </Button>
          </CardContent>
          <CardFooter className="flex justify-center pt-6">
            <p className="text-sm text-muted-foreground">
              New Parent?{" "}
              <Link href="/parent-signup" className="underline text-primary">
                Sign Up Here
              </Link>
            </p>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
