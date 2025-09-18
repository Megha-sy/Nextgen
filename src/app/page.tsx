
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, LogIn, Eye, EyeOff, User } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState('student@example.com');
  const [loginPassword, setLoginPassword] = useState('studentpassword');
  const [isClient, setIsClient] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // If user is already logged in, redirect them to home
    if (localStorage.getItem("isLoggedIn") === "true") {
      router.replace("/home");
      return;
    }
    
    // This logic ensures a clean slate by resetting accounts on first load after this change.
    const accountResetFlag = "accounts_reset_v1";
    if (!localStorage.getItem(accountResetFlag)) {
        const defaultStudent = {
            studentName: "John Doe",
            parentName: "Jane Doe",
            email: "student@example.com",
            parentEmail: "parent@example.com",
            parentPhoneNumber: "1234567890",
            standard: "10th",
            place: "New York",
            password: "studentpassword",
            parentPassword: "parentpassword"
        };
        localStorage.setItem("allUsers", JSON.stringify([defaultStudent]));
        localStorage.setItem(accountResetFlag, "true");
    }

  }, [router]);

  const verifyLogin = (email: string, password?: string) => {
    const allUsersRaw = localStorage.getItem("allUsers");
    if (!allUsersRaw) {
      toast({
        variant: "destructive",
        title: "No Accounts Found",
        description: "You need to sign up before you can log in.",
      });
      return false;
    }
    
    const allUsers = JSON.parse(allUsersRaw);
    const user = allUsers.find((u: any) => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid credentials. Please check your details.",
      });
      return false;
    }

    const passwordMatch = password ? password === user.password : true;

    if (passwordMatch) {
      const welcomeName = user.studentName;
      toast({
        title: "Login Successful!",
        description: `Welcome back, ${welcomeName}!`,
      });
      localStorage.setItem("userDetails", JSON.stringify(user));
      localStorage.setItem("isLoggedIn", "true");
      // Ensure parentName is cleared on student login
      localStorage.removeItem("parentName");
      router.push("/home");
      router.refresh(); // Force a refresh to update header state
      return true;
    } else {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid credentials. Please check your details.",
      });
      return false;
    }
  };


  const handleFormLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    verifyLogin(loginEmail, loginPassword);
    setIsLoggingIn(false);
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
            <CardTitle className="font-headline">Student Login</CardTitle>
            <CardDescription>
              Enter student details to log in to your account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFormLogin} className="space-y-4 pt-4">
               <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="e.g. you@example.com" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                    <Input 
                        id="password" 
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password" 
                        required 
                        value={loginPassword} 
                        onChange={e => setLoginPassword(e.target.value)}
                    />
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                        onClick={() => setShowPassword(prev => !prev)}
                    >
                        {showPassword ? <EyeOff /> : <Eye />}
                        <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
                    </Button>
                </div>
              </div>
              <Button type="submit" disabled={isLoggingIn} className="w-full">
                {isLoggingIn ? <Loader2 className="animate-spin mr-2" /> : <LogIn />}
                {isLoggingIn ? "Verifying..." : "Login"}
              </Button>
            </form>
            <div className="relative my-6">
                <Separator/>
                <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-background px-2 text-sm text-muted-foreground">OR</span>
            </div>
            <Button variant="outline" className="w-full" asChild>
                <Link href="/parent-login">
                    <User/>
                    Login as Parent
                </Link>
            </Button>
          </CardContent>
          <CardFooter className="flex justify-center pt-6">
            <p className="text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="underline text-primary">
                Sign Up
              </Link>
            </p>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
