"use server";

import { createClient } from "@/lib/supabase/server";
import prisma from "@/lib/prisma";
import { signUpSchema, signInSchema, forgotPasswordSchema, resetPasswordSchema } from "@/schemas/auth.schema";
import { redirect } from "next/navigation";
import { z } from "zod";

type ActionResult<T = void> =
  | { success: true; data?: T }
  | { success: false; error: string };

// ============================================================
// SIGN UP
// ============================================================
export async function signUpAction(
  formData: z.infer<typeof signUpSchema>
): Promise<ActionResult<{ email: string }>> {
  const parsed = signUpSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0].message };
  }

  const { name, email, password, university } = parsed.data;
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name, university },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
    },
  });

  if (error) {
    if (error.message.includes("already registered")) {
      return { success: false, error: "Email sudah terdaftar. Silakan login." };
    }
    return { success: false, error: error.message };
  }

  // identities.length === 0 → email sudah terdaftar DAN sudah terverifikasi
  // Supabase tidak return error untuk kasus ini demi keamanan (mencegah user enumeration)
  if (data.user && data.user.identities?.length === 0) {
    return {
      success: false,
      error: "Email sudah terdaftar. Silakan login.",
    };
  }

  // Kalau belum verifikasi, Supabase kirim ulang email otomatis dan return user normal
  return { success: true, data: { email } };
}

// ============================================================
// RESEND VERIFICATION EMAIL
// ============================================================
export async function resendVerificationAction(
  email: string
): Promise<ActionResult> {
  const supabase = await createClient();

  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
    },
  });

  if (error) {
    if (error.message.includes("exceed rate limit") || error.message.includes("429")) {
      return {
        success: false,
        error: "Terlalu banyak percobaan. Tunggu beberapa menit.",
      };
    }
    return { success: false, error: error.message };
  }

  return { success: true };
}

// ============================================================
// SIGN IN
// ============================================================
export async function signInAction(
  formData: z.infer<typeof signInSchema>
): Promise<ActionResult> {
  const parsed = signInSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0].message };
  }

  const { email, password } = parsed.data;
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.message.includes("Email not confirmed")) {
      return { success: false, error: "EMAIL_NOT_CONFIRMED:" + email };
    }
    if (
      error.message.includes("Invalid login credentials") ||
      error.message.includes("invalid_credentials")
    ) {
      return { success: false, error: "Email atau password salah." };
    }
    return { success: false, error: error.message };
  }

  return { success: true };
}

// ============================================================
// FORGOT PASSWORD — kirim reset link ke email
// ============================================================
export async function forgotPasswordAction(
  formData: z.infer<typeof forgotPasswordSchema>
): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0].message };
  }

  const { email } = parsed.data;
  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?type=recovery`,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  // Selalu return success agar tidak leak info user terdaftar atau tidak
  return { success: true };
}

// ============================================================
// RESET PASSWORD — update password baru setelah klik link
// ============================================================
export async function resetPasswordAction(
  formData: z.infer<typeof resetPasswordSchema>
): Promise<ActionResult> {
  const parsed = resetPasswordSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0].message };
  }

  const { password } = parsed.data;
  const supabase = await createClient();

  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    if (error.message.includes("same password")) {
      return {
        success: false,
        error: "Password baru tidak boleh sama dengan yang lama.",
      };
    }
    return { success: false, error: error.message };
  }

  return { success: true };
}

// ============================================================
// SYNC USER — dipanggil dari auth/callback
// ============================================================
export async function syncUserAction(): Promise<ActionResult> {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { success: false, error: "Sesi tidak valid." };
  }

  try {
    await prisma.$transaction(async (tx) => {
      const existingProfile = await tx.profile.findUnique({
        where: { userId: user.id },
      });

      if (!existingProfile) {
        const name = (user.user_metadata?.name as string) ?? "Pengguna Baru";
        const university = (user.user_metadata?.university as string) ?? null;

        await tx.user.upsert({
          where: { id: user.id },
          create: { id: user.id, email: user.email!, role: "USER" },
          update: {},
        });

        await tx.profile.create({
          data: { userId: user.id, name, university },
        });

        await tx.wallet.create({
          data: {
            userId: user.id,
            availableBalance: 0,
            heldBalance: 0,
            totalEarned: 0,
          },
        });
      }
    });
  } catch (dbError) {
    console.error("[syncUserAction] DB error:", dbError);
    return { success: false, error: "Gagal menyimpan data." };
  }

  return { success: true };
}

// ============================================================
// SIGN OUT
// ============================================================
export async function signOutAction(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/sign-in");
}