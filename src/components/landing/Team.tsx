import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { teamData } from "@/data/team";
import type { TeamMember } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollRevealGrid from "@/components/ui/ScrollRevealGrid";

function TeamCard({ member }: { member: TeamMember }) {
  const isLead = member.tier === "lead";

  return (
    <article
      className={`group rounded-2xl p-6 bg-white border text-center transition-all duration-250 hover:-translate-y-1 shadow-[0_8px_24px_rgba(15,23,42,0.06)] ${
        isLead
          ? "border-amber-300 hover:border-amber-500"
          : "border-slate-200 hover:border-sky-300"
      }`}
    >
      <div
        className={`mx-auto mb-4 rounded-2xl flex items-center justify-center font-display text-2xl tracking-wide border-2 ${
          isLead
            ? "w-24 h-24 bg-gradient-to-br from-[#FFF3C4] to-[#FDE68A] border-amber-400 text-[#92400E]"
            : "w-20 h-20 bg-gradient-to-br from-[#E6F1FF] to-[#D0E4FF] border-sky-300 text-[#1D4ED8]"
        }`}
      >
        {member.initials}
      </div>

      {isLead && (
        <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#D97706] mb-1">
          Clan Lead
        </p>
      )}

      <h3 className="font-display text-xl text-[#111C33]">{member.name}</h3>
      <p className="text-sm text-slate-600 mt-1">{member.role}</p>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-center gap-2">
        {member.linkedin || member.twitter || member.github ? (
          <>
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} LinkedIn`}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-700 flex items-center justify-center transition-colors"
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
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors"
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
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors"
              >
                <FaGithub className="w-3.5 h-3.5" />
              </a>
            )}
          </>
        ) : (
          <span className="font-heading text-xs font-medium text-slate-400">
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
