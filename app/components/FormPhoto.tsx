/** biome-ignore-all lint/correctness/useExhaustiveDependencies: <explanation> */
"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { postNewsletterAction } from "@/app/actions/newsletterAction";
import { postVoteAction } from "@/app/actions/voteAction";
import FormCardPhoto from "@/components/FormCardPhoto";
import { Button } from "@/components/ui/button";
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
    lastname: "",
    firstname: "",
    email: "",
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
        <h1 className="text-3xl">Merci pour le vote !</h1>
        <p>
          Si vous souhaitez être mis au courant de la sortie du Puzzle et avoir
          une{" "}
          <strong className="bg-amber-100 text-amber-950 rounded-2xl p-2">
            reduction de -10%
          </strong>{" "}
          le jour de sortie, vous pouvez remplir ce formulaire.
        </p>
        <div className="grid gap-2">
          <Label htmlFor="lastname">Nom</Label>
          <Input
            id="lastname"
            name="lastname"
            type="text"
            isError={errorMessage()?.lastname ? true : false}
            value={valueNewsletter.lastname}
            onChange={(e) =>
              setValueNewsletter({
                ...valueNewsletter,
                lastname: e.target.value,
              })
            }
          />
          <small className="text-red-500">{errorMessage()?.lastname}</small>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="firstname">Prénom</Label>
          <Input
            id="firstname"
            name="firstname"
            type="text"
            isError={errorMessage()?.firstname ? true : false}
            value={valueNewsletter.firstname}
            onChange={(e) =>
              setValueNewsletter({
                ...valueNewsletter,
                firstname: e.target.value,
              })
            }
          />
          <small className="text-red-500">{errorMessage()?.firstname}</small>
        </div>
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

        <Button type="submit" disabled={!validatedFields.success}>
          Voter
        </Button>
      </form>
    );
  } else if (isVoted.voted && isVoted.newsletter) {
    return <div>Merci de votre participation</div>;
  }

  return (
    <form action={formAction}>
      {state.message}
      {state.error}
      {pending ? "true" : "false"}
      <fieldset className="grid grid-cols-4 gap-8">
        {images?.map((el) => (
          <FormCardPhoto
            key={el.id}
            photo={el.image_url ?? ""}
            value={el.id}
            onChange={() => setSelectedImage(el.id)}
            isSelected={selectedImage === el.id}
            name="image"
          />
        ))}
      </fieldset>
      <Button type="submit" disabled={selectedImage === -1}>
        Voter
      </Button>
    </form>
  );
}
