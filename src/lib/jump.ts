import { createStage } from './canvas-stage';

// "Hyperjump": a flight through a tunnel of eight-sided gates, drawn on a 2D canvas. Used by components/HyperJump.svelte.
// While the button is held (or after a quick click) the charge grows to 100 and the flight speeds up. At 100 the ship arrives at the next stop.

export type Jump = {
	/** Fly while the button is held. */
	hold(down: boolean): void;
	/** Fly to the next stop without holding. */
	launch(): void;
	/** Arrive at once, without the flight. */
	arrive(): void;
	destroy(): void;
};
type Events = { charge(percent: number): void; arrive(): void };
type Rgb = [number, number, number];

const GATES = 22; // how many gates can be seen ahead
const STREAKS = 240;
const CRUISE = 0.9; // gates per second when nobody holds the button

// Gates that pass per second, at most. Red stripes that flash more than 3 times a second can cause seizures (WCAG 2.3.1).
// One red and one plain gate make one flash, so keep this below 6. The streaks show the real speed.
const MAX_GATES_PER_SECOND = 5;

// "Casino stripes": every second gate is red, the others are white (light theme) or black (dark theme).
// The white and black gates are shaded for depth: `plain` at the outer edge, `plainDeep` at the opening.
const RED: Rgb = [212, 26, 35];
const HOT_RED: Rgb = [248, 14, 28]; // the red gates at full charge
const THEMES = {
	light: {
		plain: [255, 255, 255] as Rgb,
		plainDeep: [212, 206, 209] as Rgb,
		shade: 0.5, // how much of a gate the shade covers
		far: [255, 255, 255] as Rgb, // the end of the tunnel; everything fades to it
		edge: RED,
		blockOnRed: [255, 255, 255] as Rgb,
		blockOnPlain: [240, 238, 234] as Rgb,
		calm: '255 255 255', // behind the text
		streak: '#d41a23',
		rareStreak: '#15161c'
	},
	dark: {
		plain: [58, 61, 74] as Rgb,
		plainDeep: [7, 8, 12] as Rgb,
		shade: 1,
		far: [29, 31, 38] as Rgb,
		edge: [125, 26, 32] as Rgb,
		blockOnRed: [36, 38, 46] as Rgb,
		blockOnPlain: [36, 38, 46] as Rgb,
		calm: '7 8 12',
		streak: '#ffffff',
		rareStreak: '#ff6b70'
	}
};

const EIGHTH = Math.PI / 4;
const clamp = (v: number) => Math.max(-1, Math.min(1, v));
const blend = (a: Rgb, b: Rgb, t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t)) as Rgb;
const mix = (a: Rgb, b: Rgb, t: number) => `rgb(${blend(a, b, t).join()})`;

