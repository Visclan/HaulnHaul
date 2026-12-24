import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { site } from "@/lib/site";
import { Trailer } from "./Trailer";
import styles from "./Hero.module.css";

/**
 * The inside of the black "n". Its counter opens onto the sky from the preloader,
 * and two trucks pull dry van trailers in across it, one line of the headline on each.
 * The data-hero hooks are animated by Intro.
 */
export function Hero() {
  return (
    <section className={styles.hero} data-surface="ink" aria-labelledby="hero-title">
      <div className={styles.bar} data-hero="follow">
        <Wordmark className={styles.wordmark} />
        <Button href={`#${site.carrierFormId}`}>Talk to dispatch</Button>
      </div>
      <div className={styles.scene}>
        <div className={styles.sky} data-hero="sky" aria-hidden="true">
          {/* Invisible outline of the arch. The next section measures it to grow from it. */}
          <span className={styles.opening} data-hero="opening" />
        </div>
        <h1 id="hero-title" className={styles.headline}>
          <Trailer tone="white" nose="right" className={styles.first} data-hero="line-1">
            You haul.
          </Trailer>{" "}
          <Trailer tone="orange" nose="left" className={styles.second} data-hero="line-2">
            We dispatch.
          </Trailer>
        </h1>
      </div>
      <p className={styles.lead} data-hero="follow">
        HaulnHaul is freight dispatch for carriers. You run the truck, we line up the loads.
      </p>
    </section>
  );
}
