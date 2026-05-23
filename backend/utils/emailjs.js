import axios from "axios";

export const sendEmail = async ({
  name,
  email,
  phone,
  title,
  message,
  qualification,
  city,
  pincode,
  time,
}) => {
  try {
    const response = await axios.post(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        service_id: process.env.EMAILJS_SERVICE_ID,

        template_id:
          process.env.EMAILJS_TEMPLATE_ID,

        user_id:
          process.env.EMAILJS_PUBLIC_KEY,

        accessToken:
          process.env.EMAILJS_PRIVATE_KEY,

        template_params: {
          name,
          email,
          phone,
          title,
          message,
          qualification,
          city,
          pincode,
          time,
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log(
      "EMAIL ERROR:",
      error.response?.data || error.message
    );

    throw new Error("Email sending failed");
  }
};