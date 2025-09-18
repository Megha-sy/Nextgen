
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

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

const formSchema = z.object({
  parentName: z.string().min(2, {
    message: "Parent name must be at least 2 characters.",
  }),
  parentPhoneNumber: z.string().min(10, {
    message: "Phone number must be at least 10 digits.",
  }),
});

export function ParentProfileForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      parentName: "",
      parentPhoneNumber: "",
    },
  });

  useEffect(() => {
    setIsClient(true);
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const parentName = localStorage.getItem("parentName");
    if (!isLoggedIn || !parentName) {
      router.push("/");
      return;
    }

    const userDetailsRaw = localStorage.getItem("userDetails");
    if (userDetailsRaw) {
      try {
        const userDetails = JSON.parse(userDetailsRaw);
        form.reset({
            parentName: userDetails.parentName,
            parentPhoneNumber: userDetails.parentPhoneNumber,
        });
      } catch (error) {
        console.error("Failed to parse user details from localStorage", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not load your profile data.",
        });
        router.push("/home");
      }
    }
  }, [router, toast, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const userDetailsRaw = localStorage.getItem("userDetails");
      if (userDetailsRaw) {
          const userDetails = JSON.parse(userDetailsRaw);
          const updatedDetails = {
              ...userDetails,
              parentName: values.parentName,
              parentPhoneNumber: values.parentPhoneNumber,
          };
          localStorage.setItem("userDetails", JSON.stringify(updatedDetails));
          localStorage.setItem("parentName", values.parentName);

          toast({
            title: "Profile Updated!",
            description: "Your information has been saved successfully.",
          });

          router.push("/home");
          router.refresh(); 
      }
    } catch (error) {
      console.error("Profile update failed", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isClient) {
    return null;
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
          name="parentPhoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Parent Phone Number</FormLabel>
              <FormControl>
                <Input placeholder="e.g. +1 234 567 890" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin mr-2" />}
          {isSubmitting ? "Saving Changes..." : "Save Changes"}
        </Button>
      </form>
    </Form>
  );
}
