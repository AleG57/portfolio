import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { notifyOwner } from "npm:@lovable.dev/email-js@^0.12.0";
import { z } from "npm:zod@3";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(1).max(5000),
  trap: z.string().max(500).optional().default(""),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request" }, 400);
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return json({ ok: false, errors: parsed.error.flatten().fieldErrors }, 400);
  }
  const { name, email, message, trap } = parsed.data;

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const id = crypto.randomUUID();
  const { error } = await supabase
    .from("contact_submissions")
    .insert({ id, name, email, message });
  if (error) {
    console.error("contact insert failed", error.message);
    return json({ ok: false, error: "Could not save your message" }, 500);
  }

  // A filled hidden field means a bot: stored, not emailed.
  if (trap) return json({ ok: true });

  await notifyOwner(
    {
      subject: "New contact form message",
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      replyTo: email,
    },
    { apiKey: Deno.env.get("LOVABLE_API_KEY"), idempotencyKey: `contact-${id}` },
  );

  return json({ ok: true });
});
