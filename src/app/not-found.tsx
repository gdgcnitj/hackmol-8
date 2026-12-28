import ClashButton from "@/components/ui/ClashButton";
import { HackMolShieldLogo } from "@/components/ui/ClashCrest";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-[#F4F8FF]">
      <HackMolShieldLogo className="w-20 h-22 mb-5 drop-shadow-[0_8px_22px_rgba(245,158,11,0.3)]" />
      <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#1D63D8] mb-2">
        Error 404 • Village Not Found
      </p>
      <h1 className="font-display text-4xl sm:text-6xl text-[#111C33] mb-3">
        Lost Beyond the Walls
      </h1>
      <p className="text-slate-600 max-w-md text-sm sm:text-base mb-8">
        The page you&apos;re looking for doesn&apos;t exist. Head back to the
        HackMol 8.0 Town Hall.
      </p>
      <ClashButton variant="gold" size="md" href="/">
        Return Home
      </ClashButton>
    </div>
  );
}
