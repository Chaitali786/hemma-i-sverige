"use server";

import { z } from "zod";
import { supabase } from "@/lib/supabase";
import { RegisterBusinessSchema } from "@/lib/schemas";

export async function registerBusiness(previousState, formData) {
  
  const values = {
    name: formData.get("name") ?? "",
    category: formData.get("category") ?? "",
    area: formData.get("area") ?? "",
    orgNumber: formData.get("orgNumber") ?? "",
    languages: formData.get("languages") ?? "",
    contact: formData.get("contact") ?? "",
    ownerConsent: formData.get("ownerConsent") === "on", 
  };

  
  const result = RegisterBusinessSchema.safeParse(values);

  if (!result.success) {
    return {
      success: false,
      errors: z.flattenError(result.error).fieldErrors, 
      values, 
    };
  }

  
  const data = result.data;
  const { error } = await supabase.from("suggestions").insert({
    name: data.name,
    category: data.category,
    area: data.area,
    org_number: data.orgNumber,
    languages: data.languages,
    contact: data.contact,
    owner_consent: data.ownerConsent,
  });

  if (error) {
    return {
      success: false,
      errors: { form: ["Something went wrong. Please try again later."] },
      values,
    };
  }

  return { success: true, errors: {}, values: {} };
}