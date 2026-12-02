"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { FormInput } from "@/components/common/form";
import { useRegister } from "@/hooks/use-auth";
import { registerSchema } from "@/lib/validators/auth";
import { postLoginRedirect } from "@/lib/redirects";
import { routes } from "@/lib/routes";
import { applyServerErrors } from "./form-error-handling";

export function RegisterForm() {
  const router = useRouter();
  const next = useSearchParams().get("next");
  const registerUser = useRegister();
  const [formError, setFormError] = useState(null);

  const form = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", phone: "", password: "", confirmPassword: "" },
  });

  const onSubmit = form.handleSubmit(({ confirmPassword: _confirm, ...values }) => {
    setFormError(null);
    registerUser.mutate(values, {
      onSuccess: (user) => {
        toast.success("Account created. Welcome!");
        router.replace(postLoginRedirect(user, next));
      },
      onError: (error) =>
        setFormError(applyServerErrors(error, form.setError, ["name", "email", "phone", "password"])),
    });
  });

  const loginHref = next ? `${routes.login}?next=${encodeURIComponent(next)}` : routes.login;

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
        <p className="text-sm text-muted-foreground">Track orders, save addresses and check out faster</p>
      </div>

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        {formError && (
          <Alert variant="destructive">
            <AlertDescription>{formError}</AlertDescription>
          </Alert>
        )}
        <FormInput control={form.control} name="name" label="Full name" autoComplete="name" autoFocus required />
        <FormInput
          control={form.control}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />
        <FormInput
          control={form.control}
          name="phone"
          label="Phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          description="Optional. Used for delivery updates."
        />
        <FormInput
          control={form.control}
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          description="At least 8 characters, with a letter and a number."
          required
        />
        <FormInput
          control={form.control}
          name="confirmPassword"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          required
        />
        <Button type="submit" size="lg" className="mt-2 h-11 w-full rounded-full" disabled={registerUser.isPending}>
          {registerUser.isPending && <Spinner data-icon="inline-start" />}
          Create account
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href={loginHref} className="font-medium text-primary hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
