import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowUpRight, FiDownload, FiFileText, FiArrowLeft } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import ClashButton from "@/components/ui/ClashButton";

export const metadata: Metadata = {
  title: "Resources | HackMol 8.0",
  description:
    "Download official HackMol 8.0 documents, sponsorship brochure, PPT templates, and participant guides.",
};

type ResourceItem = {
  fileName: string;
  displayName: string;
  href: string;
  ext: string;
};

function formatResourceName(fileName: string): string {
  return fileName
    .replace(/\.[^/.]+$/, "")
    .trim()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

async function getResources(): Promise<ResourceItem[]> {
  const resourcesDir = path.join(process.cwd(), "public", "resources");
  try {
    const files = await fs.readdir(resourcesDir);
    const supported = files.filter((file) =>
      /\.(pdf|docx?|pptx?|xlsx?|csv|txt|md)$/i.test(file)
    );
    return supported
      .map((fileName) => ({
        fileName,
        displayName: formatResourceName(fileName),
        href: `/resources/${encodeURIComponent(fileName)}`,
        ext: path.extname(fileName).replace(".", "").toUpperCase(),
      }))
      .sort((a, b) => a.fileName.localeCompare(b.fileName));
  } catch {
    return [];
  }
}

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 bg-[#F4F8FF]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="font-heading inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#1D63D8] transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>

        <SectionHeading
          kicker="Clan Archives"
          title="Event"
          highlight="Resources"
          description="Official HackMol 8.0 handbooks, PPT templates, and sponsorship decks. Files placed in public/resources/ appear here automatically."
          theme="light"
        />

        {resources.length > 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 shadow-[0_12px_32px_rgba(15,23,42,0.06)] overflow-hidden divide-y divide-slate-200">
            {resources.map((item) => (
              <div
                key={item.fileName}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 hover:bg-[#F8FBFF] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-amber-100 text-[#D97706] flex items-center justify-center shrink-0">
                    <FiFileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-heading text-base font-bold text-[#111C33]">
                      {item.displayName}
                    </h2>
                    <span className="text-xs font-medium text-slate-500">
                      {item.ext} Document
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-heading inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 transition-colors"
                  >
                    <FiArrowUpRight className="w-4 h-4" />
                    Open
                  </a>
                  <a
                    href={item.href}
                    download
                    className="font-heading inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D63D8] hover:bg-[#1550B5] text-xs font-bold text-white transition-colors"
                  >
                    <FiDownload className="w-4 h-4" />
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white border border-slate-200 shadow-[0_12px_32px_rgba(15,23,42,0.06)] p-10 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-amber-100 text-[#D97706] flex items-center justify-center">
              <FiFileText className="w-7 h-7" />
            </div>
            <h2 className="font-display text-2xl text-[#111C33] mb-2">
              Documents Coming Soon
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto mb-6">
              Official HackMol 8.0 PPT templates, rulebooks, and campus guides will
              drop here once registrations open.
            </p>
            <ClashButton variant="gold" size="sm" href="/">
              Return Home
            </ClashButton>
          </div>
        )}
      </div>
    </div>
  );
}
