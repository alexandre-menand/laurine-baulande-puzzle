"use client"

import FormCardPhoto from "@/components/FormCardPhoto";
import {Database} from "@/database.types";
import {useActionState, useEffect, useState} from "react";
import {Button} from "@/components/ui/button";
import {postVoteAction} from "@/app/actions/voteAction";

type Image = Database["public"]["Tables"]["image"]["Row"]

interface FormPhotoProps {
    images : Image[] | null
}

const initialState = {
    image: 0,
}

export default  function FormPhoto({images} : FormPhotoProps) {
    const [selectedImage, setSelectedImage] = useState<number>(-1)

    const [state, formAction, pending] = useActionState(postVoteAction, {})

    useEffect(() => {
       if(state.sending) setSelectedImage(-1)
    }, [state.sending]);

    if(state.sending) {
        return(
            <form action={formAction}>
                <h1 className="text-3xl">{state.message}</h1>

                <Button type="submit" disabled={selectedImage === -1}>Voter</Button>
            </form>
        )
    }
    return(
            <form action={formAction}>
                {state.message}
                {state.error}
                {pending ? 'true' : "false"}
                <fieldset className="grid grid-cols-4 gap-8" >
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
                <Button type="submit" disabled={selectedImage === -1}>Voter</Button>
            </form>
    )
}



