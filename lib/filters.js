import { CATEGORIES } from "@/lib/categories";

export function getFilterOptions(businesses) {
  return {
    categories: CATEGORIES.map((c) => c.name),
    areas: [...new Set(businesses.map((b) => b.area))].sort(),
    languages: [...new Set(businesses.flatMap((b) => b.languages))].sort(),
  };
}


export function filterBusinesses(businesses, { category, area, language, q }) {
  const search = q.toLowerCase();

  return businesses.filter(
    (b) =>
      (!category || b.category === category) &&
      (!area || b.area === area) &&
      (!language || b.languages.includes(language)) &&
      (!search ||
        b.name.toLowerCase().includes(search) ||
        b.description.toLowerCase().includes(search))
  );
}