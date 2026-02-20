import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import Header from "../../components/Header";

const posts: Record<string, { title: string; tag: string; content: string }> = {
  "chest-exercises-form": {
    title: "Chest: Best exercises and correct form",
    tag: "Body part",
    content: `
      The chest (pectorals) is one of the most trained muscle groups. Here’s how to hit it properly.

      **Best exercises**
      - **Bench press (barbell or dumbbell):** Lie flat, grip slightly wider than shoulder-width. Lower to mid-chest, drive up without bouncing the bar.
      - **Push-ups:** Hands under or slightly outside shoulders. Keep core tight, don’t let hips sag or pike.
      - **Cable or dumbbell flyes:** Slight bend in elbows, squeeze at the top. Don’t use too much weight — focus on the stretch and contraction.

      **Form tips**
      - Retract your shoulder blades (pull them back and down) so the chest does the work, not the shoulders.
      - Control the eccentric (lowering) phase — 2–3 seconds.
      - Breathe out as you push, in as you lower.

      **Common mistakes**
      - Flaring elbows too much (can bother shoulders).
      - Bouncing the bar or going too fast.
      - Not going through full range of motion.
    `,
  },
  "pull-up-form-beginners": {
    title: "Pull-ups: Form and progressions for beginners",
    tag: "Calisthenics",
    content: `
      Pull-ups are a top exercise for back and biceps. Nail the form first, then add reps.

      **Correct form**
      - Grip the bar slightly wider than shoulder-width. Palms away (overhand) or toward you (underhand/chinups).
      - Start from a dead hang — arms fully extended, shoulders engaged (don’t sink into them).
      - Pull until your chin clears the bar (or chest to bar for advanced). Don’t kip or swing.
      - Lower with control to full hang.

      **Progressions**
      1. **Dead hang:** Build grip and shoulder stability.
      2. **Scapular pulls:** From hang, pull shoulder blades down and back (small movement).
      3. **Negatives:** Jump or step up, then lower slowly (5–8 seconds).
      4. **Band-assisted pull-ups:** Use a band to reduce bodyweight.
      5. **Full pull-ups:** Once you can do 1–2 clean reps, add volume gradually.

      **When to do them**
      - 2–3 times per week is enough for most. Rest at least a day between heavy pull-up days.
    `,
  },
  "when-to-train-what": {
    title: "When to train what — recovery and split basics",
    tag: "Programming",
    content: `
      Confused about how often to train and how to split your week? Here’s a simple framework.

      **Recovery basics**
      - Muscles need roughly 48–72 hours before they’re ready for another hard session.
      - So if you train chest Monday, Tuesday can be legs or back — not chest again.
      - Sleep and food matter as much as the split.

      **Simple splits**
      - **Full body (3x/week):** Mon, Wed, Fri. Good for beginners. Each day hits major movements (push, pull, legs).
      - **Upper / Lower (4x/week):** Upper Monday/Thursday, Lower Tuesday/Friday. More volume per body part.
      - **Push / Pull / Legs (3–6x/week):** Push = chest, shoulders, triceps. Pull = back, biceps. Legs = quads, hamstrings, glutes. Rotate and never do the same type two days in a row.

      **What to do when**
      - Do hard or heavy sessions when you’re fresh (e.g. morning or after a rest day).
      - Keep at least one full rest day per week, or do light movement (walk, stretch) instead of another gym day.
    `,
  },
  "back-anatomy-exercises": {
    title: "Back muscles: Anatomy and key exercises",
    tag: "Body part",
    content: `
      The back has several major muscles. Knowing them helps you pick the right exercises.

      **Main muscles**
      - **Lats (latissimus dorsi):** Big “wing” muscles. Pull-downs, pull-ups, rows.
      - **Rhomboids:** Between shoulder blades. Rows and retraction work.
      - **Traps (trapezius):** Upper back and neck. Rows, shrugs, deadlifts.
      - **Erector spinae:** Along the spine. Deadlifts, back extensions, good mornings.

      **Key exercises**
      - **Vertical pull:** Pull-ups, lat pull-down — focus on driving elbows down and back.
      - **Horizontal pull:** Rows (barbell, dumbbell, cable). Squeeze shoulder blades at the top.
      - **Hip hinge:** Deadlifts and variants for lower back and posterior chain.

      **Form tip**
      - Think “pull with the elbow,” not just the hand. That keeps the back doing the work instead of the arms.
    `,
  },
  "push-up-variations-form": {
    title: "Push-up variations and form guide",
    tag: "Calisthenics",
    content: `
      Push-ups are versatile. Get the standard form right, then try variations.

      **Standard push-up**
      - Hands under or slightly wider than shoulders. Body in a straight line (core tight).
      - Lower until chest nearly touches the floor. Elbows at about 45° from the body (not fully flared).
      - Push back up to full lockout.

      **Variations**
      - **Wide hands:** More chest emphasis.
      - **Diamond (hands close under chest):** More triceps.
      - **Decline (feet on box):** Harder, more upper chest.
      - **Incline (hands on box):** Easier, good for beginners.

      **Progressions**
      - Start with incline if needed. Then flat. Then add deficit (hands on plates) or weight vest for more difficulty.
    `,
  },
  "leg-day-basics": {
    title: "Leg day basics: Squats, lunges and form",
    tag: "Body part",
    content: `
      Leg training builds strength and size. Here’s how to do it safely and effectively.

      **Squats**
      - Stand with feet shoulder-width or slightly wider. Toes can point out a little.
      - Break at hips and knees together. Lower until thighs are at least parallel to the floor (or deeper if mobility allows).
      - Keep chest up, core braced. Drive through the whole foot to stand.
      - Knee over toe is fine if it’s natural for your body; don’t force it inward.

      **Lunges**
      - Step forward or backward. Lower back knee toward the floor. Front knee stays over the ankle.
      - Push through the front foot to return. Alternate or do all one leg first.

      **Single-leg work**
      - Split squats, step-ups, and single-leg RDLs help balance and fix weaknesses.

      **How often**
      - 1–2 leg days per week is a good start. Recovery is key — don’t smash legs every day.
    `,
  },
};

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) notFound();

  return (
    <div className="min-h-screen min-w-0 overflow-x-hidden bg-stone-50">
      <Header />

      <article className="mx-auto max-w-2xl px-4 py-8 sm:px-8 sm:py-16">
        <Link href="/blog" className="text-sm font-medium text-stone-600 hover:text-stone-900 py-2 inline-block">← Blog</Link>
        <p className="mt-4 text-sm text-stone-500">{post.tag}</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">{post.title}</h1>
        <div className="mt-6 space-y-5 text-stone-700 sm:mt-8 sm:space-y-6">
          {post.content.trim().split("\n\n").map((block, i) => {
            const trimmed = block.trim();
            if (!trimmed) return null;
            if (/^\*\*[^*]+\*\*$/.test(trimmed)) {
              return <h2 key={i} className="mt-10 text-lg font-semibold text-stone-900 first:mt-0">{trimmed.replace(/\*\*/g, "")}</h2>;
            }
            if (trimmed.startsWith("- ")) {
              const items = trimmed.split("\n").filter((l) => l.startsWith("- "));
              return (
                <ul key={i} className="list-inside list-disc space-y-1">
                  {items.map((item, j) => (
                    <li key={j}>{item.replace(/^- /, "").replace(/\*\*([^*]+)\*\*/g, (_, s) => s).trim()}</li>
                  ))}
                </ul>
              );
            }
            const parts = trimmed.split(/(\*\*[^*]+\*\*)/g);
            return (
              <p key={i} className="leading-relaxed">
                {parts.map((part, j) =>
                  part.startsWith("**") && part.endsWith("**") ? (
                    <strong key={j} className="font-semibold text-stone-900">{part.slice(2, -2)}</strong>
                  ) : (
                    <span key={j}>{part}</span>
                  )
                )}
              </p>
            );
          })}
        </div>
      </article>

      <Footer />
    </div>
  );
}
