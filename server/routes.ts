import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  function getEmailEnv() {
    // Recarrega .env (útil em dev quando você edita o arquivo sem reiniciar o servidor).
    // Não sobrescreve variáveis já presentes no ambiente.
    dotenv.config({ override: false });

    const smtpUser = process.env.SMTP_USER || "";
    const smtpPassRaw = process.env.SMTP_PASS || "";

    // Gmail "App Password" às vezes é colada com espaços (xxxx xxxx xxxx xxxx).
    const isSpacedGmailAppPassword = /^[a-z0-9]{4}(\s+[a-z0-9]{4}){3}$/i.test(
      smtpPassRaw,
    );
    const smtpPass = isSpacedGmailAppPassword
      ? smtpPassRaw.replace(/\s+/g, "")
      : smtpPassRaw;

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
    const smtpSecure = process.env.SMTP_SECURE === "true"; // true for 465, false for other ports

    // Permite customizar destino sem alterar código
    const mailFrom = process.env.CONTACT_FROM || smtpUser;
    const mailTo = process.env.CONTACT_TO || smtpUser;

    return { smtpUser, smtpPass, smtpHost, smtpPort, smtpSecure, mailFrom, mailTo };
  }

  function createTransporterFromEnv() {
    const { smtpUser, smtpPass, smtpHost, smtpPort, smtpSecure } = getEmailEnv();

    return nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });
  }

  const SENDMAIL_TIMEOUT_MS = parseInt(process.env.SMTP_TIMEOUT_MS || "15000", 10);

  async function sendMailWithTimeout<T>(
    promise: Promise<T>,
    timeoutMs = SENDMAIL_TIMEOUT_MS,
  ): Promise<T> {
    let timeoutId: NodeJS.Timeout | undefined;

    const timeoutPromise = new Promise<T>((_, reject) => {
      timeoutId = setTimeout(
        () => reject(new Error(`Timeout ao enviar email (${timeoutMs}ms)`)),
        timeoutMs,
      );
    });

    try {
      const result = await Promise.race([promise, timeoutPromise]);
      return result;
    } finally {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    }
  }

  // Function to create HTML email template
  function createEmailTemplate(formData: {
    name: string;
    email: string;
    phone: string;
    business: string;
    traffic: string;
  }): string {
    return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Novo Formulário de Contato</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f0;">
    <table role="presentation" style="width: 100%; border-collapse: collapse;">
        <tr>
            <td style="padding: 40px 20px;">
                <table role="presentation" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                    <!-- Header -->
                    <tr>
                        <td style="background-color: #051412; padding: 30px; text-align: center;">
                            <h1 style="color: #D4F53A; margin: 0; font-size: 24px; font-weight: bold;">
                                Novo Formulário de Contato
                            </h1>
                        </td>
                    </tr>
                    
                    <!-- Content -->
                    <tr>
                        <td style="padding: 40px 30px;">
                            <p style="color: #051412; font-size: 16px; margin: 0 0 30px 0; line-height: 1.6;">
                                Você recebeu um novo formulário de contato preenchido no site.
                            </p>
                            
                            <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                                <tr>
                                    <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #D4F53A; margin-bottom: 10px;">
                                        <strong style="color: #051412; font-size: 14px; display: block; margin-bottom: 5px;">Nome:</strong>
                                        <span style="color: #051412; font-size: 16px;">${formData.name}</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #D4F53A; margin-bottom: 10px;">
                                        <strong style="color: #051412; font-size: 14px; display: block; margin-bottom: 5px;">Email:</strong>
                                        <a href="mailto:${formData.email}" style="color: #051412; font-size: 16px; text-decoration: none;">${formData.email}</a>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #D4F53A; margin-bottom: 10px;">
                                        <strong style="color: #051412; font-size: 14px; display: block; margin-bottom: 5px;">Telefone:</strong>
                                        <a href="tel:${formData.phone.replace(/\D/g, '')}" style="color: #051412; font-size: 16px; text-decoration: none;">${formData.phone}</a>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #D4F53A; margin-bottom: 10px;">
                                        <strong style="color: #051412; font-size: 14px; display: block; margin-bottom: 5px;">Área de Atuação:</strong>
                                        <span style="color: #051412; font-size: 16px;">${formData.business}</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #D4F53A;">
                                        <strong style="color: #051412; font-size: 14px; display: block; margin-bottom: 5px;">Investe em Tráfego Pago:</strong>
                                        <span style="color: #051412; font-size: 16px;">${formData.traffic}</span>
                                    </td>
                                </tr>
                            </table>
                            
                            <div style="background-color: #051412; padding: 20px; border-radius: 4px; text-align: center; margin-top: 30px;">
                                <p style="color: #D4F53A; margin: 0; font-size: 14px; font-weight: bold;">
                                    Não esqueça de entrar em contato com o cliente!
                                </p>
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #f8f9fa; padding: 20px; text-align: center; border-top: 1px solid #e0e0e0;">
                            <p style="color: #666666; font-size: 12px; margin: 0;">
                                Este email foi enviado automaticamente pelo sistema de formulário de contato.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
    `;
  }

  // API route to send email
  app.get("/api/email-config", (_req, res) => {
    const { smtpHost, smtpPort, smtpSecure, smtpUser, smtpPass } = getEmailEnv();
    res.json({
      smtpHost,
      smtpPort,
      smtpSecure,
      hasSmtpUser: Boolean(smtpUser),
      hasSmtpPass: Boolean(smtpPass),
      smtpPassLength: smtpPass ? smtpPass.length : 0,
    });
  });

  app.post("/api/send-email", async (req, res) => {
    try {
      const { name, email, phone, business, traffic } = req.body;

      // Validate required fields
      if (!name || !email || !phone || !business || !traffic) {
        return res.status(400).json({
          success: false,
          message: "Todos os campos são obrigatórios.",
        });
      }

      const transporter = createTransporterFromEnv();
      const { smtpUser, smtpPass, mailFrom, mailTo } = getEmailEnv();
      const { user, pass } = transporter.options.auth ?? {};
      if (!user || !pass) {
        return res.status(500).json({
          success: false,
          message: "Envio desabilitado: configure SMTP_USER e SMTP_PASS.",
        });
      }
      if (!smtpUser || !smtpPass) {
        return res.status(500).json({
          success: false,
          message: "Envio desabilitado: configure SMTP_USER e SMTP_PASS.",
        });
      }

      // Create email HTML
      const htmlContent = createEmailTemplate({
        name,
        email,
        phone,
        business,
        traffic,
      });

      // Email options
      const mailOptions = {
        from: mailFrom,
        to: mailTo,
        replyTo: email,
        subject: `Novo Formulário de Contato - ${name}`,
        html: htmlContent,
        text: `
Novo Formulário de Contato

Nome: ${name}
Email: ${email}
Telefone: ${phone}
Área de Atuação: ${business}
Investe em Tráfego Pago: ${traffic}

Não esqueça de entrar em contato com o cliente!
        `.trim(),
      };

      // Send email
      await sendMailWithTimeout(transporter.sendMail(mailOptions));

      res.json({
        success: true,
        message: "Email enviado com sucesso!",
      });
    } catch (error: any) {
      console.error("Erro ao enviar email:", error);

      const responseCode = error?.responseCode;
      const code = error?.code;
      const isAuthError =
        code === "EAUTH" ||
        responseCode === 535 ||
        /username and password not accepted/i.test(String(error?.message || "")) ||
        /badcredentials/i.test(String(error?.message || ""));

      res.status(500).json({
        success: false,
        message: isAuthError
          ? "Falha de autenticação no SMTP (credenciais recusadas). Confira se o SMTP_USER é exatamente a conta do Google que gerou a senha de app (não um alias), e se o SMTP_PASS é uma senha de app válida."
          : "Erro ao enviar email. Tente novamente mais tarde.",
        error: process.env.NODE_ENV === "development" ? error.message : undefined,
      });
    }
  });

  return httpServer;
}
