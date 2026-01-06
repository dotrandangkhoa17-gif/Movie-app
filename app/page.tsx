import Link from "next/link";
import MovieCard from "../components/MovieCard";
import { movies } from "../lib/data";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6">
      <section className="mb-6 flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Khám phá phim</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Danh sách phim demo để bạn trải nghiệm giao diện. Chọn một phim để xem chi tiết hoặc phát ngay.
        </p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>

      <div className="mt-8 text-center text-sm text-zinc-500">
        <span>
          Dữ liệu chỉ dùng cho mục đích demo. Bạn có thể vào trang
          {" "}
          <Link href={`/movies/${movies[0].id}`} className="underline hover:text-zinc-700 dark:hover:text-zinc-300">
            chi tiết phim mẫu
          </Link>
          {" "}
          hoặc {" "}
          <Link href={`/watch/${movies[0].id}`} className="underline hover:text-zinc-700 dark:hover:text-zinc-300">
            phát ngay
          </Link>
          .
        </span>
      </div>
    </main>
  );
}
