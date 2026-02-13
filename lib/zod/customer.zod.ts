import { z } from "zod";

export const customerSchema = z.object({
  firstname: z.string().nonempty("Champs nom vide"),
  lastname: z.string().nonempty("Champs prénom vide"),
  email: z.email("L'email n'est pas au bon format"),
});
