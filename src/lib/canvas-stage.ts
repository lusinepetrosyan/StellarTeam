// Runs an animated canvas (used by jump.ts): only while it is on the screen, and it tells the scene about the size, the theme and the mouse.

export type Scene = {
	/** The canvas has a new size. */
	resize(): void;
	/** The theme on the page: called once at the start, then after every change. */
	theme(dark: boolean): void;
	/** Draw one picture. dt: seconds since the last one; now: milliseconds. */
	frame(dt: number, now: number): void;
	/** The mouse moved. -1 to 1 is inside the canvas, 0 is its middle. */
	mouse(x: number, y: number): void;
};

/** still: draw only when something changes (visitors who prefer reduced motion) */
export function createStage(canvas: HTMLCanvasElement, still: boolean, scene: Scene) {
	const stop = new AbortController();
	let visible = false;
	let request = 0;
	let last = 0;

	function redraw() {
		if (visible && !request) request = requestAnimationFrame(frame);
	}
	function frame(now: number) {
		request = 0;
		const dt = Math.min(0.05, (now - last) / 1000);
		last = now;
		scene.frame(dt, now);
		if (!still) redraw();
	}
	function resize() {
		if (!canvas.clientWidth || !canvas.clientHeight) return;
		scene.resize();
		redraw();
	}
	function theme() {
		scene.theme(getComputedStyle(canvas).colorScheme === 'dark');
		redraw();
	}
	function mouse(e: PointerEvent) {
		if (still || !visible || e.pointerType !== 'mouse') return;
		const box = canvas.getBoundingClientRect();
		scene.mouse(((e.clientX - box.left) / box.width) * 2 - 1, ((e.clientY - box.top) / box.height) * 2 - 1);
	}

	const size = new ResizeObserver(resize);
	const view = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		last = performance.now();
		redraw();
	});
	// The theme changes with the button in the nav (data-theme on <html>) or with the computer's own setting.
	const button = new MutationObserver(theme);

	theme();
	resize();
	size.observe(canvas);
	view.observe(canvas);
	button.observe(document.documentElement, { attributeFilter: ['data-theme'] });
	matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme, { signal: stop.signal });
	addEventListener('pointermove', mouse, { passive: true, signal: stop.signal });

	return {
		redraw,
		destroy() {
			visible = false;
			cancelAnimationFrame(request);
			size.disconnect();
			view.disconnect();
			button.disconnect();
			stop.abort();
		}
	};
}
