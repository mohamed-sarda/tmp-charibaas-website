import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      company,
      phone,
      help,
      hearAbout,
      representativeTypes,
      locale,
      timestamp,
    } = body;

    if (
      !name ||
      !email ||
      !company ||
      !phone ||
      !help ||
      !hearAbout ||
      !representativeTypes?.length
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const phoneRegex = /^[+]?[1-9]\d{1,14}$|^[+]?[(]?[\d\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
      return NextResponse.json(
        {
          error:
            locale === "fr"
              ? "Format de numéro de téléphone invalide"
              : "Invalid phone number format",
        },
        { status: 400, message: "Invalid phone number format" },
      );
    }

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return NextResponse.json(
        {
          error: "SMTP credentials not found",
          details: "Missing SMTP_USER or SMTP_PASS environment variables",
        },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    try {
      await transporter.verify();
      console.log("SMTP connection verified successfully");
    } catch (verifyError) {
      console.error("SMTP Connection Verification Failed:", verifyError);
      return NextResponse.json(
        {
          error: "Failed to connect to email provider",
          details: verifyError.message,
        },
        { status: 500 },
      );
    }

    const representativeTypesMap = {
      en: {
        fintech: "Fintech",
        traditional_bank: "Traditional Bank",
        merchant: "Merchant",
        business: "Business",
        financial_institution: "Financial Institution",
        other: "Other",
      },
      fr: {
        fintech: "Fintech",
        traditional_bank: "Banque",
        merchant: "Marchand / Détaillant",
        business: "Entreprise / Société",
        financial_institution: "Institution Financière",
        other: "Autre",
      },
    };

    const currentMap =
      representativeTypesMap[locale] || representativeTypesMap.en;
    const selectedTypes = representativeTypes
      .map((type) => currentMap[type] || type)
      .join(", ");

    // Email content
    const subject =
      locale === "fr"
        ? `Nouvelle demande de démo - ${company}`
        : `New Demo Request - ${company}`;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }

            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
              line-height: 1.6;
              color: #1f2937;
              background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
              padding: 40px 20px;
            }

            .container {
              max-width: 640px;
              margin: 0 auto;
              background: #ffffff;
              border-radius: 16px;
              overflow: hidden;
              box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            }

            .header {
              background: linear-gradient(135deg, #EB6C43 0%, #d85a32 100%);
              padding: 32px 24px;
              text-align: center;
            }

            .header h1 {
              color: #ffffff;
              font-size: 24px;
              font-weight: 600;
              margin-bottom: 8px;
            }

            .header p {
              color: rgba(255, 255, 255, 0.9);
              font-size: 15px;
            }

            .content {
              padding: 32px 24px;
            }

            .badge {
              display: inline-block;
              background: #fef3f2;
              color: #EB6C43;
              padding: 6px 14px;
              border-radius: 20px;
              font-size: 13px;
              font-weight: 600;
              margin-bottom: 24px;
              border: 1px solid #EB6C43;
            }

            .info-grid {
              display: table;
              width: 100%;
              margin-bottom: 28px;
            }

            .info-item {
              display: table-row;
            }

            .info-label {
              display: table-cell;
              padding: 10px 16px 10px 0;
              font-size: 14px;
              color: #6b7280;
              font-weight: 500;
              width: 30%;
            }

            .info-value {
              display: table-cell;
              padding: 10px 0;
              font-size: 15px;
              color: #1f2937;
              font-weight: 400;
            }

            .divider {
              height: 1px;
              background: linear-gradient(to right, transparent, #e5e7eb, transparent);
              margin: 24px 0;
            }

            .text-block {
              background: #f9fafb;
              padding: 16px 20px;
              border-radius: 8px;
              margin-top: 12px;
            }

            .text-block p {
              color: #374151;
              font-size: 14px;
              line-height: 1.7;
              white-space: pre-wrap;
              word-wrap: break-word;
            }

            .section-title {
              color: #111827;
              font-size: 15px;
              font-weight: 600;
              margin-bottom: 8px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }

            .footer {
              background: #f9fafb;
              padding: 24px;
              text-align: center;
              border-top: 1px solid #e5e7eb;
            }

            .footer p {
              color: #6b7280;
              font-size: 13px;
              margin: 4px 0;
            }

            @media only screen and (max-width: 600px) {
              body {
                padding: 20px 10px;
              }

              .header h1 {
                font-size: 20px;
              }

              .content {
                padding: 24px 16px;
              }

              .info-label, .info-value {
                display: block;
                width: 100%;
                padding: 6px 0;
              }

              .info-label {
                font-weight: 600;
                color: #374151;
              }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>${locale === "fr" ? "Nouvelle Demande de Démo" : "New Demo Request"}</h1>
              <p>${company}</p>
            </div>

            <div class="content">
              <div class="badge">${selectedTypes}</div>

              <div class="info-grid">
                <div class="info-item">
                  <span class="info-label">${locale === "fr" ? "Nom" : "Name"}</span>
                  <span class="info-value">${name}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">${locale === "fr" ? "Email" : "Email"}</span>
                  <span class="info-value">${email}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">${locale === "fr" ? "Téléphone" : "Phone"}</span>
                  <span class="info-value">${phone}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">${locale === "fr" ? "Société" : "Company"}</span>
                  <span class="info-value">${company}</span>
                </div>
              </div>

              <div class="divider"></div>

              <div>
                <p class="section-title">${locale === "fr" ? "Comment ChariBaas peut aider" : "How ChariBaas can help"}</p>
                <div class="text-block">
                  <p>${help}</p>
                </div>
              </div>

              <div class="divider"></div>

              <div>
                <p class="section-title">${locale === "fr" ? "Comment ils nous ont trouvés" : "How they found us"}</p>
                <div class="text-block">
                  <p>${hearAbout}</p>
                </div>
              </div>
            </div>

            <div class="footer">
              <p><strong>${locale === "fr" ? "Reçu le" : "Received"}:</strong> ${new Date(
                timestamp,
              ).toLocaleString(locale === "fr" ? "fr-FR" : "en-US")}</p>
              <p>${locale === "fr" ? "Langue: Français" : "Language: English"}</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const textContent = `
        ${locale === "fr" ? "Nouvelle Demande de Démo - ChariBaaS" : "New Demo Request - ChariBaaS"}

        ${locale === "fr" ? "Je représente une:" : "I'm a representative of a:"} ${selectedTypes}
        ${locale === "fr" ? "Nom:" : "Name:"} ${name}
        ${locale === "fr" ? "Email Professionnel:" : "Work Email:"} ${email}
        ${locale === "fr" ? "Nom de l'entreprise:" : "Company Name:"} ${company}
        ${locale === "fr" ? "Numéro de téléphone:" : "Phone Number:"} ${phone}

        ${locale === "fr" ? "Comment ChariBaas peut-il vous aider?:" : "How can ChariBaas help you?:"}
        ${help}

        ${locale === "fr" ? "Comment avez-vous entendu parler de ChariBaas?:" : "How did you hear about ChariBaas?:"}
        ${hearAbout}

        ---
        ${locale === "fr" ? "Demande soumise le" : "Request submitted on"}: ${new Date(timestamp).toLocaleString(locale === "fr" ? "fr-FR" : "en-US")}
        ${locale === "fr" ? "Langue de la demande" : "Request language"}: ${locale === "fr" ? "Français" : "English"}
      `;

    // Send email
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.SMTP_USER,
      cc: "sophia@chari.com",
      subject,
      text: textContent,
      html: htmlContent,
      replyTo: email,
    });

    return NextResponse.json(
      { message: "Demo request sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Demo request submission error:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error.message },
      { status: 500 },
    );
  }
}
