// src/components/auth/sign-in-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

import { signInSchema, type SignInInput } from "@/schemas/auth.schema";
import { signInAction } from "@/actions/auth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";
import { Loader2, Eye, EyeOff, AlertCircle, Mail } from "lucide-react";

export function SignInForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = async (values: SignInInput) => {
    setServerError(null);
    setUnverifiedEmail(null);
    const result = await signInAction(values);

    if (!result.success) {
      if (result.error.startsWith("EMAIL_NOT_CONFIRMED:")) {
        setUnverifiedEmail(result.error.replace("EMAIL_NOT_CONFIRMED:", ""));
        return;
      }
      setServerError(result.error);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  if (unverifiedEmail) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-muted px-6 py-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <Mail className="h-7 w-7 text-primary" />
        </div>
        <div className="space-y-1.5">
          <h3 className="font-semibold text-foreground">
            Email belum diverifikasi
          </h3>
          <p className="text-sm text-muted-foreground">
            Cek email di{" "}
            <span className="font-medium text-foreground">
              {unverifiedEmail}
            </span>{" "}
            dan klik link verifikasi yang sudah dikirim.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setUnverifiedEmail(null)}
          className="text-xs text-primary underline-offset-4 hover:underline"
        >
          Kembali ke login
        </button>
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
          <Input
            id="email"
            type="email"
            placeholder="kamu@example.com"
            {...register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>

        <Field data-invalid={!!errors.password}>
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor="password">Password</FieldLabel>
          </div>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password kamu"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          <FieldError errors={[errors.password]} />
        </Field>
      </FieldGroup>

      <div className="flex justify-end">
        <Link
          href="/forgot-password"
          className="text-sm text-primary hover:underline underline-offset-4"
        >
          Lupa password?
        </Link>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Masuk...
          </>
        ) : (
          "Masuk"
        )}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Belum punya akun?{" "}
        <Link
          href="/sign-up"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Daftar gratis
        </Link>
      </p>
    </form>
  );
}
