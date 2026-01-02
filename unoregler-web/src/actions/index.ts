import { z } from "astro:schema";
import { defineAction } from "astro:actions";
import { mailer } from "@mailer";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  message: z.string().min(10).max(1000),
});

type ContactInput = z.infer<typeof contactSchema>;

export const server = {
  contact: defineAction({
    accept: "form",
    input: contactSchema,
    handler: async (input: ContactInput) => {
      try {
        await mailer.sendContact(input); // ahora TS sabe que no es opcional
        return { success: true };
      } catch (error) {
        console.error("Error al enviar el correo:", error);
        return {
          success: false,
          error: "Error al enviar el mensaje. Por favor, inténtalo de nuevo más tarde.",
        };
      }
    },
  }),
};
