import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ProgramQuickLinks() {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      <Link
        to="/programs/foundation"
        className="rounded-full border border-yellow-300/50 px-4 py-2 text-sm text-yellow-100 hover:border-yellow-300"
      >
        <ArrowRight className="mr-2 inline h-4 w-4 text-yellow-300" />
        Foundation Program · 3 Months
      </Link>
      <Link
        to="/programs/advanced"
        className="rounded-full border border-yellow-300/50 px-4 py-2 text-sm text-yellow-100 hover:border-yellow-300"
      >
        <ArrowRight className="mr-2 inline h-4 w-4 text-yellow-300" />
        Advanced Program · 3 Months
      </Link>
    </div>
  );
}
