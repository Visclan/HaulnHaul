import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/** The one place where GSAP plugins and the design.md eases are registered. */
gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);
ScrollTrigger.config({ ignoreMobileResize: true });

CustomEase.create("arrive", "0.16,1,0.3,1");
CustomEase.create("travel", "0.76,0,0.24,1");
CustomEase.create("depart", "0.7,0,0.84,0");
/** Preloader only: still moving at the end, so there is momentum to collide with. */
CustomEase.create("impact", "0.55,0,0.75,0.65");

export { gsap, ScrollTrigger, useGSAP };
