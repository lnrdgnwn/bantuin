import { SignUpForm } from "@/components/auth/sign-up-form";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-card-foreground">Buat Akun</h1>
          <p className="text-sm text-muted-foreground">Daftar dan mulai gunakan platform</p>
        </div>
        <SignUpForm />
      </div>
    </div>
  );
}