"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { ContactFormSchema } from "./emailSchema";
import { ContactEmailTemplate } from "@/email/ContactEmailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY);
const SENDER = "hello@yichangteh.com"; // must stay on the Resend-verified domain
const INBOX = "eric_tyc@hotmail.com";

const LIMIT = 3;
const WINDOW_MS = 10 * 60 * 1000;
// ponytail: in-memory, so per serverless instance and reset on cold start.
// Move to Upstash/Vercel KV, or add Cloudflare Turnstile, if bots get through.
const recentSends = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recentSends.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= LIMIT) return true;
  recentSends.set(ip, [...hits, now]);
  return false;
}

type ContactFormInputs = z.infer<typeof ContactFormSchema>;

// The confirmation echoes the visitor's name and message (React escapes it).
// The honeypot and rate limit are what stop the form being used as a relay.
export const sendEmail = async (data: ContactFormInputs) => {
  const result = ContactFormSchema.safeParse(data);

  if (!result.success) {
    return { error: "Invalid form data" };
  }

  const { name, email, message, website } = result.data;

  // Bot filled the hidden field: pretend it worked, send nothing.
  if (website) return;

  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (rateLimited(ip)) {
    return { error: "Too many messages, please try again later" };
  }

  try {
    const { data: sent, error } = await resend.emails.send({
      from: `yichangteh.com contact form <${SENDER}>`,
      to: [INBOX],
      replyTo: email,
      subject: `New message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
    if (!sent || error) {
      throw new Error(error?.message || "Failed to send email");
    }
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }

  // Best effort: the owner already has the message, so a failed confirmation
  // shouldn't show the visitor an error.
  await resend.emails
    .send({
      from: `Yi Chang (Eric) Teh <${SENDER}>`,
      to: [email],
      replyTo: INBOX,
      subject: "Thank you for reaching out!",
      react: await ContactEmailTemplate({ name, email, message }),
      text: `Hi ${name},\n\nThank you for reaching out, your message below has been received:\n\n"${message}"\n\nI will get back to you at ${email} as soon as possible.\n\nKind regards,\nYi Chang (Eric)`,
    })
    .catch(() => undefined);
};
