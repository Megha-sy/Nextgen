
import { Header } from "@/components/header";
import { ChangePasswordForm } from "@/components/change-password-form";

export default function ChangePasswordPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-lg space-y-6">
              <div className="space-y-2 text-center">
                <h1 className="text-3xl font-bold font-headline">Change Your Password</h1>
                <p className="text-muted-foreground">
                  Enter your current password and a new one to update your account.
                </p>
              </div>
              <ChangePasswordForm />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
