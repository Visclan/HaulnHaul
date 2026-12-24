import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { site } from "@/lib/site";
import styles from "./Hero.module.css";

function Lines() {
  return (
    <>
      <span className={styles.line} data-hero="line-1">
        You haul.
      </span>{" "}
      <span className={`${styles.line} ${styles.second}`} data-hero="line-2">
        We dispatch.
      </span>
    </>
  );
}

/**
 * The inside of the black "n". Its counter opens onto the sky from the preloader,
 * and the headline turns orange wherever it crosses that opening.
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
        <h1 id="hero-title" className={styles.headline}>
          <Lines />
        </h1>
        {/* The same headline again in orange on sky, visible only through the arch. */}
        <div className={`${styles.headline} ${styles.sky}`} data-hero="sky" aria-hidden="true">
          <Lines />
          {/* Invisible outline of the arch. The next section measures it to grow from it. */}
          <span className={styles.opening} data-hero="opening" />
        </div>
      </div>
      <p className={styles.lead} data-hero="follow">
        HaulnHaul is freight dispatch for carriers. You run the truck, we line up the loads.
      </p>
    </section>
  );
}
