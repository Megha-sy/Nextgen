
import { Header } from "@/components/header";
import { ChangeParentPasswordForm } from "@/components/change-parent-password-form";

export default function ChangeParentPasswordPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-lg space-y-6">
              <div className="space-y-2 text-center">
                <h1 className="text-3xl font-bold font-headline">Change Parent Password</h1>
                <p className="text-muted-foreground">
                  Update your parent access password below.
                </p>
              </div>
              <ChangeParentPasswordForm />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
