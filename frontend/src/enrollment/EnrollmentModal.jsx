import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

import Button from "../components/common/Button";
import FieldError from "../components/common/FieldError";
import Logo from "../components/common/Logo";

import { whatsApp } from "../data/constants";
import { textInput } from "../utils/formUtils";

export default function EnrollmentModal({
  open,
  setOpen,
}) {
  const [success, setSuccess] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [errors, setErrors] =
    useState({});

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    qualification: "",
    city: "",
    pincode: "",
    title: "Admissions Inquiry",
    message: "",
  });

  const firstName =
    form.name.trim().split(" ")[0] ||
    "there";

  useEffect(() => {
    if (open) {
      setErrors({});
      setSuccess(false);
    }
  }, [open]);

  const update = (k, v) =>
    setForm((f) => ({
      ...f,
      [k]: v,
    }));

  const validate = () => {
    const next = {};

    // NAME
    if (!form.name.trim()) {
      next.name =
        "Full name is required.";
    }

    // PHONE
    if (!form.phone.trim()) {
      next.phone =
        "Phone number is required.";
    } else if (
      !/^[6-9]\d{9}$/.test(
        form.phone
      )
    ) {
      next.phone =
        "Enter valid 10 digit phone number.";
    }

    // EMAIL
    if (!form.email.trim()) {
      next.email =
        "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.email
      )
    ) {
      next.email =
        "Enter valid email address.";
    }

    // QUALIFICATION
    if (!form.qualification.trim()) {
      next.qualification =
        "Qualification is required.";
    }

    // CITY
    if (!form.city.trim()) {
      next.city =
        "City is required.";
    }

    // PINCODE
    if (!form.pincode.trim()) {
      next.pincode =
        "Pincode is required.";
    } else if (
      !/^\d{6}$/.test(
        form.pincode
      )
    ) {
      next.pincode =
        "Enter valid 6 digit pincode.";
    }

    // MESSAGE
    if (!form.message.trim()) {
      next.message =
        "Message is required.";
    } else if (
      form.message.trim().length < 10
    ) {
      next.message =
        "Message must be at least 10 characters.";
    }

    setErrors(next);

    return (
      Object.keys(next).length === 0
    );
  };

  const submit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 850);
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={setOpen}
    >
      <Dialog.Portal>

        <Dialog.Overlay className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm" />

        <Dialog.Content className="fixed left-1/2 top-1/2 z-[90] max-h-[92vh] w-[94vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-zinc-800 border-t-4 border-t-yellow-300 bg-zinc-950 p-6 shadow-2xl md:p-8">

          <Dialog.Close className="absolute right-5 top-5 text-zinc-400 hover:text-yellow-300">
            <X />
          </Dialog.Close>

          <AnimatePresence mode="wait">

            {success ? (

              <motion.div
                key="success"
                className="py-10 text-center"
                initial={{
                  opacity: 0,
                  scale: 0.94,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{ opacity: 0 }}
              >

                <motion.div
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-500 text-black"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                  }}
                >
                  <Check size={42} />
                </motion.div>

                <h3 className="mt-6 font-syne text-4xl font-extrabold text-white">
                  Application Received!
                </h3>

                <p className="mx-auto mt-3 max-w-md text-zinc-400">
                  Thank you, {firstName}.
                  Our admissions team
                  will reach out within
                  24 hours.
                </p>

                <Button
                  variant="green"
                  className="mt-8"
                  to={whatsApp}
                >
                  Chat on WhatsApp
                  <MessageCircle
                    size={18}
                  />
                </Button>

              </motion.div>

            ) : (

              <motion.form
                key="form"
                onSubmit={submit}
                initial={{
                  opacity: 0,
                  y: 18,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{ opacity: 0 }}
              >

                <Logo />

                <h3 className="mt-6 font-syne text-4xl font-extrabold text-white">
                  Start Your Application
                </h3>

                <p className="mt-2 text-zinc-400">
                  The admissions team
                  will reach out within
                  24 hours.
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-2">

                  {/* NAME */}
                  <div>
                    <input
                      className={textInput(
                        errors.name
                      )}
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) =>
                        update(
                          "name",
                          e.target.value
                        )
                      }
                    />

                    <FieldError>
                      {errors.name}
                    </FieldError>
                  </div>

                  {/* PHONE */}
                  <div>
                    <input
                      className={textInput(
                        errors.phone
                      )}
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={(e) =>
                        update(
                          "phone",
                          e.target.value
                        )
                      }
                    />

                    <FieldError>
                      {errors.phone}
                    </FieldError>
                  </div>

                  {/* EMAIL */}
                  <div>
                    <input
                      className={textInput(
                        errors.email
                      )}
                      placeholder="Email Address"
                      value={form.email}
                      onChange={(e) =>
                        update(
                          "email",
                          e.target.value
                        )
                      }
                    />

                    <FieldError>
                      {errors.email}
                    </FieldError>
                  </div>

                  {/* CITY */}
                  <div>
                    <input
                      className={textInput(
                        errors.city
                      )}
                      placeholder="City"
                      value={form.city}
                      onChange={(e) =>
                        update(
                          "city",
                          e.target.value
                        )
                      }
                    />

                    <FieldError>
                      {errors.city}
                    </FieldError>
                  </div>

                  {/* QUALIFICATION */}
                  <div>
                    <select
                      className={textInput(
                        errors.qualification
                      )}
                      value={
                        form.qualification
                      }
                      onChange={(e) =>
                        update(
                          "qualification",
                          e.target.value
                        )
                      }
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

                    <FieldError>
                      {
                        errors.qualification
                      }
                    </FieldError>
                  </div>

                  {/* PINCODE */}
                  <div>
                    <input
                      className={textInput(
                        errors.pincode
                      )}
                      placeholder="Pincode"
                      value={form.pincode}
                      onChange={(e) =>
                        update(
                          "pincode",
                          e.target.value
                        )
                      }
                    />

                    <FieldError>
                      {errors.pincode}
                    </FieldError>
                  </div>

                  {/* TITLE */}
                  <div className="md:col-span-2">
                    <select
                      className={textInput()}
                      value={form.title}
                      onChange={(e) =>
                        update(
                          "title",
                          e.target.value
                        )
                      }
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
                  <div className="md:col-span-2">
                    <textarea
                      className={
                        textInput(
                          errors.message
                        ) +
                        " min-h-36"
                      }
                      placeholder="Message"
                      value={form.message}
                      onChange={(e) =>
                        update(
                          "message",
                          e.target.value
                        )
                      }
                    />

                    <FieldError>
                      {errors.message}
                    </FieldError>
                  </div>

                </div>

                <Button className="mt-6 w-full">
                  {loading
                    ? "Submitting..."
                    : "Submit Application"}
                </Button>

              </motion.form>

            )}

          </AnimatePresence>

        </Dialog.Content>

      </Dialog.Portal>
    </Dialog.Root>
  );
}