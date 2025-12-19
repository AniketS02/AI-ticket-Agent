import nodemailer from "nodemailer"

export const sendMail = async (to,subject,text) =>{
    try{ 
        const transporter = nodemailer.createTransport({
            host: process.env.MAILTRAP_SMTP_HOST,
            port: process.env.PORT,
            auth:{
                user: env.process.env.MAILTRAP_SMTP_HOST,
                pass: env.process.MAILTRAP_SMTP_PASS
            }
        }) 

    const info = await transporter.sendMail({
    from: '"Inngest TMS',
    to,
    subject,
    text,
    });

  console.log("Message sent:", info.messageId);
  return info
    }
    catch(error){
        console.error("❌ Mail error",error.message)
        throw error
    }
}