"use server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { customerSchema } from "@/lib/zod/customer.zod";

export interface PostNewsletterAction {
  message?: string;
  sending?: boolean;
  errorServeur?: string;
  errorZod?: {
    email: string[] | undefined;
  };
}

export async function postNewsletterAction(
  init: PostNewsletterAction,
  formData: FormData,
): Promise<PostNewsletterAction> {
  console.log(formData.get("rgpd"));
  const validatedFields = customerSchema.safeParse({
    email: formData.get("email"),
    rgpd: formData.get("rgpd") === "on" ? true : false,
  });

  // Error on fields
  if (!validatedFields.success) {
    const errorMessage = z.flattenError(validatedFields.error);

    return {
      errorZod: {
        email: errorMessage.fieldErrors.email,
      },
    };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.from("customer").insert({
    email: validatedFields.data.email,
  });

  // Error data
  if (error) {
    return {
      errorServeur: error.message,
    };
  }
  return {
    message: "c'est bon",
    sending: true,
  };
}
