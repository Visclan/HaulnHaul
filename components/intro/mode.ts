export const INTRO_SEEN_KEY = "haulnhaul-intro-seen";

/**
 * Runs in <head> before first paint and marks <html data-intro>:
 *   play   first visit in this session, the full preloader
 *   rest   later visits and section links, opens on the black "n"
 *   still  reduced motion, a static panel
 * Without JavaScript, or if the page script never starts, the attribute is
 * absent and the hero shows directly.
 */
export const introModeScript = `(function(){var h=document.documentElement,seen=null;
try{seen=sessionStorage.getItem("${INTRO_SEEN_KEY}")}catch(e){}
h.dataset.intro=matchMedia("(prefers-reduced-motion: reduce)").matches?"still":seen||location.hash?"rest":"play";
setTimeout(function(){if(!("introReady" in h.dataset))delete h.dataset.intro},6000)})()`;
