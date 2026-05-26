import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import toast from "react-hot-toast";

import SectionIntro from "../../components/ui/SectionIntro";
import Button from "../../components/common/Button";

import { whatsApp, address } from "../../data/constants";
import { textInput } from "../../utils/formUtils";

import { sendContactMessage } from "../../api/contactApi";

function ContactForm() {
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    qualification: "",
    city: "",
    pincode: "",
    title: "Admissions Inquiry",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validateForm = () => {
    const newErrors = {};

    // NAME
    if (!formData.name.trim()) {
      newErrors.name =
        "Full name is required";
    }

    // PHONE
    if (!formData.phone.trim()) {
      newErrors.phone =
        "Phone number is required";
    } else if (
      !/^[6-9]\d{9}$/.test(
        formData.phone
      )
    ) {
      newErrors.phone =
        "Enter valid 10 digit phone number";
    }

    // EMAIL
    if (!formData.email.trim()) {
      newErrors.email =
        "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      newErrors.email =
        "Enter valid email address";
    }

    // QUALIFICATION
    if (!formData.qualification.trim()) {
      newErrors.qualification =
        "Qualification is required";
    }

    // CITY
    if (!formData.city.trim()) {
      newErrors.city =
        "City is required";
    }

    // PINCODE
    if (!formData.pincode.trim()) {
      newErrors.pincode =
        "Pincode is required";
    } else if (
      !/^\d{6}$/.test(
        formData.pincode
      )
    ) {
      newErrors.pincode =
        "Enter valid 6 digit pincode";
    }

    // MESSAGE
    if (!formData.message.trim()) {
      newErrors.message =
        "Message is required";
    } else if (
      formData.message.trim().length < 10
    ) {
      newErrors.message =
        "Message must be at least 10 characters";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) return;

    try {
      setLoading(true);

      const response =
        await sendContactMessage(formData);

      if (response.success) {
        toast.success(
          "Message sent successfully!"
        );

        // RESET FORM
        setFormData({
          name: "",
          phone: "",
          email: "",
          qualification: "",
          city: "",
          pincode: "",
          title: "Admissions Inquiry",
          message: "",
        });

        setErrors({});
      }
    } catch (error) {
      console.log(error);

      toast.error(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="rounded-2xl sm:rounded-3xl border border-zinc-700/60 bg-[#111111] p-5 sm:p-7"
      initial={{ opacity: 0, x: 45 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <h3 className="font-syne text-2xl sm:text-3xl font-bold text-white">
        Send a Message
      </h3>

      <div className="mt-5 sm:mt-6 space-y-4">

        {/* NAME */}
        <div>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className={textInput()}
            placeholder="Full Name"
          />

          {errors.name && (
            <p className="mt-1 text-sm text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        {/* PHONE */}
        <div>
          <input
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            className={textInput()}
            placeholder="Phone Number"
          />

          {errors.phone && (
            <p className="mt-1 text-sm text-red-400">
              {errors.phone}
            </p>
          )}
        </div>

        {/* EMAIL */}
        <div>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className={textInput()}
            placeholder="Email"
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        {/* QUALIFICATION */}
        <div>
          <select
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
            className={textInput()}
          >
            <option value="">
              Select Qualification
            </option>

            <option value="10th Pass">
              10th Pass
            </option>

            <option value="12th Pass">
              12th Pass
            </option>

            <option value="Diploma">
              Diploma
            </option>

            <option value="Graduate">
              Graduate
            </option>

            <option value="Post Graduate">
              Post Graduate
            </option>

            <option value="Other">
              Other
            </option>
          </select>

          {errors.qualification && (
            <p className="mt-1 text-sm text-red-400">
              {errors.qualification}
            </p>
          )}
        </div>

        {/* CITY */}
        <div>
          <input
            name="city"
            type="text"
            value={formData.city}
            onChange={handleChange}
            className={textInput()}
            placeholder="City"
          />

          {errors.city && (
            <p className="mt-1 text-sm text-red-400">
              {errors.city}
            </p>
          )}
        </div>

        {/* PINCODE */}
        <div>
          <input
            name="pincode"
            type="text"
            value={formData.pincode}
            onChange={handleChange}
            className={textInput()}
            placeholder="Pincode"
          />

          {errors.pincode && (
            <p className="mt-1 text-sm text-red-400">
              {errors.pincode}
            </p>
          )}
        </div>

        {/* TITLE */}
        <div>
          <select
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={textInput()}
          >
            <option>
              Admissions Inquiry
            </option>

            <option>
              Course Information
            </option>

            <option>
              Partnership or Collaboration
            </option>

            <option>
              Media or Press
            </option>

            <option>
              Other
            </option>
          </select>
        </div>

        {/* MESSAGE */}
        <div>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className={
              textInput() +
              " min-h-32 sm:min-h-36"
            }
            placeholder="Message"
          />

          {errors.message && (
            <p className="mt-1 text-sm text-red-400">
              {errors.message}
            </p>
          )}
        </div>

      </div>

      <Button
        className="mt-5 sm:mt-6 w-full"
        disabled={loading}
      >
        {loading
          ? "Sending..."
          : "Submit"}
      </Button>
    </motion.form>
  );
}

export default function Contact() {
  return (
    <main className="pt-16 sm:pt-24">

      <section className="bg-[#0f0f0f] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-5">

          <SectionIntro
            label="Get In Touch"
            title="Talk to the Team."
            highlight="Team"
            copy="We are available for admissions questions, program information, campus visits, partnerships, or anything else."
          />

        </div>
      </section>

      <section className="bg-[#151515] py-10 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-5 sm:gap-8 px-4 sm:px-5 md:grid-cols-2">

          <div className="space-y-3 sm:space-y-4">

            {[
              [
                MapPin,
                "Campus Address",
                address,
              ],

              [
                Phone,
                "Phone and WhatsApp",
                "+91 95111 12789",
              ],

              [
                Mail,
                "Email",
                "info@theviralideas.com",
              ],

              [
                MessageCircle,
                "Social Media",
                "@theviralideas on Instagram, YouTube, and LinkedIn",
              ],
            ].map(
              ([Icon, title, copy], i) => (
                <motion.div
                  key={title}
                  className="rounded-2xl sm:rounded-3xl border border-zinc-700/60 bg-[#111111] p-5 sm:p-6"
                  initial={{
                    opacity: 0,
                    x: -30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.08,
                  }}
                >
                  <Icon
                    className="text-yellow-300"
                    size={20}
                  />

                  <h3 className="mt-3 sm:mt-4 font-syne text-xl sm:text-2xl font-bold text-white">
                    {title}
                  </h3>

                  <p className="mt-1.5 sm:mt-2 text-sm sm:text-base text-zinc-400">
                    {copy}
                  </p>

                  {title ===
                    "Phone and WhatsApp" && (
                    <Button
                      to={whatsApp}
                      variant="green"
                      className="mt-4"
                    >
                      WhatsApp Chat
                    </Button>
                  )}
                </motion.div>
              )
            )}

            <div className="rounded-2xl sm:rounded-3xl border border-yellow-300/40 p-5 sm:p-6 text-sm sm:text-base text-white">
              Saturday Open House.{" "}

              <a
                href={whatsApp}
                className="text-yellow-300 underline"
              >
                Book via WhatsApp
              </a>
              .
            </div>

          </div>

          <ContactForm />

        </div>
      </section>

    </main>
  );
}