import { z } from "astro:schema";
import { ActionError, defineAction } from "astro:actions";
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
        // Throw so the client receives an error instead of a successful result
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: "The message could not be sent",
        });
      }
    },
  }),
};
