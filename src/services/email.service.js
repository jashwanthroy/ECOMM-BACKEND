const transporter = require("../config/mail");

const {
    orderConfirmationTemplate
} = require("../templates/orderConfirmationTemplate");

exports.sendOrderConfirmation = async (
    user,
    order,
    invoice
) => {

    const mailOptions = {

        from: process.env.EMAIL_USER,

        to: user.email,

        subject: `Order Confirmation - ${order._id}`,

        html: orderConfirmationTemplate(
            user,
            order,
            invoice
        )

    };

    const info = await transporter.sendMail(mailOptions);

    console.log("Email Sent");

    console.log(info.messageId);

    return info;

};