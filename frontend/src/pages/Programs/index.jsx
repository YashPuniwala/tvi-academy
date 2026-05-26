import SectionIntro from "../../components/ui/SectionIntro";
import ProgramCard from "../../components/sections/ProgramCard";
import Combined from "../../components/sections/Combined";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "../../components/common/Button";
import { useEnroll } from "../../context/EnrollContext";
import { whatsApp } from "../../data/constants";
import ScrollToTop from "../../components/ui/scrollToTop";

function Fees() {
  return (
    <motion.section
      className="rounded-2xl sm:rounded-[2rem] border border-zinc-700/60 bg-[#111111] p-6 sm:p-8"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <SectionIntro
        label="Fees and Scholarships"
        title="Flexible Options. Clear Conversations."
        highlight="Flexible"
        copy="Admissions can walk you through full upfront payment, two instalments, three instalments, zero-percent EMI via partners, and pay-after-placement consideration for top applicants."
      />
      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        {[
          "TVI Excellence Scholarship",
          "Women in Tech Scholarship",
          "District Reach Scholarship",
          "Referral Discount",
        ].map((s) => (
          <div
            key={s}
            className="rounded-xl sm:rounded-2xl border border-yellow-300/30 p-4 text-white text-sm"
          >
            <span className="text-yellow-300 mr-1">•</span> {s}
          </div>
        ))}
      </div>
      <Button to={whatsApp} className="mt-6 sm:mt-8">
        Contact Admissions for Fee Details <ArrowRight size={18} />
      </Button>
    </motion.section>
  );
}

export default function ProgramsPage() {
  const { openEnroll } = useEnroll();
  return (
    <main className="pt-16 sm:pt-24">
      <ScrollToTop />
      <section className="bg-[#0f0f0f] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-5">
          <SectionIntro
            label="Programs"
            title="Two Programs. One Pathway."
            highlight="Pathway"
          />
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <a
              href="#foundation"
              className="rounded-full bg-yellow-300 px-5 py-3 font-bold text-black text-sm text-center min-h-[44px] flex items-center justify-center"
            >
              Jump to Foundation
            </a>
            <a
              href="#advanced"
              className="rounded-full bg-yellow-300 px-5 py-3 font-bold text-black text-sm text-center min-h-[44px] flex items-center justify-center"
            >
              Jump to Advanced
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#151515] py-10 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-5 sm:space-y-8 px-4 sm:px-5">
          <div id="foundation">
            <ProgramCard type="foundation" listing />
          </div>
          <div id="advanced">
            <ProgramCard type="advanced" listing />
          </div>
          <Combined onClick={() => openEnroll("Combined Pathway")} />
          <Fees />
        </div>
      </section>
    </main>
  );
}
