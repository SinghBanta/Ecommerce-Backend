// const nodemailer = require("nodemailer");

// const transporter = nodemailer.createTransport({
//     host: process.env.EMAIL_HOST,
//     port: Number(process.env.EMAIL_PORT),
//     secure: false,
//     auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS
//     }
// });

// const sendWelcomeEmail = async (email, name) => {

//     await transporter.sendMail({
//         from: `"Your Website" <${process.env.EMAIL_USER}>`,
//         to: email,
//         subject: "Welcome to Our Platform!",
//         html: `
//             <h2>Welcome, ${name}!</h2>
//             <p>Your account has been successfully created.</p>
//             <p>We're excited to have you with us.</p>
//             <p>Thank you for joining us!</p>
//         `
//     });

// };

// module.exports = { sendWelcomeEmail };