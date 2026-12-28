import Image from "next/image";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { teamData } from "@/data/team";
import { cocAssets } from "@/data/assets";
import type { TeamMember } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollRevealGrid from "@/components/ui/ScrollRevealGrid";

function TeamCard({ member }: { member: TeamMember }) {
  const isLead = member.tier === "lead";
  const patternId = `clash-guild-pattern-${member.id}`;

  return (
    <article
      style={{
        background: isLead
          ? "radial-gradient(125% 100% at 50% 0%, #FFFFFF 0%, #FFFDF5 52%, #FEF3C7 100%)"
          : "radial-gradient(125% 100% at 50% 0%, #FFFFFF 0%, #F8FBFF 56%, #E8F2FF 100%)",
      }}
      className={`group relative overflow-hidden rounded-2xl p-6 border ring-1 ring-inset ring-white/90 text-center transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_28px_rgba(15,23,42,0.06)] ${
        isLead
          ? "border-amber-300/90 hover:border-amber-500 hover:shadow-[0_18px_38px_rgba(217,119,6,0.14)]"
          : "border-sky-200/90 hover:border-sky-400 hover:shadow-[0_16px_34px_rgba(29,99,216,0.11)]"
      }`}
    >
      {/* Consistent Clash Diamond & Shield Lattice Pattern across all guild cards */}
      <svg
        className={`pointer-events-none absolute inset-0 w-full h-full ${
          isLead ? "text-amber-700/[0.08]" : "text-blue-700/[0.065]"
        }`}
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 18%, black 22%, transparent 88%)",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 18%, black 22%, transparent 88%)",
        }}
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patternId}
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M18 2 L34 18 L18 34 L2 18 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="18" cy="18" r="2.2" fill="currentColor" />
            <path
              d="M0 0 L4 4 M36 0 L32 4 M0 36 L4 32 M36 36 L32 32"
              stroke="currentColor"
              strokeWidth="0.9"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Subtle top heraldic arch accent bar */}
      <div
        className={`pointer-events-none absolute top-0 inset-x-10 h-[3px] rounded-b-full ${
          isLead
            ? "bg-gradient-to-r from-transparent via-amber-400/80 to-transparent"
            : "bg-gradient-to-r from-transparent via-sky-400/65 to-transparent"
        }`}
        aria-hidden="true"
      />

      {/* Consistent lower-right Clash Crest Watermark */}
      <div
        className={`pointer-events-none select-none absolute -bottom-4 -right-4 w-28 h-28 transition-transform duration-500 ease-out group-hover:scale-[1.06] ${
          isLead ? "opacity-[0.1]" : "opacity-[0.08]"
        }`}
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 85% at 62% 62%, black 30%, transparent 78%)",
          maskImage:
            "radial-gradient(ellipse 85% 85% at 62% 62%, black 30%, transparent 78%)",
        }}
        aria-hidden="true"
      >
        <Image
          src={isLead ? cocAssets.trophy : cocAssets.legendLeague}
          alt=""
          width={120}
          height={120}
          className={`w-full h-full object-contain mix-blend-multiply ${
            isLead ? "saturate-[0.55]" : "saturate-[0.3] hue-rotate-180"
          }`}
        />
      </div>

      {/* Avatar / Initials Crest */}
      <div
        className={`relative z-10 mx-auto mb-4 rounded-2xl flex items-center justify-center font-display text-2xl tracking-wide border-2 shadow-sm ${
          isLead
            ? "w-24 h-24 bg-gradient-to-br from-[#FFF3C4] to-[#FDE68A] border-amber-400 text-[#92400E]"
            : "w-20 h-20 bg-gradient-to-br from-[#E6F1FF] to-[#D0E4FF] border-sky-300 text-[#1D4ED8]"
        }`}
      >
        {member.initials}
      </div>

      {isLead && (
        <p className="relative z-10 font-heading text-xs font-bold uppercase tracking-wider text-[#D97706] mb-1">
          Clan Lead
        </p>
      )}

      <h3 className="relative z-10 font-display text-xl text-[#111C33]">
        {member.name}
      </h3>
      <p className="relative z-10 text-sm text-slate-600 mt-1">{member.role}</p>

      {/* Consistent Clash diamond hairline divider */}
      <div
        className="relative z-10 mt-4 mb-3 flex items-center justify-center gap-2"
        aria-hidden="true"
      >
        <span
          className={`h-px flex-1 max-w-[56px] ${
            isLead
              ? "bg-gradient-to-r from-transparent to-amber-300/80"
              : "bg-gradient-to-r from-transparent to-sky-300/75"
          }`}
        />
        <span
          className={`w-1.5 h-1.5 rotate-45 rounded-[1px] ${
            isLead ? "bg-amber-400" : "bg-sky-400"
          }`}
        />
        <span
          className={`h-px flex-1 max-w-[56px] ${
            isLead
              ? "bg-gradient-to-l from-transparent to-amber-300/80"
              : "bg-gradient-to-l from-transparent to-sky-300/75"
          }`}
        />
      </div>

      <div className="relative z-10 flex items-center justify-center gap-2">
        {member.linkedin || member.twitter || member.github ? (
          <>
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} LinkedIn`}
                className="w-8 h-8 rounded-lg bg-white/80 hover:bg-blue-100 text-slate-600 hover:text-blue-700 border border-slate-200/70 flex items-center justify-center transition-colors"
              >
                <FaLinkedinIn className="w-3.5 h-3.5" />
              </a>
            )}
            {member.twitter && (
              <a
                href={member.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} X`}
                className="w-8 h-8 rounded-lg bg-white/80 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200/70 flex items-center justify-center transition-colors"
              >
                <FaXTwitter className="w-3.5 h-3.5" />
              </a>
            )}
            {member.github && (
              <a
                href={member.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} GitHub`}
                className="w-8 h-8 rounded-lg bg-white/80 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200/70 flex items-center justify-center transition-colors"
              >
                <FaGithub className="w-3.5 h-3.5" />
              </a>
            )}
          </>
        ) : (
          <span className="font-heading text-xs font-medium text-slate-500">
            Roster Updating Soon
          </span>
        )}
      </div>
    </article>
  );
}

export default function Team() {
  const leads = teamData.filter((m) => m.tier === "lead");
  const core = teamData.filter((m) => m.tier === "core");

  return (
    <section
      id="team"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#FAF6EC] via-[#FDFBF5] to-[#FAF6EC] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="The Builders' Guild"
          title="Organizing"
          highlight="Team"
          description="The GDGC NIT Jalandhar crew building HackMol 8.0 behind the scenes. Full member roster dropping soon."
          theme="light"
        />

        <ScrollRevealGrid className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
          {leads.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </ScrollRevealGrid>

        <ScrollRevealGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {core.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </ScrollRevealGrid>
      </div>
    </section>
  );
}
