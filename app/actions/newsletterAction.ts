"use server"

import {createClient} from "@/lib/supabase/server";

export interface PostNewsletterAction {
    message?: string
    sending?: boolean
    error?: string
}

export async function postNewsletterAction(init:PostNewsletterAction ): Promise<PostNewsletterAction> {
    const supabase = await createClient()

    const {data, error} = await supabase
        .from("customer")
        .insert({
            name:
        })
    return {}
}