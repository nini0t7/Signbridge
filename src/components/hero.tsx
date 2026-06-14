import Link from "next/link";
import { LANGUAGES } from "@/lib/sign-data";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#39231f]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,124,93,0.28),transparent_34%),radial-gradient(circle_at_top_right,rgba(238,215,197,0.2),transparent_36%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
        <div>
          <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
            Multilingual sign-language workspace
          </div>
          <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
            One bright workspace for ASL, WSL, and ISL.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#f8ece7]">
            SignBridge brings camera translation, sign dictionaries, and model-ready workflows into one privacy-first interface for American, Welsh, and Indian Sign Language users.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/translate" className="inline-flex items-center justify-center rounded-full bg-[#eed7c5] px-6 py-3 text-base font-black text-[#39231f] transition hover:bg-[#eee2df]">
              Open translator
            </Link>
            <Link href="/languages" className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-base font-black text-white transition hover:bg-white/10">
              Explore languages
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-[#eed7c5]/30 bg-[#b36a5e]/25 p-4 shadow-2xl shadow-black/30 backdrop-blur">
          <div className="rounded-[1.5rem] border border-[#eed7c5]/20 bg-[#2b1814]/95 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#eed7c5]">Live workspace</p>
                <h2 className="mt-1 text-2xl font-black text-white">Three languages, one flow</h2>
              </div>
              <span className="rounded-full bg-[#eed7c5] px-3 py-1 text-xs font-black text-[#39231f]">
                Local-first UI
              </span>
            </div>
            <div className="mt-6 grid gap-3">
              {LANGUAGES.map((language) => (
                <div key={language.key} className="rounded-2xl border border-[#eed7c5]/20 bg-[#39231f] p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-black text-[#eed7c5]">
                        {language.shortName}
                      </p>
                      <p className="mt-1 text-sm text-[#f8ece7]">{language.region}</p>
                    </div>
                    <span className="rounded-full bg-[#eed7c5] px-3 py-1 text-xs font-bold text-[#39231f]">
                      {language.words.length} starter signs
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
