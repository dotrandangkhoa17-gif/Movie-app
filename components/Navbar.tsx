import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/60 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-semibold">
          <span className="inline-block h-6 w-6 rounded bg-zinc-900 dark:bg-zinc-100"></span>
          <span className="text-zinc-900 dark:text-zinc-100">MovieHub</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-300">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-100">Trang chủ</Link>
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-100">Thể loại</Link>
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-100">Phim mới</Link>
        </nav>
      </div>
    </header>
  );
}
