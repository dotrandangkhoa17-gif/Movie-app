import Link from "next/link";
import { notFound } from "next/navigation";
import { movies, type Movie } from "@/lib/data";

export default function MovieDetail({ params }: { params: { id: string } }) {
  const movie = movies.find((m: Movie) => m.id === params.id);
  if (!movie) return notFound();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6">
      <nav className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-200">Trang chủ</Link>
        <span className="mx-2">/</span>
        <span className="text-zinc-900 dark:text-zinc-100">{movie.title}</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        <div className="overflow-hidden rounded-lg border border-zinc-200/70 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <img src={movie.poster} alt={movie.title} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{movie.title}</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <span>{movie.year}</span>
            <span>•</span>
            <span>{movie.genres.join(", ")}</span>
          </div>
          <p className="text-zinc-700 dark:text-zinc-300">{movie.description}</p>

          <div className="pt-2">
            <Link href={`/watch/${movie.id}`} className="inline-flex items-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
              Xem ngay
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
