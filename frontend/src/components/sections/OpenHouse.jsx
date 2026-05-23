import { motion } from "framer-motion";
import Label from "../common/Label";
import WordHeadline from "../ui/WordHeadline";
import Button from "../common/Button";
import { whatsApp, address } from "../../data/constants";
import { img } from "../../data/images";

export default function OpenHouse() {
  return (
    <motion.section
      className="relative overflow-hidden py-28"
      initial={{ scale: 0.97, opacity: 0.8 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
    >
      <div
        className="absolute inset-0 bg-fixed bg-center bg-cover"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.78),rgba(0,0,0,.86)),url(${img.city})`,
        }}
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <Label>Open House</Label>
        <WordHeadline
          text="Visit the Campus Before You Apply."
          highlight="Campus"
          className="text-4xl md:text-6xl"
        />
        <p className="mt-5 text-zinc-300">
          Every Saturday at the Varanasi campus. Meet the team, see the agency
          floor, and ask admissions questions before applying.
        </p>
        <p className="mt-4 text-sm text-zinc-400">{address}</p>
        <Button to={whatsApp} variant="green" className="mt-8">
          Book on WhatsApp
        </Button>
      </div>
    </motion.section>
  );
}
