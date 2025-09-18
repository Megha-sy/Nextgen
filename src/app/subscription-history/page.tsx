
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, History, Lock, CalendarClock, CircleDollarSign, User, Book } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format, parseISO, isAfter } from "date-fns";
import type { PurchasedSubjectInfo } from "@/lib/types";
import { subjects as allSubjectsData } from "@/lib/subjects";

export default function SubscriptionHistoryPage() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [history, setHistory] = useState<PurchasedSubjectInfo[]>([]);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
        const historyRaw = localStorage.getItem('purchasedSubjects');
        if (historyRaw) {
            try {
                const parsedHistory: PurchasedSubjectInfo[] = JSON.parse(historyRaw);
                // Sort by most recent purchase date
                parsedHistory.sort((a, b) => new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime());
                setHistory(parsedHistory);
            } catch (e) {
                console.error("Failed to parse subscription history", e);
            }
        }
    } else {
        router.push("/");
    }
  }, [router]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="outline" size="icon" asChild>
              <Link href="/home">
                <ArrowLeft />
                <span className="sr-only">Back to Home</span>
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                Subscription History
              </h1>
              <p className="text-muted-foreground">
                A complete record of all your subject pack purchases.
              </p>
            </div>
          </div>
          
          <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <History /> Purchase History
                </CardTitle>
                <CardDescription>
                    Here is a list of all your subject subscriptions.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {isLoggedIn && history.length > 0 ? (
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Subject</TableHead>
                                <TableHead>Tutor</TableHead>
                                <TableHead>Purchase Date</TableHead>
                                <TableHead>Expiry Date</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead className="text-right">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {history.map((sub) => {
                                const subjectDetails = allSubjectsData.find(s => s.id === sub.id);
                                const expiryDate = parseISO(sub.expiryDate);
                                const isActive = isAfter(expiryDate, new Date());
                                const displayPrice = sub.pricePaid !== undefined ? sub.pricePaid : subjectDetails?.price;


                                return (
                                <TableRow key={`${sub.id}-${sub.purchaseDate}`}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-2">
                                           <Book className="h-4 w-4 text-muted-foreground"/>
                                           <span>{subjectDetails?.title || `Subject ID: ${sub.id}`}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <User className="h-4 w-4 text-muted-foreground"/>
                                            <span>{sub.tutor || 'N/A'}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{format(parseISO(sub.purchaseDate), "dd MMM yyyy")}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                           <CalendarClock className="h-4 w-4 text-muted-foreground"/>
                                           <span>{format(expiryDate, "dd MMM yyyy")}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <CircleDollarSign className="h-4 w-4 text-muted-foreground"/>
                                            <span>
                                                {displayPrice !== undefined ? `₹${displayPrice}` : 'N/A'}
                                                {sub.pricePaid === undefined && subjectDetails && <Badge variant="outline" className="ml-2">Base</Badge>}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant={isActive ? 'default' : 'destructive'} className={isActive ? "bg-green-100 text-green-800" : ""}>
                                            {isActive ? 'Active' : 'Expired'}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                ) : (
                    <div className="text-center py-16 border rounded-lg">
                        <h3 className="text-2xl font-semibold">No Subscription History Found</h3>
                        <p className="text-muted-foreground mt-2">
                            When you purchase a subject pack, your transaction details will appear here.
                        </p>
                        <Button asChild variant="link" className="mt-2">
                            <Link href="/subjects">Browse Subjects</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
