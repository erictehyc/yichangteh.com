"use server";

import { Resend } from "resend";
import { z } from "zod";
import { ContactFormSchema } from "./emailSchema";

const resend = new Resend(process.env.RESEND_API_KEY);
const SENDER = "hello@yichangteh.com"; // must stay on the Resend-verified domain
const INBOX = "eric_tyc@hotmail.com";

type ContactFormInputs = z.infer<typeof ContactFormSchema>;

// Only ever emails the site owner. The visitor's address goes in replyTo,
// never in `to`, so the form can't be used to send mail to third parties.
export const sendEmail = async (data: ContactFormInputs) => {
  const result = ContactFormSchema.safeParse(data);

  if (!result.success) {
    return { error: "Invalid form data" };
  }

  const { name, email, message } = result.data;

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
};
