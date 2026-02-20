import Link from "next/link";
import { experts } from "@/data/experts";
import Footer from "./components/Footer";
import Header from "./components/Header";

export default function Home() {
  return (
    <div className="min-h-screen min-w-0 overflow-x-hidden bg-stone-50">
      <Header />

      {/* Hero */}
      <section className="border-b border-stone-200 bg-white px-4 pt-12 pb-16 sm:px-8 sm:pt-24 sm:pb-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm text-stone-500">
            Gym · Calisthenics · Knowledge
          </p>
          <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-stone-900 sm:mt-4 sm:text-4xl sm:leading-[1.15] md:text-5xl lg:text-6xl">
            Learn the right form. Connect with the right experts.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone-600 sm:mt-6 sm:text-lg">
            Body parts, exercises, when to do what — clear articles in the blog. Plus connect with gym trainers and calisthenics experts for personalised guidance.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 sm:mt-10 sm:gap-6">
            <Link href="/blog" className="text-stone-900 font-medium underline hover:no-underline">
              Read the blog
            </Link>
            <Link href="/experts" className="text-stone-900 font-medium underline hover:no-underline">
              Find experts
            </Link>
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="border-b border-stone-200 bg-white px-4 py-12 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                Knowledge first
              </h2>
              <p className="mt-2 text-base text-stone-600 sm:mt-3 sm:text-lg">
                Body parts, exercise form, when to do what — all in the blog.
              </p>
            </div>
            <Link href="/blog" className="shrink-0 text-sm font-medium text-stone-900 underline hover:no-underline sm:py-2">
              View all posts
            </Link>
          </div>
          <ul className="mt-8 space-y-0 border-t border-stone-200 sm:mt-12">
            {[
              { slug: "chest-exercises-form", title: "Chest: Best exercises and correct form", tag: "Body part" },
              { slug: "pull-up-form-beginners", title: "Pull-ups: Form and progressions for beginners", tag: "Calisthenics" },
              { slug: "when-to-train-what", title: "When to train what — recovery and split basics", tag: "Programming" },
            ].map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block border-b border-stone-200 py-4 text-stone-900 hover:underline min-h-[44px] sm:min-h-0"
                >
                  <span className="text-sm text-stone-500">{post.tag}</span>
                  <span className="mx-2 text-stone-400">·</span>
                  <span className="break-words">{post.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Experts preview — real names & specialties */}
      <section className="border-b border-stone-200 bg-stone-50 px-4 py-12 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                Train with people who know their stuff
              </h2>
              <p className="mt-2 text-base text-stone-600 sm:mt-3 sm:text-lg">
                Gym and calisthenics coaches you can message directly. One-on-one plans and form help.
              </p>
            </div>
            <Link href="/experts" className="shrink-0 text-sm font-medium text-stone-900 underline hover:no-underline sm:py-2">
              View all experts
            </Link>
          </div>
          <ul className="mt-8 space-y-1 border-t border-stone-200 sm:mt-12">
            {experts.map((ex) => (
              <li key={ex.id} className="border-b border-stone-200 py-4 sm:py-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-stone-900">{ex.name}</h3>
                    <p className="text-sm text-stone-600 break-words">{ex.specialty} · {ex.tagline}</p>
                  </div>
                  <a
                    href={`mailto:abhizacksy@gmail.com?subject=Fit100x – Connect with ${ex.name}`}
                    className="inline-block py-2 text-sm font-medium text-stone-900 underline hover:no-underline sm:shrink-0"
                  >
                    Message
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-b border-stone-200 bg-white px-4 py-12 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Pricing
          </h2>
          <p className="mt-2 text-base text-stone-600 sm:mt-3 sm:text-lg">
            Choose what works for you. All prices in INR.
          </p>
          <div className="mt-8 grid gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8">
            {/* Free */}
            <div className="border border-stone-200 bg-stone-50/50 p-4 sm:p-6">
              <h3 className="text-lg font-semibold text-stone-900">Free</h3>
              <p className="mt-2 text-xl font-bold text-stone-900 sm:text-2xl">₹0 <span className="text-sm font-normal text-stone-500">forever</span></p>
              <ul className="mt-4 space-y-2 text-sm text-stone-600 sm:mt-6 sm:space-y-3">
                <li>Full blog access — all articles</li>
                <li>View all experts and their profiles</li>
                <li>Message experts (they may reply as per their time)</li>
              </ul>
            </div>
            {/* Pro */}
            <div className="border-2 border-stone-900 bg-white p-4 sm:p-6">
              <h3 className="text-lg font-semibold text-stone-900">Pro</h3>
              <p className="mt-2 text-xl font-bold text-stone-900 sm:text-2xl">₹499 <span className="text-sm font-normal text-stone-500">/ month</span></p>
              <p className="mt-1 text-sm text-stone-500">Billed monthly. Cancel anytime.</p>
              <ul className="mt-4 space-y-2 text-sm text-stone-600 sm:mt-6 sm:space-y-3">
                <li>Everything in Free</li>
                <li>Priority reply from experts (within 24–48 hours)</li>
                <li>One custom workout or nutrition plan per month</li>
                <li>Form check (send video, get feedback)</li>
                <li>Direct chat/email with your assigned expert</li>
              </ul>
              <a
                href="mailto:abhizacksy@gmail.com?subject=Fit100x Pro – I want to subscribe"
                className="mt-5 inline-block min-h-[44px] border border-stone-900 bg-stone-900 px-4 py-3 text-sm font-medium text-white hover:bg-stone-800 sm:mt-6 sm:py-2"
              >
                Get Pro
              </a>
            </div>
          </div>
          <p className="mt-6 text-sm text-stone-500 sm:mt-8">
            GST extra as applicable. Pro renews every month until you cancel. Refund within 7 days if not satisfied.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
