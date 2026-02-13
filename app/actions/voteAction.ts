'use server'

import {createClient} from "@/lib/supabase/server";
import {postNewsletterAction} from "@/app/actions/newsletterAction";

export interface PostVoteAction {
        message?: string
        sending?: boolean
        error?: string
}
export async function postVoteAction(init: PostVoteAction, form: FormData): Promise<PostVoteAction> {
        const supabase = await createClient()

        const {data, error} = await supabase
            .from("vote")
            .insert({
                    id_image:  Number(form.get('image'))
            })

        if(error) {
                return {
                        error: error?.message
              }
        }

        return {
            message: "c'est envoyé",
            sending: true
        }
}