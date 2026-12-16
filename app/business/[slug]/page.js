import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchBusinessBySlug } from "@/lib/businesses";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { business } = await fetchBusinessBySlug(slug);
  return { title: business ? business.name : "Business not found" };
}

export default async function BusinessPage({ params }) {
  const { slug } = await params;

  const { business, error } = await fetchBusinessBySlug(slug);

  if (error) {
    return <p className="p-8">Could not load this business. Please try again later.</p>;
  }

  if (!business) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/#results" className="text-sm font-semibold text-brand hover:underline">
        ← Back to all businesses
      </Link>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row">
        {business.image && (
          <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-xl sm:w-56">
            <Image
              src={business.image}
              alt={business.name}
              fill
              sizes="(max-width: 640px) 100vw, 224px"
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted">
            {business.category} · {business.area}
          </p>
          <h1 className="text-3xl font-bold text-ink">{business.name}</h1>
          {business.owner && <p className="text-muted">Run by {business.owner}</p>}

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-dark">
              Registered business
            </span>
            {business.food_registered && (
              <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-dark">
                Food registration
              </span>
            )}
          </div>

          <div className="mt-2 flex flex-wrap gap-3">
            {business.whatsapp && (
              <a
                href={`https://wa.me/${business.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-brand-dark px-4 py-2 font-semibold text-white hover:bg-brand"
              >
                WhatsApp
              </a>
            )}
            {business.phone && (
              <a
                href={`tel:${business.phone}`}
                className="rounded-lg border border-line px-4 py-2 font-semibold text-ink hover:border-brand"
              >
                Call
              </a>
            )}
          </div>
        </div>
      </div>

      <section className="mt-8 border-t border-line pt-6">
        <h2 className="text-lg font-semibold text-ink">About</h2>
        <p className="mt-2 text-ink">{business.description}</p>
      </section>

      <section className="mt-6 border-t border-line pt-6">
        <h2 className="text-lg font-semibold text-ink">Languages spoken</h2>
        <p className="mt-2 text-ink">{business.languages.join(", ")}</p>
      </section>

      {business.cultures?.length > 0 && (
        <section className="mt-6 border-t border-line pt-6">
          <h2 className="text-lg font-semibold text-ink">Cuisine or culture</h2>
          <p className="mt-2 text-ink">{business.cultures.join(", ")}</p>
        </section>
      )}

     
      <section className="mt-6 border-t border-line pt-6">
        <h2 className="text-lg font-semibold text-ink">Area</h2>
        <p className="mt-2 text-ink">{business.area}, Stockholm</p>
        <iframe
          title={`Map of ${business.area}, Stockholm`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(business.area + ", Stockholm")}&output=embed`}
          className="mt-3 h-64 w-full rounded-xl border border-line"
          loading="lazy"
        />
      </section>

      {business.registration_note && (
        <p className="mt-8 border-t border-line pt-6 text-sm text-muted">
          {business.registration_note}
        </p>
      )}
    </div>
  );
}