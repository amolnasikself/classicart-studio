import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { inquirySchema } from "./inquiry.schema";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => inquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { name, phone, email, product, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("inquiries")
      .insert({ id, name, phone, email: email || null, product, message });
    if (error) {
      console.error("inquiry insert failed", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot: stored, not emailed

    const text = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "-"}`,
      `Interested in: ${product}`,
      "",
      message || "(no message)",
    ].join("\n");
    const result = await notifyOwner(
      { subject: "New enquiry from the Classicart website", text, ...(email ? { replyTo: email } : {}) },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `inquiry-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
