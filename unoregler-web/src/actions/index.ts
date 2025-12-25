import { z } from 'astro:schema';
import nodemailer from 'nodemailer';
import { defineAction } from "astro:actions";


const transporter = nodemailer.createTransport({
  host: import.meta.env.SMTP_HOST,
  port: Number(import.meta.env.PORT),
  secure: false, //true para puerto 465, false para otros puertos
  service: 'gmail',
  auth: {
    user: import.meta.env.FROM_EMAIL,
    pass: import.meta.env.MAILER_SECRET_KEY,
  },
});

export const server = {
  contact: defineAction({
    accept: 'form',
    input: z.object({
      name: z.string().min(2).max(100),
      email: z.string().email(),
      message: z.string().min(10).max(1000),
    }),
    handler: async ( input ) => {
      try {
        await transporter.sendMail({
          from: `"Web de contacto" <${import.meta.env.FROM_EMAIL}>`,
          to: import.meta.env.FROM_EMAIL,
          subject: `Nuevo mensaje de ${input.name} (${input.email})`,
          text: ` De: ${input.email}\n\n Mensaje: ${input.message}`,
        });
        return { success: true };
      } catch (error) {
        console.error('Error al enviar el correo:', error);
        return { success: false, error: 'Error al enviar el mensaje. Por favor, inténtalo de nuevo más tarde.' };
      }
    },
}),
};