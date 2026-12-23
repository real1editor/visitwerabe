import { newsOne } from "./news-1";
import { newsTwo } from "./news-2";
import type { NewsPost } from "./types";

export const news: NewsPost[] = [...newsOne, ...newsTwo].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export const getNews = (slug: string) => news.find((item) => item.slug === slug);

export const newsCategories = [
  { id: "all", label: "All updates" },
  { id: "culture", label: "Culture & Events" },
  { id: "tourism", label: "Tourism" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "announcement", label: "Announcements" },
] as const;

export const categoryLabel = (id: NewsPost["category"]) =>
  newsCategories.find((item) => item.id === id)?.label ?? "Updates";
