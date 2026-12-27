// The tool change race on the home page. Runs once, when it comes into view. Not
// for readers whose system asks for less motion.
document$.subscribe(() => {
  const race = document.querySelector(".oc-race");
  if (!race || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  race.classList.add("ready");
  new IntersectionObserver((entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    race.classList.replace("ready", "go");
  }, { threshold: 0.6 }).observe(race);
});
