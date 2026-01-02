import nodemailer from "nodemailer";
import type { Mailer, ContactPayload } from "./types";

const transporter = nodemailer.createTransport({
  host: import.meta.env.SMTP_HOST,
  port: Number(import.meta.env.PORT),
  secure: false,
  service: "gmail",
  auth: {
    user: import.meta.env.FROM_EMAIL,
    pass: import.meta.env.MAILER_SECRET_KEY,
  },
});

export const mailer: Mailer = {
  async sendContact(payload: ContactPayload) {
    await transporter.sendMail({
      from: `"Web de contacto" <${import.meta.env.FROM_EMAIL}>`,
      to: import.meta.env.FROM_EMAIL,
      subject: `Nuevo mensaje de ${payload.name} (${payload.email})`,
      text: `De: ${payload.email}\n\nMensaje:\n${payload.message}`,
    });
  },
};
