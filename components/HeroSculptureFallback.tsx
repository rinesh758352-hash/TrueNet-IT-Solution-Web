export default function HeroSculptureFallback() {
  return (
    <div
      role="img"
      aria-label="Interactive transparent 3D glass and matte porcelain geometric sculpture"
      className="flex h-full w-full items-center justify-center p-10 select-none bg-transparent"
    >
      <div className="relative h-56 w-56 sm:h-64 sm:w-64">
        <div className="absolute top-2 left-10 h-28 w-28 rotate-12 rounded-2xl bg-[#EEF2F6]/95 shadow-[0_24px_48px_-16px_rgba(17,24,39,0.14)] ring-1 ring-black/5" />
        <div className="absolute top-0 right-10 h-28 w-14 -rotate-6 rounded-xl bg-gradient-to-b from-[#60A5FA]/80 to-[#1D4ED8]/85 shadow-[0_20px_40px_-14px_rgba(29,78,216,0.4)]" />
        <div className="absolute bottom-6 left-6 h-24 w-24 -rotate-6 rounded-2xl bg-[#E6ECF3] shadow-[0_20px_40px_-16px_rgba(17,24,39,0.12)] ring-1 ring-black/5" />
        <div className="absolute right-8 bottom-4 h-28 w-20 rotate-6 rounded-xl bg-gradient-to-tr from-[#2563EB]/70 via-[#60A5FA]/65 to-[#DBEAFE]/80 shadow-[0_24px_48px_-14px_rgba(37,99,235,0.35)]" />
      </div>
    </div>
  );
}
