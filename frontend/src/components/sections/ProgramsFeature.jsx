import SectionIntro from "../ui/SectionIntro";
import ProgramCard from "./ProgramCard";
import Combined from "./Combined";
import { useEnroll } from "../../context/EnrollContext";

export default function ProgramsFeature() {
  const { openEnroll } = useEnroll();
  return (
    <section className="relative overflow-hidden bg-[#151515] py-14 md:py-24">
      {/* Subtle purple orb behind the cards */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-800/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-5">
        <SectionIntro
          label="Programs"
          title="Two Programs. One Mission."
          copy="Start with a complete foundation, then specialise with the Advanced Program when you are ready for deeper client ownership."
          highlight="Mission"
        />
        <div className="space-y-4 sm:space-y-6">
          <ProgramCard type="foundation" />
          <ProgramCard type="advanced" />
        </div>
        <Combined onClick={() => openEnroll("Combined Pathway")} />
      </div>
    </section>
  );
}
