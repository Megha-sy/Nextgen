import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CalendarCheck, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Next Gen",
  description: "Unlock Your Potential with Personalized Online Tutoring.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
         <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
          <Button asChild size="icon" className="h-14 w-14 rounded-full shadow-lg">
            <Link href="/monthly-plan">
              <CalendarCheck className="h-6 w-6" />
              <span className="sr-only">Monthly Planner</span>
            </Link>
          </Button>
          <Button asChild size="icon" className="h-14 w-14 rounded-full shadow-lg">
            <Link href="/chat">
              <MessageSquare className="h-6 w-6" />
              <span className="sr-only">Chat with a Tutor</span>
            </Link>
          </Button>
        </div>
      </body>
    </html>
  );
}
