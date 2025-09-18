
"use client";

import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { Subject } from "@/lib/subjects";
import type { Course } from "@/lib/courses";
import { Wallet, CreditCard, Landmark, CircleDollarSign, User, BadgePercent } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { addMonths, isAfter, parseISO } from "date-fns";
import type { PurchasedSubjectInfo } from "@/lib/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


interface PaymentDialogProps {
  isOpen: boolean;
  onClose: (wasPurchaseMade?: boolean) => void;
  subject?: Subject;
  course?: Course;
}

const itemPrice = 999; // Price per month in Rupees

const discounts: Record<string, { percentage: number; label: string }> = {
  "3": { percentage: 0.10, label: "10% off" },
  "6": { percentage: 0.15, label: "15% off" },
  "12": { percentage: 0.20, label: "20% off" },
};


export function PaymentDialog({ isOpen, onClose, subject, course }: PaymentDialogProps) {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [duration, setDuration] = useState("1");
  const [customMonths, setCustomMonths] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const [selectedTutor, setSelectedTutor] = useState<string>("");

  const item = subject || course;
  const isSubjectPurchase = !!subject;
  
  useEffect(() => {
    // When the dialog opens with a subject, if there's an existing purchase,
    // pre-fill the selected tutor to provide a smoother renewal experience.
    if (isOpen && subject) {
      const purchasedSubjects: PurchasedSubjectInfo[] = JSON.parse(localStorage.getItem('purchasedSubjects') || '[]');
      const existingPurchase = purchasedSubjects.find(p => p.id === subject.id);
      if (existingPurchase?.tutor) {
        setSelectedTutor(existingPurchase.tutor);
      }
    }
  }, [isOpen, subject]);

  const { originalPrice, discountAmount, finalPrice } = useMemo(() => {
    const months = duration === 'custom' ? customMonths : parseInt(duration, 10);
    if (isNaN(months) || months < 1) return { originalPrice: 0, discountAmount: 0, finalPrice: 0 };
    
    const original = months * itemPrice;
    
    const discountInfo = duration === 'custom' ? null : discounts[duration];
    const discountPercentage = discountInfo ? discountInfo.percentage : 0;
    const discount = original * discountPercentage;
    
    const final = original - discount;
    
    return { originalPrice: original, discountAmount: discount, finalPrice: final };
  }, [duration, customMonths]);

  const handlePayment = () => {
    if (!item) return;

    if (isSubjectPurchase && !selectedTutor) {
        toast({
            variant: "destructive",
            title: "Tutor Not Selected",
            description: "Please select a tutor before proceeding.",
        });
        return;
    }

    setIsProcessing(true);
    const months = duration === 'custom' ? customMonths : parseInt(duration, 10);
    
    setTimeout(() => {
      const purchasedSubjects: PurchasedSubjectInfo[] = JSON.parse(localStorage.getItem('purchasedSubjects') || '[]');
      const existingPurchaseIndex = purchasedSubjects.findIndex((p: any) => p.id === item.id);

      if (existingPurchaseIndex > -1) {
        // Renewal: Add months to the current expiry date
        const existingPurchase = purchasedSubjects[existingPurchaseIndex];
        const currentExpiry = (existingPurchase && existingPurchase.expiryDate) ? parseISO(existingPurchase.expiryDate) : new Date();

        // If the subscription has expired, renew from today. Otherwise, extend from the expiry date.
        const renewalBaseDate = isAfter(currentExpiry, new Date()) ? currentExpiry : new Date();
        const newExpiryDate = addMonths(renewalBaseDate, months);
        
        purchasedSubjects[existingPurchaseIndex] = {
            ...existingPurchase,
            pricePaid: finalPrice,
            durationInMonths: months,
            expiryDate: newExpiryDate.toISOString(),
            purchaseDate: new Date().toISOString(), // Update purchase date to reflect renewal time
            tutor: isSubjectPurchase ? selectedTutor || existingPurchase.tutor : undefined
        };
      } else {
        // New Purchase: Set expiry from today
        const newExpiryDate = addMonths(new Date(), months);
        const newPurchase: PurchasedSubjectInfo = {
          id: item.id,
          purchaseDate: new Date().toISOString(),
          expiryDate: newExpiryDate.toISOString(),
          tutor: isSubjectPurchase ? selectedTutor : undefined,
          pricePaid: finalPrice,
          durationInMonths: months,
        };
        purchasedSubjects.push(newPurchase);
      }
      
      localStorage.setItem('purchasedSubjects', JSON.stringify(purchasedSubjects));

      toast({
        title: "Payment Successful!",
        description: `Your subscription for ${item.title} has been updated.`,
      });
      setIsProcessing(false);
      onClose(true);
    }, 1500);
  };

  if (!item) return null;

  return (
    <Dialog open={isOpen} onOpenChange={() => onClose(false)}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2"><Wallet/> Purchase Pack</DialogTitle>
          <DialogDescription>
            Select a subscription duration for the <span className="font-semibold text-foreground">{item.title}</span> pack.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
                {discountAmount > 0 && (
                    <p className="text-sm text-muted-foreground">Original Price: <span className="line-through">₹{originalPrice}</span></p>
                )}
                <p className="text-4xl font-bold">₹{finalPrice}</p>
                {discountAmount > 0 && (
                    <p className="text-sm font-semibold text-green-600">You save ₹{discountAmount}!</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">(Base price: ₹{itemPrice}/month)</p>
            </div>
            
            {isSubjectPurchase && subject.tutors.length > 0 && (
              <div className="space-y-2">
                <Label htmlFor="tutor-select">Select a Tutor</Label>
                <Select value={selectedTutor} onValueChange={setSelectedTutor}>
                  <SelectTrigger id="tutor-select">
                    <SelectValue placeholder="Choose a tutor" />
                  </SelectTrigger>
                  <SelectContent>
                    {subject.tutors.map((tutorName) => (
                      <SelectItem key={tutorName} value={tutorName}>
                        <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span>{tutorName}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
                <Label>Select Subscription Duration</Label>
                <RadioGroup value={duration} onValueChange={setDuration} className="grid grid-cols-3 gap-4">
                    <div>
                        <RadioGroupItem value="1" id="m1" className="peer sr-only" />
                        <Label htmlFor="m1" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">1 Month</Label>
                    </div>
                     {Object.entries(discounts).map(([months, discountInfo]) => (
                        <div key={months}>
                            <RadioGroupItem value={months} id={`m${months}`} className="peer sr-only" />
                            <Label htmlFor={`m${months}`} className="relative flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                <span className="absolute -top-2 -right-2 text-xs bg-destructive text-destructive-foreground px-1.5 py-0.5 rounded-full font-semibold">{discountInfo.label}</span>
                                {months} Months
                            </Label>
                        </div>
                     ))}
                    <div>
                        <RadioGroupItem value="custom" id="custom" className="peer sr-only" />
                        <Label htmlFor="custom" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">Custom</Label>
                    </div>
                </RadioGroup>
            </div>

            {duration === 'custom' && (
                <div className="space-y-2">
                    <Label htmlFor="custom-months">Number of Months</Label>
                    <Input 
                        id="custom-months" 
                        type="number" 
                        min="1" 
                        value={customMonths}
                        onChange={(e) => setCustomMonths(parseInt(e.target.value, 10) || 1)}
                        placeholder="Enter number of months" 
                    />
                </div>
            )}
            
            <div className="space-y-2">
              <Label>Select Payment Method</Label>
              <RadioGroup value={paymentMethod || ""} onValueChange={setPaymentMethod} className="grid grid-cols-1 gap-2">
                <Label htmlFor="card" className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    <div className="flex items-center gap-2">
                        <CreditCard/> Credit/Debit Card
                    </div>
                    <RadioGroupItem value="card" id="card" />
                </Label>
                 <Label htmlFor="netbanking" className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    <div className="flex items-center gap-2">
                        <Landmark/> Net Banking
                    </div>
                    <RadioGroupItem value="netbanking" id="netbanking" />
                </Label>
                 <Label htmlFor="upi" className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    <div className="flex items-center gap-2">
                        <CircleDollarSign/> UPI
                    </div>
                    <RadioGroupItem value="upi" id="upi" />
                </Label>
              </RadioGroup>
            </div>
        </div>
        <DialogFooter>
            <Button onClick={handlePayment} disabled={isProcessing || finalPrice === 0 || !paymentMethod || (isSubjectPurchase && !selectedTutor)} className="w-full">
                {isProcessing ? "Processing..." : `Pay ₹${finalPrice}`}
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
