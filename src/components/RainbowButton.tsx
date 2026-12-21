import { RainbowButton } from "./ui/rainbow-button";
import { Mail } from "lucide-react";
import { MailLink } from "@/lib/Links";

export function RainbowButtonCustom() {
  return (
    <RainbowButton asChild className="flex items-center gap-2" size="lg">
      <a href={MailLink} aria-label="Email Probal Ghosh">
        <Mail className="w-4 h-4" aria-hidden="true" />
        <span className="instrument-serif tracking-widest text-[16px] md:text-[17px]">
          Mail Me
        </span>
      </a>
    </RainbowButton>
  );
}
