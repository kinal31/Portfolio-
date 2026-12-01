"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircleIcon, CheckCircle2Icon, SendIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { socials } from "@/content/site";
import { contactSchema, type ContactValues } from "@/lib/schemas";
import { cn } from "cn";

type FieldProps = {
  label: string;
  name: keyof ContactValues;
  type?: string;
  error?: string;
  children: React.ReactNode;
};

function Field({ label, name, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>{label}</Label>
      {children}
      {error && (
        <p
          role="alert"
          className="flex items-center gap-1.5 text-small font-medium text-destructive"
        >
          <AlertCircleIcon aria-hidden className="size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
  });

  function onSubmit(values: ContactValues) {
    // Honeypot filled → bot; pretend success, do nothing.
    if (values.website) {
      setSent(true);
      return;
    }

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      "",
      values.message,
    ].join("\n");

    window.location.assign(
      `mailto:${socials.email}?subject=${encodeURIComponent(
        values.subject
      )}&body=${encodeURIComponent(body)}`
    );
    setSent(true);
  }

  if (sent) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-xl border border-border bg-background/40 p-8 text-center"
      >
        <CheckCircle2Icon aria-hidden className="size-8 text-primary" />
        <p className="text-h3 font-heading">Your email app should be open.</p>
        <p className="max-w-prose text-small opacity-80">
          The message is pre-filled — hit send and I&apos;ll get back to you
          soon. You can also reach me directly at{" "}
          <a
            href={`mailto:${socials.email}`}
            className="font-medium underline underline-offset-4"
          >
            {socials.email}
          </a>
          .
        </p>
        <Button
          variant="outline"
          className="mt-2 h-11 rounded-xl border-primary bg-card px-6 text-sm font-medium text-primary hover:bg-accent"
          onClick={() => setSent(false)}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >
      {/* Honeypot — hidden from humans */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name?.message}>
          <Input
            id="name"
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className={cn(
              "h-11 rounded-xl bg-background/50 px-4",
              errors.name && "border-destructive"
            )}
            {...register("name")}
          />
        </Field>

        <Field label="Email" name="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className={cn(
              "h-11 rounded-xl bg-background/50 px-4",
              errors.email && "border-destructive"
            )}
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="Subject" name="subject" error={errors.subject?.message}>
        <Input
          id="subject"
          placeholder="What's this about?"
          aria-invalid={!!errors.subject}
          className={cn(
            "h-11 rounded-xl bg-background/50 px-4",
            errors.subject && "border-destructive"
          )}
          {...register("subject")}
        />
      </Field>

      <Field label="Message" name="message" error={errors.message?.message}>
        <Textarea
          id="message"
          placeholder="Tell me about your project or opportunity…"
          rows={6}
          aria-invalid={!!errors.message}
          className={cn(
            "min-h-36 rounded-xl bg-background/50 px-4 py-3",
            errors.message && "border-destructive"
          )}
          {...register("message")}
        />
      </Field>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-11 self-start rounded-xl px-6 text-sm font-medium"
      >
        <SendIcon aria-hidden className="size-4" />
        Send message
      </Button>
    </form>
  );
}
