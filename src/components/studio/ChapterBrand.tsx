import Link from "next/link";
import { BuilderGridMark } from "@/components/studio/StudioMarks";

export function ChapterBrand() {
  return (
    <Link href="/" className="chapter-brand" aria-label="AWS Student Builder Group IIT Jodhpur home">
      <svg className="chapter-wordmark" viewBox="0 0 76 48" aria-hidden="true">
        <text x="2" y="31" fill="currentColor" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="38" letterSpacing="-3">aws</text>
        <path d="M6 37 C23 47 48 47 66 37" fill="none" stroke="#ff9900" strokeWidth="3.5" strokeLinecap="round" />
        <path d="m59 35 9 1 -3 8" fill="none" stroke="#ff9900" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <BuilderGridMark size={32} /><span className="brand-divider" />
      <span className="brand-name"><strong>Student Builder Group</strong><span>IIT Jodhpur</span></span>
    </Link>
  );
}
