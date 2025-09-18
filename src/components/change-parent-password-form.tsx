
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
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  currentPassword: z.string().min(1, { message: "Current password is required." }),
  newPassword: z.string().min(8, {
    message: "New password must be at least 8 characters.",
  }),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "New passwords do not match.",
  path: ["confirmPassword"],
});

export function ChangeParentPasswordForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const parentName = localStorage.getItem("parentName");
    if (isLoggedIn !== "true" || !parentName) {
      router.push("/");
    }
  }, [router]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    const userDetailsRaw = localStorage.getItem("userDetails");
    if (!userDetailsRaw) {
      toast({ variant: "destructive", title: "Error", description: "Not logged in." });
      router.push('/');
      return;
    }
    const userDetails = JSON.parse(userDetailsRaw);
    const storedPassword = userDetails.parentPassword;


    if (values.currentPassword !== storedPassword) {
      toast({
        variant: "destructive",
        title: "Incorrect Password",
        description: "The current password you entered is incorrect.",
      });
      setIsSubmitting(false);
      return;
    }

    if (values.currentPassword === values.newPassword) {
      toast({
        variant: "destructive",
        title: "Same Password",
        description: "Your new password cannot be the same as your current password.",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const allUsersRaw = localStorage.getItem("allUsers");
      if (!allUsersRaw) throw new Error("User database not found");
      let allUsers = JSON.parse(allUsersRaw);
      
      const userIndex = allUsers.findIndex((u: any) => u.email === userDetails.email);
      if (userIndex === -1) throw new Error("Current user not found in database");
      
      // Update password in the database
      allUsers[userIndex].parentPassword = values.newPassword;
      localStorage.setItem("allUsers", JSON.stringify(allUsers));

      // Update password in the current session
      const updatedUserDetails = { ...userDetails, parentPassword: values.newPassword };
      localStorage.setItem("userDetails", JSON.stringify(updatedUserDetails));

      toast({
        title: "Password Changed!",
        description: "Your parent password has been updated successfully.",
      });
      router.push("/home");
    } catch (error) {
      console.error("Password change failed", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem changing your password.",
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
          name="currentPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Current Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Enter your current password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="newPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>New Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Enter your new password" {...field} />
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
              <FormLabel>Confirm New Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Confirm your new password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin mr-2" />}
          {isSubmitting ? "Saving..." : "Change Password"}
        </Button>
      </form>
    </Form>
  );
}
