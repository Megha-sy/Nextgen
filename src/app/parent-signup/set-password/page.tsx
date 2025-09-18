
import { Header } from "@/components/header";
import { ParentSetPasswordForm } from "@/components/parent-set-password-form";

export default function ParentSetPasswordPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-lg space-y-6">
              <div className="space-y-2 text-center">
                <h1 className="text-3xl font-bold font-headline">Set Your Parent Password</h1>
                <p className="text-muted-foreground">
                  Create a secure password for your parent account. This will be different from your child's password.
                </p>
              </div>
              <ParentSetPasswordForm />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
