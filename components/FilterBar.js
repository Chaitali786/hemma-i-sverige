import Link from "next/link";


export default function FilterBar({ filters, options }) {
  return (
    <form
      action="/#results"
      className="grid gap-4 rounded-xl border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="q" className="text-sm font-semibold">Search</label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={filters.q}
          placeholder="e.g. cake"
          className="rounded-lg border border-line px-3 py-2"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="category" className="text-sm font-semibold">Category</label>
        <select id="category" name="category" defaultValue={filters.category} className="rounded-lg border border-line px-3 py-2">
          <option value="">All categories</option>
          {options.categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="area" className="text-sm font-semibold">Area</label>
        <select id="area" name="area" defaultValue={filters.area} className="rounded-lg border border-line px-3 py-2">
          <option value="">All areas</option>
          {options.areas.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="language" className="text-sm font-semibold">Language spoken</label>
        <select id="language" name="language" defaultValue={filters.language} className="rounded-lg border border-line px-3 py-2">
          <option value="">Any language</option>
          {options.languages.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-2">
        <button type="submit" className="flex-1 rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark">
          Apply
        </button>
        <Link href="/#results" className="rounded-lg border border-line px-4 py-2 text-center">
          Clear
        </Link>
      </div>
    </form>
  );
}