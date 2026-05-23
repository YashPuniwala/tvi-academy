import { useEffect, useRef, useState } from "react";
import { useInView, useSpring } from "framer-motion";

export default function Counter({ to, suffix = "+" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const spring = useSpring(0, { stiffness: 70, damping: 18 });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (inView) spring.set(to);
    return spring.on("change", (v) => setValue(Math.round(v)));
  }, [inView, spring, to]);
  return (
    <span ref={ref}>
      {value}
      <span className="text-violet-500">{suffix}</span>
    </span>
  );
}
