import type { NextApiRequest, NextApiResponse } from 'next'
import mail from 'nodemailer';

type ResponseData = {
  result: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  const { name, email, phone, subject, message } = req.body;

  const text = `
    Nome: ${name}
    Email: ${email}
    Telefone: ${phone}
    Assunto: ${subject}
    Mensagem:
    ${message}`;

  const html = `
    <p>Nome: ${name}</p>
    <p>Email: ${email}</p>
    <p>Telefone: ${phone}</p>
    <p>Assunto: ${subject}</p>
    <p>Mensagem: <br/>${message}</p>`;

  const transporter = mail.createTransport({
    host: 'smtp.sendgrid.net',
    port: 587,
    auth: {
      user: `apikey`,
      pass: `${process.env.SENDGRID_KEY}`,
    },
  });

  transporter.sendMail({
    from: `${process.env.EMAIL_FROM}`,
    to: process.env.EMAIL_TO,
    subject: `Nova mensagem: ${subject}`,
    text,
    html
  }, (error, info) => {
    if (error) {
      console.log('error:', error);
    } else {
      console.log('sent:', info.response);
    }
  });

  res.status(200).json({ result: 'OK' });
}
