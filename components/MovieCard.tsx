import Link from "next/link";
import type { Movie } from "../lib/data";

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link
      href={`/movies/${movie.id}`}
      className="group overflow-hidden rounded-lg border border-zinc-200/70 bg-white shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <img
          src={movie.poster}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="space-y-1 p-3">
        <h3 className="line-clamp-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {movie.title}
        </h3>
        <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          <span>{movie.year}</span>
          <span>•</span>
          <span className="line-clamp-1">{movie.genres.join(", ")}</span>
        </div>
      </div>
    </Link>
  );
}
