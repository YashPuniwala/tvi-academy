import { useState } from "react";
import { EnrollContext } from "../context/EnrollContext";
import EnrollmentModal from "./EnrollmentModal";

export default function EnrollmentProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [program, setProgram] = useState("Not Sure Yet");

  const openEnroll = (p = "Not Sure Yet") => {
    setProgram(p);
    setOpen(true);
  };

  return (
    <EnrollContext.Provider value={{ openEnroll }}>
      {children}
      <EnrollmentModal
        open={open}
        setOpen={setOpen}
        program={program}
        setProgram={setProgram}
      />
    </EnrollContext.Provider>
  );
}
