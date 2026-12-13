import Link from "next/link";
import { fetchBusinesses } from "@/lib/businesses";
import { CATEGORIES } from "@/lib/categories";
import BusinessCard from "@/components/BusinessCard";

export default async function Home({ searchParams }) {
  const {
    category = "",
    area = "",
    language = "",
    q = "",
  } = await searchParams;

  const { businesses, error } = await fetchBusinesses();

  const categories = CATEGORIES.map((c) => c.name);
  const areas = [...new Set(businesses.map((b) => b.area))].sort();
  const languages = [...new Set(businesses.flatMap((b) => b.languages))].sort();

  const search = q.toLowerCase();
  const results = businesses.filter(
    (b) =>
      (!category || b.category === category) &&
      (!area || b.area === area) &&
      (!language || b.languages.includes(language)) &&
      (!search ||
        b.name.toLowerCase().includes(search) ||
        b.description.toLowerCase().includes(search)),
  );

  return (
    <>
      <section className="bg-brand-light/40 px-4 py-16 text-center sm:py-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
          Hemma i Sverige · Stockholm
        </p>
        <h1 className="mx-auto mt-3 max-w-3xl text-balance text-3xl font-bold leading-tight text-ink sm:text-5xl">
          Find trusted local businesses that speak your language
        </h1>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-medium text-brand-dark">
          <li>Registered businesses only</li>
          <li aria-hidden="true" className="text-brand-dark/40">
            |
          </li>
          <li>Filter by language</li>
          <li aria-hidden="true" className="text-brand-dark/40">
            |
          </li>
          <li>Contact via WhatsApp</li>
        </ul>
      </section>

      <div className="px-4 py-10 sm:px-8">
        <section id="results" className="scroll-mt-4">
          <form
            action="/#results"
            className="grid gap-4 rounded-xl border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
          >
            <div className="flex flex-col gap-1">
              <input
                id="q"
                name="q"
                type="search"
                defaultValue={q}
                placeholder="e.g. cake"
                className="rounded-lg border border-line px-3 py-2"
              />
            </div>

            <div className="flex flex-col gap-1">
              <select
                id="category"
                name="category"
                defaultValue={category}
                className="rounded-lg border border-line px-3 py-2"
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <select
                id="area"
                name="area"
                defaultValue={area}
                className="rounded-lg border border-line px-3 py-2"
              >
                <option value="">All areas</option>
                {areas.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <select
                id="language"
                name="language"
                defaultValue={language}
                className="rounded-lg border border-line px-3 py-2"
              >
                <option value="">Any language</option>
                {languages.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark"
              >
                Apply
              </button>
              <Link
                href="/#results"
                className="rounded-lg border border-line px-4 py-2 text-center"
              >
                Clear
              </Link>
            </div>
          </form>

          <p className="mt-6 font-semibold text-ink" aria-live="polite">
            {error
              ? "Could not load businesses. Please try again later."
              : `${results.length} ${results.length === 1 ? "business" : "businesses"} found`}
          </p>

          {results.length > 0 ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((business) => (
                <BusinessCard key={business.id} business={business} />
              ))}
            </div>
          ) : (
            !error && (
              <p className="mt-4 rounded-xl border border-dashed border-line bg-white p-6 text-muted">
                No businesses match all filters. Try removing a filter.
              </p>
            )
          )}
        </section>
      </div>
    </>
  );
}
