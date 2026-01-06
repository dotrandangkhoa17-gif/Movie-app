import { notFound } from "next/navigation";
import { movies, type Movie } from "@/lib/data";
import Player from "@/components/Player";
import Link from "next/link";

export default function WatchPage({ params }: { params: { id: string } }) {
  const movie = movies.find((m: Movie) => m.id === params.id);
  if (!movie) return notFound();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6">
      <nav className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
        <Link href={`/movies/${movie.id}`} className="hover:text-zinc-900 dark:hover:text-zinc-200">← Trở lại chi tiết</Link>
      </nav>

      <div className="mb-4">
        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{movie.title}</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{movie.year} • {movie.genres.join(", ")}</p>
      </div>

      <div className="aspect-video w-full overflow-hidden rounded-lg border border-zinc-200/70 bg-black dark:border-zinc-800">
        <Player src={movie.hls} poster={movie.poster} className="h-full w-full" autoPlay />
      </div>
    </main>
  );
}
