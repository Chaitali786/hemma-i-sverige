import { supabase } from "@/lib/supabase";


export async function fetchBusinesses() {
  const { data, error } = await supabase
    .from("businesses")
    .select("*")
    .eq("published", true)
    .order("name");

  return { businesses: data ?? [], error };
}


export async function fetchBusinessBySlug(slug) {
  const { data, error } = await supabase
    .from("businesses")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle(); 

  return { business: data, error };
}
