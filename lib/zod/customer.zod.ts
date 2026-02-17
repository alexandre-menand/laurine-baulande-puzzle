import { z } from "zod";

export const customerSchema = z.object({
  email: z.email("L'email n'est pas au bon format"),
  rgpd: z.boolean().refine((val) => val === true, {
    message: "Vous devez accepter les conditions pour continuer",
  }),
});
