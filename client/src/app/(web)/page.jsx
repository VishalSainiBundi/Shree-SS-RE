import Link from "next/link";
import Card from "@/components/web/card";
import SearchSection from "@/components/web/search";
import getProperty from "@/api_calls/getproperty";

export default async function RealEstateHomePage() {
  const properties = await getProperty();
  const data = properties?.data || [];

  return (
    <div className="bg-[#f7f5f0] text-[#211f1a]">
      <section className="relative min-h-[680px] h-[86vh] max-h-[900px] overflow-hidden bg-[#25241f]">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=90&w=2200&auto=format&fit=crop')" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#171713]/80 via-[#171713]/40 to-transparent" />
        <div className="absolute inset-5 border border-white/20 md:inset-8" />
        <div className="relative mx-auto flex h-full max-w-7xl items-center px-9 lg:px-14">
          <div className="max-w-3xl text-white">
            <p className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.38em] text-[#dfc58e]"><span className="h-px w-10 bg-[#dfc58e]" />Exceptional homes. Distinctive living.</p>
            <h1 className="font-serif text-5xl font-normal leading-[1.08] tracking-[-0.035em] sm:text-6xl lg:text-[82px]">A finer way<br />to find <em className="font-normal text-[#dfc58e]">home.</em></h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-white/75 md:text-lg">Discover considered residences and remarkable places, selected for the way you want to live.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/properties" className="inline-flex items-center gap-6 bg-[#c3a66b] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#191914] transition hover:bg-[#dfc58e]">Explore residences <span aria-hidden="true">?</span></Link>
              <Link href="/contect-dropdown" className="inline-flex items-center border border-white/50 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white hover:bg-white hover:text-[#191914]">Speak with an advisor</Link>
            </div>
          </div>
          <div className="absolute bottom-12 right-14 hidden items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-white/70 lg:flex"><span className="h-px w-12 bg-[#dfc58e]" /> Curated property collection</div>
        </div>
      </section>

      <SearchSection properties={data} />
      <Card properties={properties} />

      <section className="bg-[#eeece6] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-10">
          <div className="relative pl-5 pb-5">
            <div className="absolute bottom-0 left-0 top-5 w-[82%] border border-[#b89a60]" />
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=90&w=1400&auto=format&fit=crop" alt="Contemporary residence framed by landscaped gardens" className="relative h-[360px] w-full object-cover md:h-[520px]" />
          </div>
          <div className="py-4">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#a1844f]">The Shree SS difference</p>
            <h2 className="max-w-xl font-serif text-4xl font-normal leading-tight tracking-[-0.025em] md:text-6xl">Finding a place that feels unmistakably <em className="text-[#a1844f]">yours.</em></h2>
            <p className="mt-7 max-w-lg leading-8 text-[#6f6b61]">A home is more than an address. Our local specialists bring thoughtful guidance, trusted expertise and a carefully selected collection of exceptional properties to every search.</p>
            <div className="mt-9 grid max-w-md grid-cols-2 border-y border-[#d5d0c4] py-6">
              <div><p className="font-serif text-4xl">12<span className="text-[#a1844f]">+</span></p><p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#777267]">Years of experience</p></div>
              <div className="border-l border-[#d5d0c4] pl-8"><p className="font-serif text-4xl">500<span className="text-[#a1844f]">+</span></p><p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#777267]">Successful placements</p></div>
            </div>
            <Link href="/about" className="mt-8 inline-flex items-center gap-5 border-b border-[#a1844f] pb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#28261f] hover:text-[#a1844f]">Discover our story <span aria-hidden="true">?</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
}