import Contact from "../models/Contact.js";
import { sendEmail } from "../utils/emailjs.js";

export const sendContactEmail = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      title,
      message,
      qualification,
      city,
      pincode,
    } = req.body;

    if (
      !name ||
      !email ||
      !phone ||
      !title ||
      !message ||
      !qualification ||
      !city ||
      !pincode
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // SAVE TO DATABASE
    const newContact = await Contact.create({
      name,
      email,
      phone,
      title,
      message,
      qualification,
      city,
      pincode,
    });

    // SEND EMAIL
    await sendEmail({
      name,
      email,
      phone,
      title,
      message,
      qualification,
      city,
      pincode,
      time: new Date().toLocaleString(),
    });

    res.status(200).json({
      success: true,
      message: "Message sent successfully",
      data: newContact,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};