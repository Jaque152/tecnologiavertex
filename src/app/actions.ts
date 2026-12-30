// src/app/actions.ts
"use server";

import { Resend } from "resend";
import { headers } from "next/headers";
const resend = new Resend(process.env.RESEND_API_KEY);
const adminEmail = "administracion@tecnologiavertex.com";

// ==========================================
// INTERFACES
// ==========================================
export interface ContactData {
  nombre: string;
  email: string;
  asunto?: string;
  mensaje: string;
}

export interface CartItem {
  title: string;
  price: number;
  quantity: number;
  slug: string;
}

export interface PaymentPayload {
  contact: {
    nombre: string;
    apellidos: string;
    email: string;
    telefono: string;
  };
  billing: {
    pais: string;
    calle: string;
    colonia: string;
    ciudad: string;
    estado: string;
    cp: string;
  };
  order: {
    notas: string;
  };
  card: {
    titular: string;
    number: string;
    expiry: string;
    cvc: string;
  };
  items: CartItem[];
  total: number;
}

// ==========================================
// DISEÑO Y PLANTILLAS HTML — TECNOLOGÍA VERTEX
// ==========================================
const COLORS = {
  midnight: "#0B1120",
  porcelain: "#F4F6FA",
  cobalt: "#2563EB",
  cyan: "#06B6D4",
  ink: "#0F172A",
  border: "#DCE5F2",
  muted: "#64748B",
};