/** still: one calm picture without movement (visitors who prefer reduced motion) */
export function createJump(canvas: HTMLCanvasElement, still: boolean, on: Events): Jump {
	const ctx = canvas.getContext('2d')!;
	const streaks = Array.from({ length: STREAKS }, () => ({
		angle: Math.random() * Math.PI * 2,
		spread: 0.35 + Math.random() * 2.2,
		start: Math.random() * GATES,
		rare: Math.random() > 0.85
	}));

	let colours = THEMES.light;
	let width = 0;
	let height = 0;
	let radius = 0;

	let held = false;
	let launched = false; // flies to the next stop without holding
	let charge = 0;
	let speed = CRUISE;
	let passed = 0.4; // gates behind us
	let flown = 0; // the same for the streaks, without the speed limit
	let roll = 0;
	let flash = 0;
	let heat = 0; // 0 to 1: follows the charge softly; the red gates go from light red to very bright red
	const target = { x: 0, y: 0 }; // where the mouse is
	const look = { x: 0, y: 0 }; // follows it slowly

	function octagon(x: number, y: number, size: number, turn: number) {
		for (let i = 8; i >= 0; i--) ctx.lineTo(x + Math.cos(turn + i * EIGHTH) * size, y + Math.sin(turn + i * EIGHTH) * size);
	}

	// Eight small plates around the opening
	function blocks(x: number, y: number, size: number, turn: number) {
		const inner = size * 1.02, outer = size * 1.09, half = size * 0.1;
		ctx.beginPath();
		for (let i = 0; i < 8; i++) {
			const cos = Math.cos(turn + (i + 0.5) * EIGHTH), sin = Math.sin(turn + (i + 0.5) * EIGHTH);
			ctx.moveTo(x + cos * inner + sin * half, y + sin * inner - cos * half);
			ctx.lineTo(x + cos * outer + sin * half, y + sin * outer - cos * half);
			ctx.lineTo(x + cos * outer - sin * half, y + sin * outer + cos * half);
			ctx.lineTo(x + cos * inner - sin * half, y + sin * inner + cos * half);
			ctx.closePath();
		}
		ctx.fill();
	}

	function plainShade(x: number, y: number, size: number, distance: number, fade: number) {
		// The plate can be seen from its own opening to the opening of the gate before it (or to the edge of the screen).
		const outer = Math.min((radius * 1.15) / Math.max(0.16, distance - 1), Math.hypot(width, height) / 2);
		const inner = Math.min(size * 0.92, outer * 0.95);
		const shade = ctx.createRadialGradient(x, y, inner, x, y, outer);
		shade.addColorStop(0, mix(colours.plainDeep, colours.far, fade ** 1.1));
		shade.addColorStop(colours.shade, mix(colours.plain, colours.far, fade ** 1.1));
		return shade;
	}

	// Painted from far to near. Each gate is a flat plate with an opening.
	function drawGates(cx: number, cy: number, seconds: number) {
		const hotRed = blend(RED, HOT_RED, heat);
		for (let n = GATES; n >= 0; n--) {
			const distance = n + 1 - (passed % 1);
			if (distance < 0.16) continue;
			const id = Math.floor(passed) + n;
			const red = id % 2 === 0;
			const size = (radius * 1.15) / distance;
			const fade = Math.min(1, distance / 13);
			const line = Math.max(0.6, 5 / distance);
			const bend = distance * distance * 0.0016; // the tunnel curves slowly in the distance
			const x = cx + Math.sin(seconds * 0.3) * width * bend * 0.5;
			const y = cy + Math.cos(seconds * 0.23) * height * bend * 0.3;
			const turn = roll * 0.5 + id * 0.09 + Math.PI / 8;

			// The whole screen is inside the opening: nothing of this gate can be seen.
			if (size * 0.92 - line > Math.hypot(Math.max(x, width - x), Math.max(y, height - y))) continue;

			// A plate is seen only through the opening of the gate before it, so it does not need to be larger than that.
			const reach = (radius * 1.15) / Math.max(0.16, distance - 1) + distance * 0.0016 * Math.max(width, height) + 2;
			ctx.fillStyle = red ? mix(hotRed, colours.far, fade ** 1.3 * (1 - heat * 0.8)) : plainShade(x, y, size, distance, fade);
			ctx.beginPath();
			ctx.rect(x - reach, y - reach, reach * 2, reach * 2);
			octagon(x, y, size, turn);
			ctx.closePath();
			ctx.fill('evenodd');

			ctx.strokeStyle = mix(colours.edge, colours.far, fade);
			ctx.lineWidth = line;
			ctx.beginPath();
			octagon(x, y, size, turn);
			ctx.stroke();

			ctx.fillStyle = mix(red ? colours.blockOnRed : colours.blockOnPlain, colours.far, fade);
			blocks(x, y, size, turn);
		}
	}

	function drawStreaks(cx: number, cy: number) {
		ctx.lineCap = 'round';
		for (const { angle, spread, start, rare } of streaks) {
			let distance = (start - flown * 1.6) % GATES;
			if (distance < 0) distance += GATES;
			distance += 0.15;
			const near = (radius * 0.32 * spread) / distance;
			if (near > radius * 2) continue;
			const far = (radius * 0.32 * spread) / (distance + 0.05 + speed * 0.09);
			const cos = Math.cos(angle), sin = Math.sin(angle);
			ctx.strokeStyle = rare ? colours.rareStreak : colours.streak;
			ctx.globalAlpha = Math.min(1, 2.6 / distance);
			ctx.lineWidth = Math.min(4, 3 / distance + 0.4);
			ctx.beginPath();
			ctx.moveTo(cx + cos * near, cy + sin * near);
			ctx.lineTo(cx + cos * far, cy + sin * far);
			ctx.stroke();
		}
		ctx.globalAlpha = 1;
	}

	// A calm zone behind the text, so it is easy to read. It gets thinner with the heat, so the bright red shows there too.
	function drawCalmZone() {
		const x = width / 2, y = height * 0.4;
		const zone = ctx.createRadialGradient(x, y, 0, x, y, Math.max(width * 0.42, height * 0.36));
		zone.addColorStop(0, `rgb(${colours.calm} / ${0.78 - heat * 0.26})`);
		zone.addColorStop(0.55, `rgb(${colours.calm} / ${0.56 - heat * 0.3})`);
		zone.addColorStop(1, `rgb(${colours.calm} / 0)`);
		ctx.fillStyle = zone;
		ctx.fillRect(0, 0, width, height);
	}

	function draw(now: number) {
		const shake = held || launched ? charge * 0.05 : 0;
		const cx = width / 2 - look.x * width * 0.05 + (Math.random() - 0.5) * shake;
		const cy = height * 0.38 - look.y * height * 0.05 + (Math.random() - 0.5) * shake;

		ctx.fillStyle = `rgb(${colours.far.join()})`;
		ctx.fillRect(0, 0, width, height);
		drawGates(cx, cy, still ? 2 : now / 1000);
		drawStreaks(cx, cy);
		drawCalmZone();
		if (flash > 0.02) {
			ctx.fillStyle = `rgb(255 255 255 / ${flash})`;
			ctx.fillRect(0, 0, width, height);
		}
	}

	function setCharge(percent: number) {
		if (percent === charge) return;
		charge = percent;
		on.charge(charge);
	}

	function arrive() {
		held = launched = false;
		setCharge(0);
		on.arrive();
		if (still) {
			// another view of the tunnel
			passed += 2.7;
			flown += 2.7;
			stage.redraw();
		} else {
			flash = 0.9;
		}
	}

	function move(dt: number) {
		const flying = held || launched; // read before arrive(), which ends the flight
		setCharge(flying ? Math.min(100, charge + dt * 62) : Math.max(0, charge - dt * 90));
		if (charge === 100) arrive();
		const wanted = flying ? 1 + charge * 0.11 : CRUISE;
		speed += (wanted - speed) * (1 - Math.exp(-dt * 4));
		passed += Math.min(speed, MAX_GATES_PER_SECOND) * dt;
		flown += speed * dt;
		roll += dt * (0.05 + speed * 0.018);
		flash *= Math.exp(-dt * 2.6);
		heat += (charge / 100 - heat) * (1 - Math.exp(-dt * (flying ? 9 : 2.5))); // warms up fast, cools down slowly
		look.x += (target.x - look.x) * 0.07;
		look.y += (target.y - look.y) * 0.07;
	}

	const stage = createStage(canvas, still, {
		resize() {
			width = canvas.clientWidth;
			height = canvas.clientHeight;
			radius = Math.max(width, height) / 2;
			const density = Math.min(devicePixelRatio || 1, 1.5);
			canvas.width = Math.round(width * density);
			canvas.height = Math.round(height * density);
			ctx.setTransform(density, 0, 0, density, 0, 0);
			draw(performance.now()); // a new size empties the canvas, so fill it at once
		},
		theme(dark) {
			colours = dark ? THEMES.dark : THEMES.light;
		},
		mouse(x, y) {
			target.x = clamp(x);
			target.y = clamp(y);
		},
		frame(dt, now) {
			if (!still) move(dt);
			draw(now);
		}
	});

	return {
		hold(down) {
			held = down && !still;
		},
		launch() {
			launched = !still;
		},
		arrive,
		destroy: stage.destroy
	};
}
