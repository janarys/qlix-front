import { notFound } from "next/navigation";

export async function server_fetcher(url: string) {
  const res = await fetch(url);
  if (res.status !== 200) {
    return notFound();
  }
  return res.json();
}
