
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { Loader2, Eye, EyeOff } from "lucide-react";

const formSchema = z.object({
  password: z.string().min(8, {
    message: "Password must be at least 8 characters.",
  }),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export function SetPasswordForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  useEffect(() => {
    // Redirect if user details are not in storage (i.e., they didn't complete signup)
    const newUserDetails = localStorage.getItem("newUser");
    if (!newUserDetails) {
      toast({
        variant: "destructive",
        title: "Unauthorized",
        description: "Please complete the signup form first.",
      });
      router.push("/signup");
    }
  }, [router, toast]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const newUserDetailsRaw = localStorage.getItem("newUser");
      if (!newUserDetailsRaw) {
        router.push("/signup");
        return;
      }
      const newUserDetails = JSON.parse(newUserDetailsRaw);

      const allUsersRaw = localStorage.getItem("allUsers");
      const allUsers = allUsersRaw ? JSON.parse(allUsersRaw) : [];
      
      const finalNewUser = {
        ...newUserDetails,
        password: values.password
      };

      allUsers.push(finalNewUser);
      localStorage.setItem("allUsers", JSON.stringify(allUsers));
      
      // Set current user session
      localStorage.setItem("userDetails", JSON.stringify(finalNewUser));
      localStorage.setItem("isLoggedIn", "true");
      
      // Clean up temporary item
      localStorage.removeItem("newUser");

      toast({
        title: "Account Created!",
        description: "Your account is set up. Welcome to Next Gen!",
      });
      
      router.push("/home");
      router.refresh();

    } catch (error) {
      console.error("Password setting failed", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Student Password</FormLabel>
              <FormControl>
                <div className="relative">
                    <Input type={showPassword ? "text" : "password"} placeholder="Enter your password" {...field} />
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
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                 <div className="relative">
                    <Input type={showConfirmPassword ? "text" : "password"} placeholder="Confirm your password" {...field} />
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                        onClick={() => setShowConfirmPassword(prev => !prev)}
                    >
                        {showConfirmPassword ? <EyeOff /> : <Eye />}
                        <span className="sr-only">{showConfirmPassword ? "Hide password" : "Show password"}</span>
                    </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" />}
          {isSubmitting ? "Saving..." : "Set Student Password & Login"}
        </Button>
      </form>
    </Form>
  );
}
