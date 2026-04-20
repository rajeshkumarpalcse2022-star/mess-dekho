import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PGCard } from "@/components/PGCard";
import { ExpertHelpWidget } from "@/components/ExpertHelpWidget";
import { SearchBar } from "@/components/search/SearchBar";
import { dataStore } from "@/context/AuthContext";
import { CITIES } from "@/data/mockData";
import { ArrowRight, IndianRupee, ShieldCheck, Soup, Sparkles, Star, Users } from "lucide-react";

const HERO_IMG = "https://images.unsplash.com/photo-1617341623760-1919df79274c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDB8fHx8MTc3NjYyODQ0Mnww&ixlib=rb-4.1.0&q=85";
const STUDENTS_IMG = "https://images.pexels.com/photos/6684600/pexels-photo-6684600.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const FOOD_IMG = "https://images.pexels.com/photos/5775684/pexels-photo-5775684.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

export default function Home() {
  const nav = useNavigate();

  const allPGs = dataStore.getPGs().filter((p) => p.status === "approved");
  const featured = allPGs.filter((p) => p.featured).slice(0, 6);

  return (
    <div className="bg-[#F9FAFB]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden" data-testid="home-hero">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/85 via-emerald-800/70 to-emerald-900/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-20 lg:px-8 lg:pb-36 lg:pt-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-100 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> 12,400+ verified stays across India
          </div>
          <h1 className="mt-5 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl" data-testid="home-hero-title">
            Find a PG that actually feels like <span className="text-orange-300">home.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-emerald-50/90">
            Hand-vetted PGs, hostels & mess services — transparent pricing, real resident reviews, and home-cooked meals included.
          </p>

          {/* OYO-style composed search bar */}
          <div className="mt-10 max-w-5xl">
            <SearchBar />
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-sm text-emerald-50/90">
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-orange-300" /> Verified owners</div>
            <div className="flex items-center gap-2"><Soup className="h-4 w-4 text-orange-300" /> Home-style meals</div>
            <div className="flex items-center gap-2"><Users className="h-4 w-4 text-orange-300" /> 40k+ happy residents</div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">Handpicked</div>
            <h2 className="mt-2 font-heading text-3xl font-bold text-gray-900 lg:text-4xl" data-testid="featured-title">
              Featured stays this week
            </h2>
          </div>
          <button
            onClick={() => nav("/listings")}
            className="hidden items-center gap-1 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-800 transition hover:border-emerald-300 hover:text-emerald-700 md:flex"
            data-testid="view-all-btn"
          >
            View all <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((pg, i) => (
            <PGCard key={pg.id} pg={pg} index={i} />
          ))}
        </div>
      </section>

      {/* Why Mess Dekho */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-8 rounded-3xl bg-white p-6 shadow-soft lg:grid-cols-5 lg:p-10">
          <div className="lg:col-span-2">
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">The Mess Dekho way</div>
            <h3 className="mt-3 font-heading text-3xl font-bold text-gray-900 lg:text-4xl">
              More than a bed. It's where your next chapter begins.
            </h3>
            <p className="mt-4 text-gray-600">
              We don't list every PG in town. Each property is visited, reviewed, and pressure-tested on five things that matter to residents — safety, food, internet, sleep, and community.
            </p>
            <button
              onClick={() => nav("/listings")}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
              data-testid="why-cta"
            >
              Start exploring <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
            <div className="rounded-2xl border border-gray-100 bg-emerald-50/40 p-6">
              <ShieldCheck className="h-7 w-7 text-emerald-700" />
              <div className="mt-4 font-heading text-lg font-semibold text-gray-900">Verified Owners</div>
              <p className="mt-1 text-sm text-gray-600">Every owner is KYC-verified; we run background checks on premises safety.</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <Soup className="h-7 w-7 text-orange-700" />
              <div className="mt-4 font-heading text-lg font-semibold text-gray-900">Mess Certified</div>
              <p className="mt-1 text-sm text-gray-600">Weekly menu audits and anonymous resident feedback loop.</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <Star className="h-7 w-7 text-emerald-700" />
              <div className="mt-4 font-heading text-lg font-semibold text-gray-900">Real Reviews</div>
              <p className="mt-1 text-sm text-gray-600">Only residents who've stayed 30+ days can leave reviews.</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-emerald-50/40 p-6">
              <IndianRupee className="h-7 w-7 text-orange-700" />
              <div className="mt-4 font-heading text-lg font-semibold text-gray-900">Fair Pricing</div>
              <p className="mt-1 text-sm text-gray-600">No hidden fees. No brokerage. Lock rent for up to 12 months.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular cities */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">Trending</div>
        <h3 className="mt-2 font-heading text-3xl font-bold text-gray-900 lg:text-4xl">Popular cities</h3>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CITIES.map((c) => (
            <button
              key={c}
              onClick={() => nav(`/listings?city=${c}`)}
              className="group relative aspect-[16/9] overflow-hidden rounded-2xl bg-gray-200 text-left"
              data-testid={`city-tile-${c.toLowerCase()}`}
            >
              <img
                src={c === "Pune" ? STUDENTS_IMG : FOOD_IMG}
                alt={c}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-emerald-900/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                <div>
                  <div className="font-heading text-xl font-bold text-white">{c}</div>
                  <div className="text-xs text-emerald-100">
                    {allPGs.filter((p) => p.city === c).length} properties
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-white opacity-0 transition group-hover:opacity-100" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <Footer />
      <ExpertHelpWidget />
    </div>
  );
}
