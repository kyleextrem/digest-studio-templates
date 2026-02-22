import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6">
      <h1 className="text-2xl font-semibold text-stone-800">Page not found</h1>
      <p className="text-sm text-stone-500 text-center max-w-sm">
        The page you’re looking for doesn’t exist. Try the homepage or main sections below.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="text-sm font-medium underline hover:no-underline text-stone-700"
        >
          Home
        </Link>
        <Link
          href="/menu"
          className="text-sm font-medium underline hover:no-underline text-stone-700"
        >
          Menu
        </Link>
        <Link
          href="/about"
          className="text-sm font-medium underline hover:no-underline text-stone-700"
        >
          About
        </Link>
        <Link
          href="/gallery"
          className="text-sm font-medium underline hover:no-underline text-stone-700"
        >
          Gallery
        </Link>
        <Link
          href="/contact"
          className="text-sm font-medium underline hover:no-underline text-stone-700"
        >
          Contact
        </Link>
      </div>
    </div>
  );
}
