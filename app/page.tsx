import { Carrier } from "@/components/carrier/Carrier";
import { Dispatch } from "@/components/dispatch/Dispatch";
import { Hero } from "@/components/hero/Hero";
import { Intro } from "@/components/intro/Intro";
import { Journey } from "@/components/journey/Journey";
import { Partnership } from "@/components/partnership/Partnership";

export default function Home() {
  return (
    <main>
      <Intro>
        <Hero />
      </Intro>
      <Partnership />
      <Dispatch />
      <Journey />
      <Carrier />
    </main>
  );
}
