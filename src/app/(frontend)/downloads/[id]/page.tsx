import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { downloadHref, getDownloads, getDownloadsPage } from "@/content";
import { Container } from "@/components/ui";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const d = (await getDownloads()).find((x) => String(x.id) === id);
  return { title: d?.title ?? "Download" };
}

export default async function DownloadPage({ params }: Props) {
  const [{ id }, items, copy] = await Promise.all([params, getDownloads(), getDownloadsPage()]);
  const d = items.find((x) => String(x.id) === id);
  if (!d?.url) notFound();

  return (
    <section className="pb-16 pt-32 sm:pb-24 sm:pt-44">
      <Container>
        <Link href="/downloads" className="text-sm font-bold uppercase tracking-[0.2em] text-brand-700 underline decoration-accent decoration-2 underline-offset-[6px]">
          ← {copy.backButton}
        </Link>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-3xl font-bold leading-tight text-brand-900 sm:text-5xl">{d.title}</h1>
            {d.description && <p className="mt-4 max-w-3xl text-ink/80 sm:text-lg">{d.description}</p>}
          </div>
          <a
            href={downloadHref(d.url)}
            download={d.filename ?? true}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-sand px-5 py-3 font-display text-lg font-bold text-brand-900 transition-colors hover:bg-accent hover:text-white sm:text-xl"
          >
            {copy.downloadButton}
          </a>
        </div>
        <object data={d.url} type="application/pdf" aria-label={d.title} className="mt-8 h-[80vh] w-full rounded-3xl bg-white">
          <p className="p-8 text-ink/80">
            {copy.fallback}{" "}
            <a href={d.url} target="_blank" rel="noreferrer" className="font-bold underline decoration-accent decoration-2 underline-offset-4">{d.title}</a>
          </p>
        </object>
      </Container>
    </section>
  );
}
