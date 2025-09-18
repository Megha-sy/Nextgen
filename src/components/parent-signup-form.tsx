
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
import { useState } from "react";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  parentName: z.string().min(2, {
    message: "Parent name must be at least 2 characters.",
  }),
  parentEmail: z.string().email({
    message: "Please enter a valid parent email address.",
  }),
  studentEmail: z.string().email({
    message: "Please enter a valid student email address.",
  }),
});

export function ParentSignupForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      parentName: "",
      parentEmail: "parent@example.com",
      studentEmail: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    const allUsersRaw = localStorage.getItem("allUsers");
    const allUsers = allUsersRaw ? JSON.parse(allUsersRaw) : [];

    const studentAccount = allUsers.find((user: any) => user.email.toLowerCase() === values.studentEmail.toLowerCase());

    if (!studentAccount) {
        toast({
            variant: "destructive",
            title: "Student Not Found",
            description: "No student account exists with that email. Please ensure your child has signed up first.",
        });
        setIsSubmitting(false);
        return;
    }
    
    // Check if a parent email is already associated
    if(studentAccount.parentEmail) {
        toast({
            variant: "destructive",
            title: "Parent Account Exists",
            description: "A parent account is already linked to this student. Please log in.",
        });
        setIsSubmitting(false);
        router.push('/parent-login');
        return;
    }

    try {
      localStorage.setItem("parentSignupDetails", JSON.stringify(values));
      
      toast({
        title: "Student Found!",
        description: `Please proceed to set a password for your parent account.`,
      });
      
      router.push("/parent-signup/set-password");

    } catch (error) {
      console.error("Parent signup failed", error);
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
          name="parentName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Parent Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Jane Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="parentEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Parent Email</FormLabel>
              <FormControl>
                <Input placeholder="parent@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="studentEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Student's Email</FormLabel>
              <FormControl>
                <Input placeholder="student@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" />}
          {isSubmitting ? "Verifying..." : "Next Step"}
        </Button>
      </form>
    </Form>
  );
}
