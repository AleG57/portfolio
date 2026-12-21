import { useState } from "react";
import { motion } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address").max(255, "Email is too long"),
  message: z.string().trim().min(1, "Please write a message").max(5000, "Message is too long"),
});

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const Contact = () => {
  const [values, setValues] = useState({ name: "", email: "", message: "", trap: "" });
  const [errors, setErrors] = useState<FieldErrors>({});

  const send = useMutation({
    mutationFn: async (payload: typeof values) => {
      const { data, error } = await supabase.functions.invoke("submit-contact", { body: payload });
      if (error || !data?.ok) throw new Error("send failed");
    },
  });

  const update = (field: keyof typeof values) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setValues((current) => ({ ...current, [field]: event.target.value }));

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (send.isPending) return;
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        message: fieldErrors.message?.[0],
      });
      return;
    }
    setErrors({});
    send.mutate({
      name: result.data.name ?? "",
      email: result.data.email ?? "",
      message: result.data.message ?? "",
      trap: values.trap,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="min-h-screen pt-40 pb-16 px-8">
        <motion.div
          className="max-w-xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="heading-display text-5xl md:text-6xl text-foreground mb-6 leading-[0.95]">
            Contact me
          </h1>

          {send.isSuccess ? (
            <div role="status" className="border border-border bg-card p-8 mt-12">
              <h2 className="heading-display text-2xl text-foreground mb-2">Message sent</h2>
              <p className="body-text text-base">Thank you for getting in touch.</p>
            </div>
          ) : (
            <>
              <p className="body-text mb-12">Send me a message using the form below.</p>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    autoComplete="name"
                    maxLength={100}
                    value={values.name}
                    onChange={update("name")}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="text-sm text-destructive">{errors.name}</p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    maxLength={255}
                    value={values.email}
                    onChange={update("email")}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    rows={7}
                    maxLength={5000}
                    value={values.message}
                    onChange={update("message")}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="text-sm text-destructive">{errors.message}</p>
                  )}
                </div>

                {/* Hidden field that people leave empty */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.trap}
                    onChange={update("trap")}
                  />
                </div>

                {send.isError && (
                  <p role="alert" className="text-sm text-destructive">
                    Your message could not be sent. Please try again.
                  </p>
                )}

                <button type="submit" className="rect-button h-12 px-6 text-sm self-start" disabled={send.isPending}>
                  {send.isPending ? "Sending…" : "Send message"}
                </button>
              </form>
            </>
          )}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
