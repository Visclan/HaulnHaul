import { Carrier } from "@/components/carrier/Carrier";
import { Dispatch } from "@/components/dispatch/Dispatch";
import { Footer } from "@/components/footer/Footer";
import { Hero } from "@/components/hero/Hero";
import { Intro } from "@/components/intro/Intro";
import { Journey } from "@/components/journey/Journey";
import { Partnership } from "@/components/partnership/Partnership";

/** Rebuilt once a day, so the year in the footer stays right. */
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <main>
        <Intro>
          <Hero />
        </Intro>
        <Partnership />
        <Dispatch />
        <Journey />
        <Carrier />
      </main>
      <Footer />
    </>
  );
}
