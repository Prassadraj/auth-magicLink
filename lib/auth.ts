import { betterAuth } from "better-auth";
import { magicLink } from "better-auth/plugins";
import nodemailer from "nodemailer";

const transportor = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET!,
  baseURL: process.env.NEXT_PUBLIC_APP_URL!,
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, token, url }, request) => {
        // send email to
        await transportor.sendMail({
          from: `"Your App" <${process.env.EMAIL_USER}`,
          to: email,
          subject: "Your Magic Login Link...",
          html: `   <div style=" text-align: center;">
          <h2>Welcome to Your App!</h2>
          <p>Click below to sign in securely:</p>
          <a href="${url}" 
            style="background: #4F46E5; color: white; padding: 10px 20px;">
            Sign in
          </a>
    
        </div>`,
        });
      },
    }),
  ],
});
