import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "./AuthLayout";
import Logo from "../../components/common/Logo";
import Button from "../../components/common/Button";
import { textInput } from "../../utils/formUtils";
import { whatsApp } from "../../data/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export default function Login() {
  const [show, setShow] = useState(false);
  return (
    <AuthLayout
      flip={false}
      visual={
        <>
          <Logo className="scale-110" />
          <h1 className="mt-8 font-syne text-5xl font-extrabold leading-tight text-white">
            The portfolio you build here outlasts any certificate.
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            {["6 Years", "200+ Brands", "1000+ Students"].map((s) => (
              <motion.span
                key={s}
                className="rounded-full border border-yellow-300/50 bg-yellow-300/10 px-4 py-2 text-yellow-200"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {s}
              </motion.span>
            ))}
          </div>
          <p className="mt-6 text-zinc-300">
            Agency-built training for AI-native marketers.
          </p>
        </>
      }
    >
      <motion.div
        className="w-full max-w-md space-y-5"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.div variants={fadeUp}>
          <Logo className="scale-75 origin-left" />
        </motion.div>
        <motion.h1
          variants={fadeUp}
          className="font-syne text-4xl font-bold text-white"
        >
          Welcome back.
        </motion.h1>
        <motion.p variants={fadeUp} className="text-zinc-400">
          Sign in to continue to your TVI Academy workspace.
        </motion.p>
        <motion.input
          variants={fadeUp}
          className={textInput()}
          placeholder="Email"
        />
        <motion.div variants={fadeUp} className="relative">
          <input
            className={textInput()}
            placeholder="Password"
            type={show ? "text" : "password"}
          />
          <button
            className="absolute right-4 top-3.5 text-zinc-400"
            onClick={() => setShow(!show)}
            type="button"
          >
            {show ? <EyeOff /> : <Eye />}
          </button>
        </motion.div>
        <motion.a
          variants={fadeUp}
          className="block text-right text-sm text-yellow-300"
        >
          Forgot Password?
        </motion.a>
        <motion.div variants={fadeUp}>
          <Button className="w-full">Sign In</Button>
        </motion.div>
        <motion.div
          variants={fadeUp}
          className="flex items-center gap-4 text-zinc-600"
        >
          <span className="h-px flex-1 bg-zinc-800" />
          or
          <span className="h-px flex-1 bg-zinc-800" />
        </motion.div>
        <motion.button
          variants={fadeUp}
          className="w-full rounded-full border border-zinc-700 px-6 py-3 text-white hover:border-yellow-300"
        >
          Continue with Google
        </motion.button>
        <motion.p variants={fadeUp} className="text-center text-zinc-400">
          New here?{" "}
          <Link to="/signup" className="text-yellow-300">
            Create account
          </Link>
        </motion.p>
      </motion.div>
    </AuthLayout>
  );
}
