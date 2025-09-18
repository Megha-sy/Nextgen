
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

export function ParentSetPasswordForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  useEffect(() => {
    const parentSignupDetailsRaw = localStorage.getItem("parentSignupDetails");
    if (!parentSignupDetailsRaw) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please complete the previous step first.",
      });
      router.push("/parent-signup");
    }
  }, [router, toast]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "parentpassword",
      confirmPassword: "parentpassword",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const parentSignupDetailsRaw = localStorage.getItem("parentSignupDetails");
      if(!parentSignupDetailsRaw) {
          router.push('/parent-signup');
          return;
      }
      
      const parentSignupDetails = JSON.parse(parentSignupDetailsRaw);
      const allUsersRaw = localStorage.getItem("allUsers");
      if (!allUsersRaw) {
        toast({ variant: "destructive", title: "Error", description: "Student account not found."});
        router.push('/signup');
        return;
      }
      
      let allUsers = JSON.parse(allUsersRaw);
      const studentAccountIndex = allUsers.findIndex((user: any) => user.email.toLowerCase() === parentSignupDetails.studentEmail.toLowerCase());

      if (studentAccountIndex === -1) {
        toast({ variant: "destructive", title: "Error", description: "Could not find the linked student account."});
        router.push('/parent-signup');
        return;
      }

      // Update student's record with parent details
      allUsers[studentAccountIndex] = {
        ...allUsers[studentAccountIndex],
        parentName: parentSignupDetails.parentName,
        parentEmail: parentSignupDetails.parentEmail,
        parentPassword: values.password
      };

      localStorage.setItem("allUsers", JSON.stringify(allUsers));
      localStorage.removeItem("parentSignupDetails");

      toast({
        title: "Parent Account Created!",
        description: "You can now log in using your parent credentials.",
      });
      
      router.push("/parent-login");

    } catch (error) {
      console.error("Parent password setting failed", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem creating your account.",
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
              <FormLabel>Parent Password</FormLabel>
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
          {isSubmitting ? "Creating Account..." : "Create Parent Account"}
        </Button>
      </form>
    </Form>
  );
}
