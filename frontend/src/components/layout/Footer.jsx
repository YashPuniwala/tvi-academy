import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, MessageCircle, Play } from "lucide-react";
import Logo from "../common/Logo";
import Button from "../common/Button";
import { whatsApp, address } from "../../data/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function Social({ icon }) {
  return (
    <motion.a
      className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700/60 text-yellow-300 hover:border-yellow-300 cursor-pointer"
      whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(250,204,21,.18)" }}
    >
      {icon}
    </motion.a>
  );
}

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="mt-3 block text-sm text-zinc-400 hover:text-yellow-300 min-h-[36px] flex items-center"
    >
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/40 bg-[#0f0f0f]" style={{background: "linear-gradient(to bottom, #151515, #0f0f0f)"}}>
      <div className="mx-auto max-w-7xl px-4 sm:px-5 py-10 sm:py-14">
        <div className="grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.1fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
          <Logo className="scale-90 origin-left" />
            <p className="mt-4 max-w-sm text-sm text-zinc-400 leading-relaxed">
              AI-native marketing training built inside The Viral Ideas, a
              Varanasi agency founded in 2019.
            </p>
            <div className="mt-5 flex gap-3">
              <Social icon={<MessageCircle size={18} />} />
              <Social icon={<Play size={18} />} />
              <Social icon={<Play size={18} />} />
            </div>
            <p className="mt-5 text-sm text-zinc-400 leading-relaxed">
              +91 95111 12789
              <br />
              info@theviralideas.com
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-6 sm:gap-8"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div>
              <h4 className="font-syne font-bold text-white">Programs</h4>
              <FooterLink to="/programs/foundation">Foundation Program</FooterLink>
              <FooterLink to="/programs/advanced">Advanced Program</FooterLink>
              <FooterLink to="/programs">Combined Pathway</FooterLink>
            </div>
            <div>
              <h4 className="font-syne font-bold text-white">Academy</h4>
              <FooterLink to="/about">About TVI Academy</FooterLink>
              <FooterLink to="/programs#admissions">Admission Process</FooterLink>
              <FooterLink to="/programs">Cohort Dates</FooterLink>
              <FooterLink to="/contact">Contact Us</FooterLink>
              <FooterLink to="/login">Login</FooterLink>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <h4 className="font-syne font-bold text-white">
              <MapPin className="mr-2 inline text-yellow-300" size={16} />
              Visit Us
            </h4>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">{address}</p>
            <p className="mt-4 text-sm font-bold text-yellow-300">
              Open House: Every Saturday
            </p>
            <Button to={whatsApp} variant="green" className="mt-5">
              Chat with Admissions
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 border-t border-zinc-800/40 px-4 sm:px-5 py-5 text-sm text-zinc-500 sm:flex-row">
        <span>© 2026 TVI Academy · Built by The Viral Ideas</span>
        <span className="flex gap-5">
          <a className="hover:text-zinc-300 cursor-pointer">Privacy Policy</a>
          <a className="hover:text-zinc-300 cursor-pointer">Terms of Use</a>
        </span>
      </div>
    </footer>
  );
}
