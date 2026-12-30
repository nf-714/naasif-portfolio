/* Pinned sections that move through their steps as the page scrolls.
   Without room or motion they stay a plain list, so nothing is hidden. */
const still = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll<HTMLElement>("[data-steps]").forEach((track) => {
	const steps = [...track.querySelectorAll<HTMLElement>("[data-step]")];
	const tabs = [...track.querySelectorAll<HTMLElement>("[data-step-tab]")];
	const count = track.querySelector("[data-step-count]");
	const minHeight = Number(track.dataset.minHeight ?? 560);
	let active = 0;

	const range = () => track.offsetHeight - window.innerHeight;
	const update = () => {
		if (!track.classList.contains("is-pinned")) return;
		const progress = Math.min(0.9999, Math.max(0, -track.getBoundingClientRect().top / range()));
		const position = progress * steps.length;
		const next = Math.floor(position);
		steps[next].style.setProperty("--p", (position - next).toFixed(3));
		if (next === active) return;
		active = next;
		steps.forEach((step, i) => step.classList.toggle("is-active", i === next));
		tabs.forEach((tab, i) => tab.setAttribute("aria-current", String(i === next)));
		if (count) count.textContent = String(next + 1).padStart(2, "0");
	};
	const layout = () => {
		track.classList.toggle("is-pinned", !still.matches && window.innerHeight >= minHeight);
		update();
	};

	tabs.forEach((tab, i) =>
		tab.addEventListener("click", () => {
			const top = track.getBoundingClientRect().top + window.scrollY;
			if (track.classList.contains("is-pinned")) window.scrollTo({ top: top + (range() * (i + 0.5)) / steps.length });
			else steps[i].scrollIntoView();
		}),
	);
	window.addEventListener("scroll", update, { passive: true });
	window.addEventListener("resize", layout);
	still.addEventListener("change", layout);
	layout();
});
