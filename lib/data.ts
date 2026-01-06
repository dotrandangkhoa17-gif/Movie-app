export type Movie = {
  id: string;
  title: string;
  year: number;
  poster: string;
  description: string;
  hls: string;
  genres: string[];
};

export const movies: Movie[] = [
  {
    id: "1",
    title: "The Sample Adventure",
    year: 2024,
    poster: "https://image.tmdb.org/t/p/w500/8YFL5QQVPy3AgrEQxNYVSgiPEbe.jpg",
    description:
      "Một chuyến phiêu lưu mẫu để minh họa giao diện xem phim. Dữ liệu chỉ dùng để demo.",
    hls: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    genres: ["Action", "Adventure"],
  },
  {
    id: "2",
    title: "City Nights",
    year: 2023,
    poster: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
    description:
      "Một câu chuyện đô thị hư cấu. Poster và mô tả từ nguồn công khai để demo.",
    hls: "https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8",
    genres: ["Drama"],
  },
  {
    id: "3",
    title: "Planet Blue",
    year: 2022,
    poster: "https://image.tmdb.org/t/p/w500/5N20rQURev5CNDcMjHVUZhpoCNC.jpg",
    description:
      "Khám phá đại dương xanh. Chỉ là demo. HLS dùng nguồn public để thử nghiệm.",
    hls: "https://moctopus-pub.s3.eu-central-1.amazonaws.com/hls/bbb/playlist.m3u8",
    genres: ["Documentary"],
  },
];
