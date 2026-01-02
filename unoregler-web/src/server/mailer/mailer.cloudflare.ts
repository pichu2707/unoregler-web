import type { Mailer, ContactPayload } from "./types";

export const mailer: Mailer = {
  async sendContact(payload: ContactPayload) {
    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${import.meta.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: import.meta.env.FROM_EMAIL,
        to: [import.meta.env.TO_EMAIL],
        subject: `Nuevo mensaje de ${payload.name} (${payload.email})`,
        reply_to: [payload.email],
        text: `De: ${payload.email}\n\nMensaje:\n${payload.message}`,
      }),
    });

    if (!resp.ok) {
      const err = await resp.text().catch(() => "");
      throw new Error(`Resend error (${resp.status}): ${err}`);
    }
  },
};
