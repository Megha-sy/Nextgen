
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { QrCodeDisplay } from "@/components/qr-code";

export default function LoginQrCodePage() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // If user is already logged in, redirect them to home
    if (localStorage.getItem("isLoggedIn") === "true") {
      router.replace("/home");
    }
  }, [router]);

  if (!isClient) {
    return null;
  }

  // In a real application, this value would be dynamic and secure.
  const loginUrl = typeof window !== 'undefined' ? `${window.location.origin}/` : '';

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 md:py-24">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="font-headline">Parent Login</CardTitle>
            <CardDescription>
              Scan the QR code with your device to log in. This will open the login page where you can use your child's credentials to access their dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            {loginUrl ? <QrCodeDisplay url={loginUrl} /> : <p>Generating QR Code...</p>}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
