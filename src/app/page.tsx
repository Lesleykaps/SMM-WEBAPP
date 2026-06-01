import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Skills } from "@/components/sections/Skills";
import { Offers } from "@/components/sections/Offers";
import { ContactBanner } from "@/components/sections/ContactBanner";

export default function Home() {
  return (
    <main>
      <Hero />
      <SelectedWork />
      <Skills />
      <Offers />
      <ContactBanner />
    </main>
  );
}
