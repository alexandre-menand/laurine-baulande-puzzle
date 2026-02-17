/** biome-ignore-all lint/correctness/useExhaustiveDependencies: <explanation> */
"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { postNewsletterAction } from "@/app/actions/newsletterAction";
import { postVoteAction } from "@/app/actions/voteAction";
import FormCardPhoto from "@/components/FormCardPhoto";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Database } from "@/database.types";
import { customerSchema } from "@/lib/zod/customer.zod";

type Image = Database["public"]["Tables"]["image"]["Row"];

interface FormPhotoProps {
  images: Image[] | null;
}

type typeCustomerShema = z.infer<typeof customerSchema>;

export default function FormPhoto({ images }: FormPhotoProps) {
  const [selectedImage, setSelectedImage] = useState<number>(-1);
  const [state, formAction, pending] = useActionState(postVoteAction, {});

  const [valueNewsletter, setValueNewsletter] = useState<typeCustomerShema>({
    email: "",
    rgpd: false,
  });

  const [stateNewsletter, formActionNewsletter, pendingNewsletter] =
    useActionState(postNewsletterAction, {});

  const [isVoted, setIsVoted] = useState<{
    voted: string | null;
    newsletter: string | null;
  }>({
    voted: null,
    newsletter: null,
  });

  useEffect(() => {
    setIsVoted({
      voted: localStorage.getItem("isVoted"),
      newsletter: localStorage.getItem("isNewsletter"),
    });
  }, []);

  useEffect(() => {
    if (state.sending) {
      setSelectedImage(-1);
      setIsVoted({ voted: "true", newsletter: null });
      window.localStorage.setItem("isVoted", "true");
    }
  }, [state.sending]);

  useEffect(() => {
    if (stateNewsletter.sending) {
      setIsVoted({ ...isVoted, newsletter: "true" });
      window.localStorage.setItem("isNewsletter", "true");
    }
  }, [stateNewsletter.sending]);

  if (isVoted.voted && !isVoted.newsletter) {
    const validatedFields = customerSchema.safeParse(valueNewsletter);

    const errorMessage = () => {
      if (!validatedFields.success && stateNewsletter.errorZod) {
        const errorMessage = z.flattenError(validatedFields.error);
        return errorMessage.fieldErrors;
      }
      return null;
    };

    return (
      <form className="grid gap-4 max-w-5xl" action={formActionNewsletter}>
        <h1 className="md:text-3xl text-2xl font-fraunces font-bold text-orange-900">
          Merci pour le vote !
        </h1>
        <p>
          Si vous souhaitez être mis au courant de la sortie du Puzzle et avoir
          une <strong className="text-lolo  ">reduction de -10%</strong> le jour
          de sortie, envoyer nous votre Email.
        </p>

        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            isError={errorMessage()?.email ? true : false}
            value={valueNewsletter.email}
            onChange={(e) =>
              setValueNewsletter({
                ...valueNewsletter,
                email: e.target.value,
              })
            }
          />

          <small className="text-red-500">{errorMessage()?.email}</small>
        </div>
        {stateNewsletter.errorServeur}

        <div className="flex gap-2">
          <Checkbox
            id="checkbox"
            checked={valueNewsletter.rgpd}
            onCheckedChange={() =>
              setValueNewsletter({
                ...valueNewsletter,
                rgpd: !valueNewsletter.rgpd,
              })
            }
            name="rgpd"
          />
          <Label htmlFor="checkbox">
            J'accepte que mes données soient utilisées pour me recontacter à la
            sortie du puzzle.
          </Label>
          <small className="text-red-500">{errorMessage()?.rgpd}</small>
        </div>
        <Button
          type="submit"
          className="w-full mt-8 bg-lolo font-bold text-lg hover:bg-lolo/80"
          disabled={!validatedFields.success}
        >
          Enregistrer mon email
        </Button>
      </form>
    );
  } else if (isVoted.voted && isVoted.newsletter) {
    return (
      <div className="flex flex-col items-center justify-center">
        <div>
          <img src="./mascotte-heureuse.png" alt="" className="h-80" />
        </div>

        <div className="flex justify-center w-full">
          <h1 className="font-fraunces mt-10 font-bold text-orange-900 md:text-3xl text-2xl w-full text-center ">
            Merci de votre <br /> participation
          </h1>
        </div>
      </div>
    );
  }

  return (
    <>
      <h1 className="md:text-3xl text-2xl text-center font-fraunces font-bold text-center py-10 text-orange-900">
        Votez pour le meilleur Puzzle !
      </h1>

      <form action={formAction}>
        <fieldset className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {images?.map((el) => (
            <FormCardPhoto
              key={el.id}
              photo={el.image_url ?? ""}
              value={el.id}
              onChange={() => setSelectedImage(el.id)}
              isSelected={selectedImage === el.id}
              name="image"
              title={el.title ?? ""}
            />
          ))}
        </fieldset>
        <div className="sticky bottom-0 bg-white my-12 p-2">
          <Button
            type="submit"
            disabled={selectedImage === -1}
            className="w-full  bg-lolo font-bold text-lg hover:bg-lolo/80"
          >
            Voter
          </Button>
        </div>
      </form>
    </>
  );
}
