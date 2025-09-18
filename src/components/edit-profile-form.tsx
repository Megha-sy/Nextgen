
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const formSchema = z.object({
  studentName: z.string().min(2, {
    message: "Student name must be at least 2 characters.",
  }),
  parentName: z.string().min(2, {
    message: "Parent name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  parentEmail: z.string().email({
    message: "Please enter a valid parent email address.",
  }),
  parentPhoneNumber: z.string().min(10, {
    message: "Phone number must be at least 10 digits.",
  }),
  standard: z.string({
    required_error: "Please select a standard.",
  }).min(1, { message: "Please select a standard." }),
  place: z.string().min(2, {
    message: "Place is required.",
  }),
});

const baseStandards = [
    "LKG", "UKG", "1st", "2nd", "3rd", "4th", "5th", "6th",
    "7th", "8th", "9th", "10th", "11th", "12th"
];

const streams = {
    "11th": ["Bio-Science", "Computer Science", "Maths Commerce", "Computer Commerce", "Humanities"],
    "12th": ["Bio-Science", "Computer Science", "Maths Commerce", "Computer Commerce", "Humanities"]
};

type StreamKey = keyof typeof streams;

export function EditProfileForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState("");
  const [selectedStream, setSelectedStream] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: "",
      parentName: "",
      email: "",
      parentEmail: "",
      parentPhoneNumber: "",
      standard: "",
      place: "",
    },
  });

  useEffect(() => {
    setIsClient(true);
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      router.push("/");
      return;
    }

    const userDetailsRaw = localStorage.getItem("userDetails");
    if (userDetailsRaw) {
      try {
        const userDetails = JSON.parse(userDetailsRaw);
        form.reset(userDetails);
        
        const standardValue = userDetails.standard || "";
        const gradeMatch = standardValue.match(/^(11th|12th)/);
        if (gradeMatch) {
            const grade = gradeMatch[0];
            setSelectedGrade(grade);
            const streamMatch = standardValue.match(/\(([^)]+)\)/);
            if (streamMatch) {
                setSelectedStream(streamMatch[1]);
            }
        } else {
            setSelectedGrade(standardValue);
        }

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

  const handleGradeChange = (value: string, fieldChange: (value: string) => void) => {
    setSelectedGrade(value);
    setSelectedStream(""); // Reset stream when grade changes
    if (value in streams) {
        fieldChange(""); // Clear field value to force stream selection
    } else {
        fieldChange(value);
    }
  };

  const handleStreamChange = (value: string, fieldChange: (value: string) => void) => {
      setSelectedStream(value);
      if (selectedGrade && value) {
        fieldChange(`${selectedGrade} (${value})`);
      }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const allUsersRaw = localStorage.getItem("allUsers");
      let allUsers = allUsersRaw ? JSON.parse(allUsersRaw) : [];
      
      const currentUserDetailsRaw = localStorage.getItem("userDetails");
      if (!currentUserDetailsRaw) {
        throw new Error("No current user session found.");
      }
      const currentUserEmail = JSON.parse(currentUserDetailsRaw).email;

      // Find index of current user to update
      const userIndex = allUsers.findIndex((user: any) => user.email.toLowerCase() === currentUserEmail.toLowerCase());

      if (userIndex !== -1) {
        // Keep password from old record
        const updatedUser = { ...allUsers[userIndex], ...values };
        allUsers[userIndex] = updatedUser;
        localStorage.setItem("allUsers", JSON.stringify(allUsers));
        // Update current session details as well
        localStorage.setItem("userDetails", JSON.stringify(updatedUser));
      } else {
         throw new Error("Could not find user to update.");
      }


      toast({
        title: "Profile Updated!",
        description: "Your information has been saved successfully.",
      });

      router.push("/home");
      router.refresh(); // Refresh to ensure header shows new name if changed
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
          name="studentName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Student Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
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
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Student Email</FormLabel>
              <FormControl>
                <Input placeholder="student@example.com" {...field} disabled />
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
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="standard"
            render={({ field }) => (
              <FormItem className="col-span-2 sm:col-span-1">
                <FormLabel>Standard</FormLabel>
                 <Select onValueChange={(value) => handleGradeChange(value, field.onChange)} value={selectedGrade}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a standard" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {baseStandards.map(standard => (
                        <SelectItem key={standard} value={standard}>{standard.endsWith('th') || standard.endsWith('st') || standard.endsWith('nd') || standard.endsWith('rd') ? `${standard} Standard` : standard}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
           {selectedGrade && selectedGrade in streams && (
             <FormField
                control={form.control}
                name="standard"
                render={({ field }) => (
                <FormItem className="col-span-2 sm:col-span-1">
                    <FormLabel>Stream</FormLabel>
                    <Select onValueChange={(value) => handleStreamChange(value, field.onChange)} value={selectedStream}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Select a stream" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {(streams[selectedGrade as StreamKey] || []).map(stream => (
                                <SelectItem key={stream} value={stream}>{stream}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <FormMessage/>
                </FormItem>
                )}
            />
           )}
          <FormField
            control={form.control}
            name="place"
            render={({ field }) => (
              <FormItem className="col-span-2 sm:col-span-1">
                <FormLabel>Place</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. New York" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin mr-2" />}
          {isSubmitting ? "Saving Changes..." : "Save Changes"}
        </Button>
      </form>
    </Form>
  );
}
