import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { name, email, service } = req.body;

  if (!name || !email || !service) {
    return res.status(400).json({ success: false, message: 'Faltan campos obligatorios' });
  }

  // Configure Nodemailer SMTP transporter using Brevo environment variables
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp-relay.brevo.com',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"${name}" <${process.env.SMTP_SENDER || process.env.SMTP_USER}>`, // Brevo requires the sender to be authenticated user or authorized domain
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
    console.error('Error sending email:', error);
    return res.status(500).json({ success: false, message: 'Error interno al enviar el correo' });
  }
}
