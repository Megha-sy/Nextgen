
"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Bell, BookCheck, LogOut, User, KeyRound, FileCheck, HeartHandshake, Clapperboard, Sparkles, Edit, UserCog, Star, History } from "lucide-react";
import { notifications, type Notification } from "@/lib/notifications.tsx";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const [studentName, setStudentName] = useState("My Account");
  const [parentName, setParentName] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // This effect will run on the client side
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
      const userDetailsRaw = localStorage.getItem("userDetails");
      if (userDetailsRaw) {
        const userDetails = JSON.parse(userDetailsRaw);
        if (userDetails && userDetails.studentName) {
          setStudentName(userDetails.studentName);
        }
      }
      const storedParentName = localStorage.getItem("parentName");
      setParentName(storedParentName);
      setUnreadCount(notifications.length);
    } else {
      setParentName(null);
      setStudentName("My Account");
    }
  }, [pathname]); // Rerun when path changes to update login status

  const handleLogout = () => {
    // Selectively remove session items instead of clearing all storage
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("parentName");
    
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
    router.push("/");
    router.refresh(); // Force a refresh to update header state
  };

  const renderNotificationItem = (notification: Notification) => {
    const content = (
      <div className="flex items-start gap-3 whitespace-normal">
        {notification.icon}
        <div className="grid gap-1">
          <p className="font-semibold">{notification.title}</p>
          <p className="text-xs text-muted-foreground">{notification.description}</p>
        </div>
      </div>
    );

    if (notification.href) {
      return (
        <Link href={notification.href} passHref>
          {content}
        </Link>
      );
    }

    return content;
  };
  
  const studentNavLinks = [
    { href: "/home", label: "Home" },
    { href: "/subjects", label: "Subjects" },
    { href: "/resources", label: "Resources" },
    { href: "/sessions", label: "Live" },
    { href: "/progress", label: "Progress" },
    { href: "/blog", label: "Blog" },
  ];

  const parentNavLinks = [
    { href: "/home", label: "Home" },
    { href: "/subjects", label: "Subjects" },
    { href: "/sessions", label: "Live Schedule" },
    { href: "/progress", label: "Student Progress" },
  ];
  
  const publicNavLinks = [
    { href: "/home", label: "Home" },
    { href: "/subjects", label: "Subjects" },
    { href: "/resources", label: "Resources" },
    { href: "/blog", label: "Blog" },
  ];

  const navLinks = parentName ? parentNavLinks : studentNavLinks;

  // Don't render header for login/signup pages if you want a cleaner look,
  // or adjust based on your needs. For now, we'll show it everywhere.
  if (pathname === '/login-qrcode') return null;

  return (
    <header className="px-4 lg:px-6 h-14 flex items-center bg-card border-b sticky top-0 z-50">
      <Link href="/home" className="flex items-center justify-center" prefetch={false}>
        <Logo className="h-6 w-6 text-primary" />
        <span className="sr-only">Next Gen</span>
      </Link>
      <div className="ml-4 flex-1">
        <h1 className="text-lg font-semibold font-headline">Next Gen</h1>
        {parentName && <p className="text-xs text-muted-foreground -mt-1">Parent View: {parentName}</p>}
      </div>
      <nav className="ml-auto flex items-center gap-2 sm:gap-4">
        {isLoggedIn ? (
          <>
            {navLinks.map(link => (
              <Button key={link.href} variant={pathname === link.href ? "secondary" : "ghost"} asChild>
                <Link href={link.href} className="text-sm font-medium" prefetch={false}>
                  {link.label}
                </Link>
              </Button>
            ))}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  {parentName ? <UserCog/> : <User />}
                  <span className="sr-only">Account</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {parentName ? (
                  <>
                     <DropdownMenuLabel className="flex justify-between items-center">
                        <span>{parentName}'s Account</span>
                        <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
                            <Link href="/parent-profile">
                                <Edit className="h-4 w-4" />
                                <span className="sr-only">Edit Profile</span>
                            </Link>
                        </Button>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">Student: {studentName}</DropdownMenuLabel>
                     <DropdownMenuItem asChild>
                      <Link href="/change-parent-password">
                        <KeyRound className="mr-2 h-4 w-4" />
                        <span>Change Parent Password</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/subscription-history">
                        <History className="mr-2 h-4 w-4" />
                        <span>Subscription History</span>
                      </Link>
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuLabel className="flex justify-between items-center">
                        <span>{studentName}'s Account</span>
                        <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
                            <Link href="/edit-profile">
                                <Edit className="h-4 w-4" />
                                <span className="sr-only">Edit Profile</span>
                            </Link>
                        </Button>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                        <Link href="/attendance">
                            <FileCheck className="mr-2 h-4 w-4" />
                            <span>My Attendance</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/special-request">
                            <Sparkles className="mr-2 h-4 w-4" />
                            <span>Special Requests</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/counseling">
                            <HeartHandshake className="mr-2 h-4 w-4" />
                            <span>Request Counseling</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/rate-tutor">
                            <Star className="mr-2 h-4 w-4" />
                            <span>Rate Tutors</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/subscription-history">
                        <History className="mr-2 h-4 w-4" />
                        <span>Subscription History</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/change-password">
                        <KeyRound className="mr-2 h-4 w-4" />
                        <span>Change Password</span>
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon" className="relative">
                        <Bell />
                        {unreadCount > 0 && (
                            <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 justify-center p-0">{unreadCount}</Badge>
                        )}
                        <span className="sr-only">Notifications</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                    <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {notifications.length > 0 ? (
                        notifications.map(notification => (
                            <DropdownMenuItem key={notification.id} asChild={!!notification.href} disabled={!notification.href} className="cursor-pointer data-[disabled]:cursor-not-allowed data-[disabled]:opacity-70">
                                {renderNotificationItem(notification)}
                            </DropdownMenuItem>
                        ))
                    ) : (
                        <p className="p-4 text-sm text-center text-muted-foreground">No new notifications.</p>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <>
             {publicNavLinks.map(link => (
                <Button key={link.href} variant={pathname === link.href ? "secondary" : "ghost"} asChild>
                    <Link href={link.href}>{link.label}</Link>
                </Button>
             ))}
             <Button variant="ghost" asChild>
                 <Link href="/">Login</Link>
             </Button>
             <Button asChild>
                <Link href="/signup">Sign Up</Link>
             </Button>
          </>
        )}
      </nav>
    </header>
  );
}
