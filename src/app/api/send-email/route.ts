import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email } = body;

    // Валидация
    if (!name || !phone || !email) {
      return NextResponse.json(
        { success: false, message: "Все поля обязательны" },
        { status: 400 }
      );
    }

    // Настройка транспортера для mail.ru
    const transporter = nodemailer.createTransport({
      host: "smtp.mail.ru",
      port: 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER, // ваша почта mail.ru
        pass: process.env.SMTP_PASSWORD, // пароль от почты
      },
    });

    // Письмо
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: "loko52x@mail.ru",
      subject: "Новая заявка с сайта PulseMarketing",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9;">
          <h2 style="color: #00F5FF; margin-bottom: 20px;">Новая заявка с сайта</h2>
          <div style="background: white; padding: 20px; border-radius: 8px;">
            <p style="margin: 10px 0;"><strong>Имя:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Телефон:</strong> ${phone}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong>Время:</strong> ${new Date().toLocaleString("ru-RU")}</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: "Заявка успешно отправлена",
    });
  } catch (error) {
    console.error("Ошибка отправки email:", error);
    return NextResponse.json(
      { success: false, message: "Ошибка отправки. Попробуйте позже." },
      { status: 500 }
    );
  }
}