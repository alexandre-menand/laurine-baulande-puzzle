"use server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { customerSchema } from "@/lib/zod/customer.zod";

export interface PostNewsletterAction {
  message?: string;
  sending?: boolean;
  errorServeur?: string;
  errorZod?: {
    firstname: string[] | undefined;
    lastname: string[] | undefined;
    email: string[] | undefined;
  };
}

export async function postNewsletterAction(
  init: PostNewsletterAction,
  formData: FormData,
): Promise<PostNewsletterAction> {
  const validatedFields = customerSchema.safeParse({
    firstname: formData.get("firstname"),
    lastname: formData.get("lastname"),
    email: formData.get("email"),
  });

  // Error on fields
  if (!validatedFields.success) {
    const errorMessage = z.flattenError(validatedFields.error);

    return {
      errorZod: {
        firstname: errorMessage.fieldErrors.firstname,
        lastname: errorMessage.fieldErrors.lastname,
        email: errorMessage.fieldErrors.email,
      },
    };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.from("customer").insert({
    email: validatedFields.data.email,
    firstname: validatedFields.data.firstname,
    lastname: validatedFields.data.lastname,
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
