"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import Link from "next/link";

import { signUpSchema, type SignUpInput } from "@/schemas/auth.schema";
import { signUpAction, resendVerificationAction } from "@/actions/auth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Loader2,
  Eye,
  EyeOff,
  AlertCircle,
  Mail,
  RefreshCw,
} from "lucide-react";

export function SignUpForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      university: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: SignUpInput) => {
    setServerError(null);
    const result = await signUpAction(values);
    if (!result.success) {
      setServerError(result.error);
      return;
    }
    setEmailSent(values.email);
  };

  const handleResend = async () => {
    if (!emailSent || isResending) return;
    setIsResending(true);
    setResendMessage(null);
    const result = await resendVerificationAction(emailSent);
    setResendMessage(
      result.success
        ? "Link verifikasi baru sudah dikirim. Cek email kamu."
        : result.error,
    );
    setIsResending(false);
  };

  if (emailSent) {
    return (
      <div className="space-y-4">
        <div className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-muted px-6 py-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <Mail className="h-7 w-7 text-primary" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-foreground">Cek email kamu!</h3>
            <p className="text-sm text-muted-foreground">
              Kami mengirim link verifikasi ke{" "}
              <span className="font-medium text-foreground">{emailSent}</span>.
              Klik link tersebut untuk mengaktifkan akun kamu.
            </p>
          </div>
        </div>

        {resendMessage && (
          <Alert
            variant={
              resendMessage.includes("dikirim") ? "default" : "destructive"
            }
          >
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{resendMessage}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-1.5 text-center text-xs text-muted-foreground">
          <p>
            Tidak menerima email? Cek folder spam atau{" "}
            <button
              type="button"
              onClick={handleResend}
              disabled={isResending}
              className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline disabled:opacity-50"
            >
              {isResending ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <RefreshCw className="h-3 w-3" />
              )}
              kirim ulang
            </button>
          </p>
          <p>
            Email salah?{" "}
            <button
              type="button"
              onClick={() => {
                setEmailSent(null);
                setResendMessage(null);
              }}
              className="text-primary underline-offset-4 hover:underline"
            >
              Daftar ulang
            </button>
          </p>
        </div>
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
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="name">Nama Lengkap</FieldLabel>
          <Input id="name" placeholder="John Doe" {...register("name")} />
          <FieldError errors={[errors.name]} />
        </Field>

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

        <Field data-invalid={!!errors.university}>
          <FieldLabel htmlFor="university">Kampus</FieldLabel>
          <Controller
            name="university"
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value ?? ""}>
                <SelectTrigger id="university">
                  <SelectValue placeholder="Pilih kampus kamu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Indralaya">
                    Unsri Indralaya
                  </SelectItem>
                  <SelectItem value="Palembang">
                    Unsri Palembang
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          <FieldError errors={[errors.university]} />
        </Field>

        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Min. 8 karakter"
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

        <Field data-invalid={!!errors.confirmPassword}>
          <FieldLabel htmlFor="confirmPassword">Konfirmasi Password</FieldLabel>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              placeholder="Ulangi password"
              {...register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showConfirm ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          <FieldError errors={[errors.confirmPassword]} />
        </Field>
      </FieldGroup>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Mendaftar...
          </>
        ) : (
          "Daftar Sekarang"
        )}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Sudah punya akun?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Masuk
        </Link>
      </p>
    </form>
  );
}
