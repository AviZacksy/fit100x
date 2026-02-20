import Link from "next/link";
import Footer from "../components/Footer";
import Header from "../components/Header";

const posts = [
  { slug: "chest-exercises-form", title: "Chest: Best exercises and correct form", tag: "Body part", excerpt: "Which exercises hit the chest best, and how to perform them with proper form. Bench press, push-ups, flyes — setup and common mistakes." },
  { slug: "pull-up-form-beginners", title: "Pull-ups: Form and progressions for beginners", tag: "Calisthenics", excerpt: "Step-by-step pull-up form. Progressions from dead hang to first rep, and how to scale with bands or negatives." },
  { slug: "when-to-train-what", title: "When to train what — recovery and split basics", tag: "Programming", excerpt: "How often to train each body part, rest days, and simple split ideas so you don’t overdo it or under-recover." },
  { slug: "back-anatomy-exercises", title: "Back muscles: Anatomy and key exercises", tag: "Body part", excerpt: "Lats, rhomboids, traps — what they do and which movements target them. Rows, pull-downs, and form tips." },
  { slug: "push-up-variations-form", title: "Push-up variations and form guide", tag: "Calisthenics", excerpt: "Standard, wide, diamond, decline — how to do each with good form. Progressions to make push-ups harder or easier." },
  { slug: "leg-day-basics", title: "Leg day basics: Squats, lunges and form", tag: "Body part", excerpt: "Squat depth, knee position, lunges and single-leg work. How to train legs safely and effectively." },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen min-w-0 overflow-x-hidden bg-stone-50">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-16">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Blog
        </h1>
        <p className="mt-2 text-base text-stone-600 sm:mt-3 sm:text-lg">
          Body parts, exercises, form and programming — clear guides so you train right.
        </p>
        <ul className="mt-8 border-t border-stone-200 sm:mt-12">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="block border-b border-stone-200 py-4 text-stone-900 hover:underline min-h-[44px] sm:min-h-0 sm:py-5">
                <span className="text-sm text-stone-500">{post.tag}</span>
                <h2 className="mt-1 font-semibold break-words">{post.title}</h2>
                <p className="mt-1 text-sm text-stone-600">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>

      <Footer />
    </div>
  );
}
