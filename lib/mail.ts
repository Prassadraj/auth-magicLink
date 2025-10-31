import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_SERVER_PASS,
  },
});
// EMAIL_USER=prassadpr11@gmail.com
// EMAIL_SERVER_PASS=airutonhjucnjuyc
// EMAIL_FROM=prassadpr11@gmail.com

// AUTH_SECRET=MDGutwhQjwKd9R9KYq0hgjajQGnC9ce7aTauA6VQAt8=
// NEXT_PUBLIC_APP_URL=http://localhost:3000

// DATABASE_URL="postgresql://postgres@localhost:5432/authGoogle"
