import FormPhoto from "@/app/components/FormPhoto";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();

  const { data: images } = await supabase.from("image").select("*");

  return (
    <main>
      <div>
        <div className="flex justify-center py-10">
          <img
            src="./logo-illustration-orange.svg"
            alt="Laurine Baulande"
            className="w-30"
          />
        </div>

        <FormPhoto images={images} />
      </div>
    </main>
  );
}
