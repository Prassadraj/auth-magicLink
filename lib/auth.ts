import { betterAuth } from "better-auth";
import { magicLink } from "better-auth/plugins";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db/connection";
import { transporter } from "@/lib/mail"; // ✅ import transporter

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        await transporter.sendMail({
          from: process.env.EMAIL_FROM,
          to: email,
          subject: "Your Magic Login Link ✨",
          html: `
            <p>Hello 👋,</p>
            <p>Click below to log in securely:</p>
            <p><a href="${url}" style="font-size:16px;">Login Now</a></p>
            <br/>
            <small>If you didn't request this, ignore this mail.</small>
          `,
        });
      },
    }),
  ],
});
