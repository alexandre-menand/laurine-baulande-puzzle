import FormPhoto from "@/app/components/FormPhoto";
import {createClient} from "@/lib/supabase/server";

export default async function Home() {
    const supabase = await createClient()

    const {data: images} = await supabase
        .from("image")
        .select("*")

  return (
      <main>
        <div>
          <FormPhoto images={images} />
        </div>
      </main>
  )
}
