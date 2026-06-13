// src/components/auth/forgot-password-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import Link from "next/link";

import { forgotPasswordSchema, type ForgotPasswordInput } from "@/schemas/auth.schema";
import { forgotPasswordAction } from "@/actions/auth"; // kamu buat sendiri

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Field, FieldLabel, FieldError, FieldGroup } from "@/components/ui/field";
import { Loader2, AlertCircle, Mail, ArrowLeft } from "lucide-react";

export function ForgotPasswordForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (values: ForgotPasswordInput) => {
    setServerError(null);
    const result = await forgotPasswordAction(values);

    if (!result.success) {
      setServerError(result.error);
      return;
    }
    setEmailSent(values.email);
  };

  if (emailSent) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-muted px-6 py-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <Mail className="h-7 w-7 text-primary" />
        </div>
        <div className="space-y-1.5">
          <h3 className="font-semibold text-foreground">Cek email kamu!</h3>
          <p className="text-sm text-muted-foreground">
            Link reset password sudah dikirim ke{" "}
            <span className="font-medium text-foreground">{emailSent}</span>.
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          Tidak menerima email?{" "}
          <button
            type="button"
            onClick={() => setEmailSent(null)}
            className="text-primary underline-offset-4 hover:underline"
          >
            Kirim ulang
          </button>
        </p>
        <Link href="/sign-in" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {serverError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      )}

      <FieldGroup>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" type="email" placeholder="kamu@example.com" {...register("email")} />
          <FieldError errors={[errors.email]} />
        </Field>
      </FieldGroup>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Mengirim...</>
        ) : "Kirim Link Reset"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        <Link href="/sign-in" className="flex items-center justify-center gap-1 text-primary hover:underline underline-offset-4">
          <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke login
        </Link>
      </p>
    </form>
  );
}