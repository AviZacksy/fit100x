import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-900 px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <Link href="/" className="text-lg font-bold text-white">
            Fit100x
          </Link>
          <nav className="flex flex-wrap gap-4 text-sm text-stone-400 sm:gap-6">
            <Link href="/blog" className="py-2 hover:text-white">Blog</Link>
            <Link href="/experts" className="py-2 hover:text-white">Experts</Link>
            <Link href="/#pricing" className="py-2 hover:text-white">Pricing</Link>
            <a href="mailto:abhizacksy@gmail.com" className="py-2 hover:text-white">Contact</a>
          </nav>
        </div>
        <div className="mt-6 border-t border-stone-700 pt-6 sm:mt-8 sm:pt-8">
          <p className="text-xs text-stone-500 sm:text-sm">
            © {new Date().getFullYear()} Fit100x. Gym & calisthenics — blog and expert connect.
          </p>
        </div>
      </div>
    </footer>
  );
}
