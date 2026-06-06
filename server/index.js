import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

// Load environment variables
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Configure Nodemailer SMTP transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp-relay.brevo.com',
  port: parseInt(process.env.SMTP_PORT || '587', 10),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify SMTP connection configuration
transporter.verify((error) => {
  if (error) {
    console.error('SMTP Connection Error:', error);
  } else {
    console.log('SMTP Server is ready to take messages');
  }
});

// POST route to send email
app.post('/api/contact', async (req, res) => {
  const { name, email, service } = req.body;

  if (!name || !email || !service) {
    return res.status(400).json({ success: false, message: 'Faltan campos obligatorios' });
  }

  const mailOptions = {
    from: `"${name}" <${process.env.SMTP_SENDER || process.env.SMTP_USER}>`, // Brevo requires the sender to be verified in the account
    to: process.env.CONTACT_RECEIVER || 'contato@vixt.es',
    replyTo: email,
    subject: `Nueva Consulta Web: ${service} de ${name}`,
    text: `Nombre: ${name}\nEmail: ${email}\nServicio solicitado: ${service}`,
    html: `
      <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eef3f8; border-radius: 8px;">
        <h2 style="color: #0071e3; margin-top: 0;">Nueva Consulta de Contacto</h2>
        <p>Se ha recibido una nueva solicitud de información a través de la landing page:</p>
        <hr style="border: 0; border-top: 1px solid #eef3f8; margin: 20px 0;" />
        <table style="width: 100%; text-align: left; font-size: 14px;">
          <tr>
            <th style="padding-bottom: 8px; width: 120px;">Nombre:</th>
            <td style="padding-bottom: 8px;">${name}</td>
          </tr>
          <tr>
            <th style="padding-bottom: 8px;">Email:</th>
            <td style="padding-bottom: 8px;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <th style="padding-bottom: 8px;">Servicio:</th>
            <td style="padding-bottom: 8px;">${service}</td>
          </tr>
        </table>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, message: 'Correo enviado con éxito' });
  } catch (error) {
    console.error('Error al enviar correo:', error);
    return res.status(500).json({ success: false, message: 'Error interno al enviar el correo' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
