import { fetchBusinesses } from "@/lib/businesses";
import { getFilterOptions, filterBusinesses } from "@/lib/filters";
import FilterBar from "@/components/FilterBar";
import BusinessCard from "@/components/BusinessCard";

export default async function Home({ searchParams }) {
 
  const { category = "", area = "", language = "", q = "" } = await searchParams;
  const filters = { category, area, language, q };

  const { businesses, error } = await fetchBusinesses();
  const options = getFilterOptions(businesses);
  const results = filterBusinesses(businesses, filters);

  return (
    <div className="px-4 py-10 sm:px-8">
      <section id="results" className="scroll-mt-4">
       
        <h1 className="sr-only">Find registered local businesses in Stockholm</h1>

        <FilterBar filters={filters} options={options} />

        

        
        {results.length > 0 ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
  );
}