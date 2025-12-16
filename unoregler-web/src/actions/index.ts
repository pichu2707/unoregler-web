import { Resend } from "resend";
import { FROM_EMAIL, TO_EMAIL, RESEND_API_KEY } from "astro:env/server";
import { z } from 'astro:schema';
import { defineAction } from "astro:actions";


const resend = new Resend(RESEND_API_KEY);

export const server = { 
    sendSubscription: defineAction({
    accept: 'form',
    input: z.object({
      email: z.string().email('Invalid email'),
    }),
    handler: async input => {
      try {
        const { email } = input;
        await resend.emails.send({
          from: "Acme <onboarding@resend.dev>",
          to: 'pichu2707@gmail.com',
          subject: 'Hello World',
          html: `<p>Congrats on sending your <strong>${email}</strong>!</p>`,
        });
        return { success: true, message: 'E-mail sent successfully ✅' };
      } catch (error) {
        return { success: false, message: 'There was an error sending the e-mail ❌' };
      }
    },
  }),
};