function getEmailTemplate(title: string, contentHtml: string) {
  return `
  <!DOCTYPE html>
  <html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
  </head>
  <body style="margin: 0; padding: 40px 20px; background-color: ${COLORS.porcelain}; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
    <table width="100%" border="0" cellspacing="0" cellpadding="0">
      <tr>
        <td align="center">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px -12px rgba(11,17,32,0.12); border: 1px solid ${COLORS.border}; text-align: left;">
            <!-- Top Accent Bar -->
            <tr>
              <td style="height: 4px; background: linear-gradient(90deg, ${COLORS.cobalt} 0%, ${COLORS.cyan} 100%);"></td>
            </tr>
            <!-- Header Brand -->
            <tr>
              <td style="background-color: ${COLORS.midnight}; padding: 34px 30px; text-align: center;">
                <p style="margin: 0 0 4px 0; color: ${COLORS.cyan}; font-size: 10px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase;">Tecnología</p>
                <h1 style="margin: 0; color: #FFFFFF; font-size: 30px; font-weight: 700; letter-spacing: -0.5px;">Vertex</h1>
              </td>
            </tr>
            <!-- Content -->
            <tr>
              <td style="padding: 40px 30px; color: ${COLORS.ink}; font-size: 16px; line-height: 1.6;">
                ${contentHtml}
              </td>
            </tr>
            <!-- Footer -->
            <tr>
              <td style="background-color: ${COLORS.porcelain}; border-top: 1px solid ${COLORS.border}; padding: 24px 30px; text-align: center;">
                <p style="margin: 0; color: ${COLORS.muted}; font-size: 13px;">
                  © ${new Date().getFullYear()} Tecnología Vertex · tecnologiavertex.com
                </p>
                <p style="margin: 5px 0 0 0; color: #94A3B8; font-size: 12px;">
                  Torcuato Tasso No. 245, Col. Polanco, CDMX.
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

function generateItemsTable(items: CartItem[], total: number) {
  return `
    <table width="100%" cellpadding="12" cellspacing="0" style="border-collapse: collapse; margin-top: 25px; margin-bottom: 25px; font-size: 15px;">
      <thead>
        <tr style="border-bottom: 2px solid ${COLORS.midnight}; text-align: left;">
          <th style="color: ${COLORS.midnight}; font-weight: 700; padding-left: 0;">Programa</th>
          <th style="color: ${COLORS.midnight}; font-weight: 700; text-align: center;">Cant.</th>
          <th style="color: ${COLORS.midnight}; font-weight: 700; text-align: right; padding-right: 0;">Subtotal</th>
        </tr>
      </thead>
      <tbody>
        ${items
          .map(
            (i) => `
          <tr style="border-bottom: 1px solid ${COLORS.border};">
            <td style="padding-left: 0; color: ${COLORS.ink};">${i.title}</td>
            <td style="text-align: center; color: ${COLORS.muted};">${i.quantity}</td>
            <td style="text-align: right; padding-right: 0; font-weight: 600;">$${(i.price * i.quantity).toFixed(2)}</td>
          </tr>
        `,
          )
          .join("")}
      </tbody>
      <tfoot>
        <tr>
          <td colspan="2" style="padding-top: 20px; text-align: right; font-weight: 700; font-size: 17px; color: ${COLORS.ink};">Total Pagado:</td>
          <td style="padding-top: 20px; text-align: right; font-weight: 700; color: ${COLORS.cobalt}; font-size: 18px; padding-right: 0;">MXN $${total.toFixed(2)}</td>
        </tr>
      </tfoot>
    </table>
  `;
}

// ==========================================
// 1. ACCIÓN: ENVIAR CORREO DE CONTACTO
// ==========================================
export async function sendContactEmail(
  data: ContactData,
  lang: "es" | "en",
) {
  const isEs = lang === "es";

  try {
    const adminHtml = getEmailTemplate(
      "Nuevo mensaje de contacto",
      `
      <h2 style="color: ${COLORS.midnight}; margin-top: 0; font-size: 24px;">Nuevo mensaje de contacto</h2>
      <p>Hola equipo,</p>
      <p>Se ha registrado una nueva consulta desde <strong>tecnologiavertex.com</strong>. Detalles:</p>

      <table width="100%" cellpadding="12" cellspacing="0" style="margin-top: 20px; border: 1px solid ${COLORS.border}; border-radius: 10px; background-color: ${COLORS.porcelain};">
        <tr>
          <td width="30%" style="font-weight: 700; border-bottom: 1px solid ${COLORS.border};">Nombre:</td>
          <td style="border-bottom: 1px solid ${COLORS.border};">${data.nombre}</td>
        </tr>
        <tr>
          <td style="font-weight: 700; border-bottom: 1px solid ${COLORS.border};">Email:</td>
          <td style="border-bottom: 1px solid ${COLORS.border};"><a href="mailto:${data.email}" style="color: ${COLORS.cobalt}; text-decoration: none;">${data.email}</a></td>
        </tr>
        <tr>
          <td style="font-weight: 700; border-bottom: 1px solid ${COLORS.border};">Asunto:</td>
          <td style="border-bottom: 1px solid ${COLORS.border};">${data.asunto || "Sin asunto"}</td>
        </tr>
        <tr>
          <td colspan="2" style="font-weight: 700; padding-bottom: 4px;">Mensaje:</td>
        </tr>
        <tr>
          <td colspan="2" style="padding-top: 0; font-style: italic; color: ${COLORS.muted};">"${data.mensaje}"</td>
        </tr>
      </table>
      `,
    );

    await resend.emails.send({
      from: "Tecnología Vertex <administracion@tecnologiavertex.com>",
      to: [adminEmail],
      subject: `Nuevo Lead: ${data.asunto || "Contacto web"}`,
      html: adminHtml,
    });

    const userHtml = getEmailTemplate(
      isEs ? "Mensaje recibido" : "Message received",
      `
      <h2 style="color: ${COLORS.midnight}; margin-top: 0; font-size: 24px;">
        ${isEs ? "¡Hola" : "Hello"} ${data.nombre.split(" ")[0]}!
      </h2>
      <p>${isEs ? "Hemos recibido tu mensaje correctamente." : "We have successfully received your message."}</p>
      <p>${isEs ? "Un asesor de Tecnología Vertex revisará tu solicitud y te contactará muy pronto por este medio." : "A Tecnología Vertex advisor will review your request and follow up shortly."}</p>

      <div style="margin-top: 28px; padding: 20px; background-color: ${COLORS.porcelain}; border-left: 4px solid ${COLORS.cobalt}; border-radius: 0 10px 10px 0;">
        <p style="margin: 0 0 8px 0; font-weight: 700; font-size: 12px; letter-spacing: 1px; text-transform: uppercase; color: ${COLORS.cobalt};">
          ${isEs ? "Resumen de tu mensaje" : "Your message summary"}
        </p>
        <p style="margin: 0; font-style: italic; color: ${COLORS.muted};">"${data.mensaje}"</p>
      </div>

      <p style="margin-top: 30px;">
        ${isEs ? "Saludos cordiales," : "Best regards,"}<br>
        <strong>${isEs ? "Equipo Tecnología Vertex" : "The Tecnología Vertex Team"}</strong>
      </p>
      `,
    );

    await resend.emails.send({
      from: "Tecnología Vertex <administracion@tecnologiavertex.com>",
      to: [data.email],
      subject: isEs
        ? "Hemos recibido tu mensaje - Tecnología Vertex"
        : "We have received your message - Tecnología Vertex",
      html: userHtml,
    });

    return { success: true };
  } catch (error) {
    console.error("Error sending contact email:", error);
    return { success: false, error: "Error sending email" };
  }
}

// ==========================================
// 2. ACCIÓN: PROCESAR PAGO Y ENVIAR RECIBOS
// ==========================================
export async function processPayment(
  data: PaymentPayload,
  lang: "es" | "en",
) {
  const isEs = lang === "es";
  const OCTANO_BASE_URL = "https://pagos.octanopayments.com/api/v1";

  try {
    const headerList = await headers();
    const forwardedFor = headerList.get("x-forwarded-for");
    const customerIp =
      forwardedFor?.split(",")[0]?.trim() ||
      headerList.get("x-real-ip") ||
      "127.0.0.1";

    // 1. Login en Octano (/signin)
    const authParams = new URLSearchParams();
    authParams.append("email", process.env.OCTANO_EMAIL!);
    authParams.append("password", process.env.OCTANO_PASSWORD!);

    const authRes = await fetch(`${OCTANO_BASE_URL}/signin`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
        "Accept-Language": "es-MX,es;q=0.9,en;q=0.8",
      },
      body: authParams.toString(),
    });

    const authData = await authRes.json();
    if (!authData.authToken) {
      return {
        success: false,
        status: "AUTH_ERROR",
        error: "Error de conexión con Octano Payments.",
      };
    }

    const token: string = authData.authToken;

    // 2. Tokenizar tarjeta (/card/tokenizer)
    const [monthRaw, yearRaw] = data.card.expiry.split("/");
    const expMonth = (monthRaw || "").trim();
    const expYear = (yearRaw || "").trim();

    const cardRes = await fetch(`${OCTANO_BASE_URL}/card/tokenizer`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "Accept-Language": "es-MX,es;q=0.9,en;q=0.8",
      },
      body: JSON.stringify({
        cardData: {
          cardNumber: data.card.number.replace(/\s/g, ""),
          cardholderName: data.card.titular.trim(),
          expirationMonth: expMonth,
          expirationYear: expYear.length === 4 ? expYear.slice(-2) : expYear,
        },
      }),
    });

    const cardTokenData = await cardRes.json();
    if (!cardTokenData.cardNumberToken) {
      return {
        success: false,
        status: "TOKEN_ERROR",
        error: "No se pudo encriptar la tarjeta.",
      };
    }

    // 3. Procesar venta (/sale)
    const orderId = `VTX-${Math.floor(100000 + Math.random() * 900000)}`;
    const fullAddress = data.billing.colonia
      ? `${data.billing.calle}, ${data.billing.colonia}`
      : data.billing.calle;

    const salePayload = {
      amount: Number(data.total.toFixed(2)),
      currency: 484, // MXN
      reference: orderId,
      customerInformation: {
        firstName: data.contact.nombre,
        lastName: data.contact.apellidos,
        middleName: "",
        email: data.contact.email,
        phone1: data.contact.telefono,
        city: data.billing.ciudad,
        address1: fullAddress,
        postalCode: data.billing.cp,
        state: data.billing.estado,
        country: data.billing.pais === "México" ? "Mx" : data.billing.pais,
        ip: customerIp,
      },
      cardData: {
        cardNumberToken: cardTokenData.cardNumberToken,
        cvv: data.card.cvc,
      },
      items: data.items.map((item: CartItem) => ({
        title: item.title,
        amount: Number(item.price.toFixed(2)),
        quantity: item.quantity,
        id: item.slug,
      })),
      redirectUrl: "https://tecnologiavertex.com/api/octano/response",
    };

    const saleRes = await fetch(`${OCTANO_BASE_URL}/sale`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "Accept-Language": "es-MX,es;q=0.9,en;q=0.8",
      },
      body: JSON.stringify(salePayload),
    });

    const saleData = await saleRes.json();
    const saleStatus = String(saleData.status || "").toUpperCase();

    // === PENDING (3DS )===
    if (saleStatus === "PENDING" && saleData.redirectTo) {
      return {
        success: true,
        status: "PENDING",
        orderId,
        redirectTo: saleData.redirectTo as string,
      };
    }

    // === DECLINED u otros ===
    if (saleStatus !== "APPROVED") {
      return {
        success: false,
        status: saleStatus || "DECLINED",
        error: isEs
          ? "El pago fue declinado. Intente con otra tarjeta."
          : "Payment declined. Please try another card.",
      };
    }

    // === APPROVED: enviar correos de confirmación ===
    const tableHtml = generateItemsTable(data.items, data.total);

    const adminSaleHtml = getEmailTemplate(
      "Nueva Venta Procesada",
      `
      <h2 style="color: ${COLORS.midnight}; margin-top: 0; font-size: 24px;">Nueva venta procesada</h2>
      <p>Se ha registrado un pago exitoso a través de Octano Payments. Detalles de la orden:</p>

      <div style="background-color: ${COLORS.porcelain}; border: 1px solid ${COLORS.border}; border-radius: 10px; padding: 20px; margin-top: 20px;">
        <h3 style="margin-top: 0; color: ${COLORS.cobalt}; font-size: 13px; letter-spacing: 1px; text-transform: uppercase;">Detalles del Cliente</h3>
        <p style="margin: 5px 0;"><strong>Folio:</strong> <span style="font-family: monospace; background: #E2E8F0; padding: 2px 6px; border-radius: 4px;">${orderId}</span></p>
        <p style="margin: 5px 0;"><strong>Nombre:</strong> ${data.contact.nombre} ${data.contact.apellidos}</p>
        <p style="margin: 5px 0;"><strong>Email:</strong> <a href="mailto:${data.contact.email}" style="color: ${COLORS.cobalt};">${data.contact.email}</a></p>
        <p style="margin: 5px 0;"><strong>Teléfono:</strong> ${data.contact.telefono || "N/A"}</p>
        <p style="margin: 5px 0;"><strong>Notas:</strong> <em>${data.order.notas || "Ninguna"}</em></p>
      </div>

      <h3 style="margin-top: 30px; color: ${COLORS.midnight}; font-size: 18px;">Resumen del pedido</h3>
      ${tableHtml}
      `,
    );

    await resend.emails.send({
      from: "Tecnología Vertex Ventas <administracion@tecnologiavertex.com>",
      to: [adminEmail],
      subject: `Nueva Venta Procesada - Folio: ${orderId}`,
      html: adminSaleHtml,
    });

    const userSaleHtml = getEmailTemplate(
      isEs ? "Confirmación de Pedido" : "Order Confirmation",
      `
      <h2 style="color: ${COLORS.midnight}; margin-top: 0; font-size: 24px;">
        ${isEs ? "¡Gracias por tu compra" : "Thank you for your purchase"}, ${data.contact.nombre.split(" ")[0]}!
      </h2>
      <p>${isEs ? "Tu pago ha sido procesado exitosamente y tu lugar está confirmado. Aquí tienes tu comprobante:" : "Your payment was processed successfully and your spot is confirmed. Here is your receipt:"}</p>

      <div style="background-color: ${COLORS.midnight}; border-radius: 12px; padding: 22px; margin-top: 22px; text-align: center;">
        <p style="margin: 0; font-size: 11px; text-transform: uppercase; color: ${COLORS.cyan}; letter-spacing: 2px; font-weight: 700;">
          ${isEs ? "Folio de Operación" : "Order Reference"}
        </p>
        <p style="margin: 6px 0 0 0; font-family: monospace; font-size: 24px; color: #FFFFFF; font-weight: 700;">
          ${orderId}
        </p>
      </div>

      <h3 style="margin-top: 32px; color: ${COLORS.midnight}; font-size: 18px; border-bottom: 1px solid ${COLORS.border}; padding-bottom: 10px;">
        ${isEs ? "Detalle de tu orden" : "Order details"}
      </h3>
      ${tableHtml}

      <div style="margin-top: 36px; padding-top: 20px; border-top: 1px solid ${COLORS.border}; text-align: center;">
        <p style="margin-bottom: 5px; font-weight: 700; color: ${COLORS.midnight};">${isEs ? "¿Qué sigue?" : "What's next?"}</p>
        <p style="color: ${COLORS.muted}; margin-top: 0;">${isEs ? "Nuestro equipo te enviará en breve las instrucciones de acceso a tus programas." : "Our team will send access instructions to your programs shortly."}</p>
      </div>
      `,
    );

    await resend.emails.send({
      from: "Tecnología Vertex <administracion@tecnologiavertex.com>",
      to: [data.contact.email],
      subject: isEs
        ? `Confirmación de pedido - Folio: ${orderId}`
        : `Order Confirmation - Ref: ${orderId}`,
      html: userSaleHtml,
    });

    return { success: true, status: "APPROVED", orderId };
  } catch (error) {
    console.error("Payment processing error:", error);
    return {
      success: false,
      status: "SYSTEM_ERROR",
      error: "System error processing payment",
    };
  }
}