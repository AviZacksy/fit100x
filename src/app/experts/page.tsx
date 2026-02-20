import Link from "next/link";
import { gymExperts, calisthenicsExperts } from "@/data/experts";
import Footer from "../components/Footer";
import Header from "../components/Header";

function ExpertCard({
  name,
  specialty,
  tagline,
  bio,
}: {
  name: string;
  specialty: string;
  tagline: string;
  bio: string;
}) {
  return (
    <div className="border-b border-stone-200 py-4 last:border-b-0 sm:py-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <h3 className="font-semibold text-stone-900">{name}</h3>
          <p className="text-sm text-stone-500 break-words">{specialty} · {tagline}</p>
          <p className="mt-2 text-sm text-stone-600 sm:text-base">{bio}</p>
        </div>
        <a
          href={`mailto:abhizacksy@gmail.com?subject=Fit100x – Connect with ${name}`}
          className="inline-block py-2 text-sm font-medium text-stone-900 underline hover:no-underline sm:shrink-0"
        >
          Message
        </a>
      </div>
    </div>
  );
}

export default function ExpertsPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Header />

      <main className="mx-auto min-w-0 max-w-3xl px-4 py-8 sm:px-8 sm:py-16">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Experts you can message
        </h1>
        <p className="mt-2 text-base text-stone-600 sm:mt-3 sm:text-lg">
          Gym and calisthenics coaches. Hit Message to get in touch — they’ll reply with next steps.
        </p>

        <section id="gym" className="mt-10 sm:mt-14">
          <h2 className="text-xl font-semibold text-stone-900">Gym</h2>
          <div className="mt-4 border-t border-stone-200">
            {gymExperts.map((ex) => (
              <ExpertCard key={ex.id} name={ex.name} specialty={ex.specialty} tagline={ex.tagline} bio={ex.bio} />
            ))}
          </div>
        </section>

        <section id="calisthenics" className="mt-10 sm:mt-14">
          <h2 className="text-xl font-semibold text-stone-900">Calisthenics</h2>
          <div className="mt-4 border-t border-stone-200">
            {calisthenicsExperts.map((ex) => (
              <ExpertCard key={ex.id} name={ex.name} specialty={ex.specialty} tagline={ex.tagline} bio={ex.bio} />
            ))}
          </div>
        </section>

        <div className="mt-10 border-t border-stone-200 pt-6 sm:mt-14 sm:pt-8">
          <p className="font-semibold text-stone-900">Are you a trainer or coach?</p>
          <p className="mt-1 text-stone-600">Get listed here. Mail us at abhizacksy@gmail.com with your name, specialty and a short bio.</p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
