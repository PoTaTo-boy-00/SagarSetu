// A simple component to show logos of trusted partners
export function SocialProof() {
  return (
    <section className="w-full py-12">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          BUILT FOR & TRUSTED BY INDIA'S LEADING AGENCIES
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-8 opacity-60 md:gap-12">
          {/* Replace with actual logos */}
          <p className="font-semibold">INCOIS</p>
          <p className="font-semibold">NDMA</p>
          <p className="font-semibold">Indian Coast Guard</p>
          <p className="font-semibold">Port Authorities</p>
        </div>
      </div>
    </section>
  );
}
