<script lang="ts">
	import type { HTMLAttributes, MouseEventHandler } from 'svelte/elements';
	import { cn } from '#lib/utils.js';
	import { changeColorOpacity, isHexColor } from '@riadh-adrani/utils';
	import { convertNamedToHexColor, NAMED_COLORS, type NamedColor } from '#lib/data/colors.ts';

	const {
		color = NAMED_COLORS.gray,
		href,
		bgImg,
		tilt = 5,
		class: className,
		children,
		...reset
	}: HTMLAttributes<HTMLDivElement> & {
		color?: string;
		href?: string;
		bgImg?: string;
		tilt?: number;
	} = $props();

	let el: HTMLElement;

	let computedColor = $derived(
		isHexColor(color) ? color : convertNamedToHexColor(color as NamedColor)
	);
	let borderColor = $derived(changeColorOpacity(computedColor, 0.3));
	let dropColor = $derived(changeColorOpacity(computedColor, 0.15));
	let bgColor = $derived(changeColorOpacity(computedColor, 0.01));

	const onHover: MouseEventHandler<HTMLElement> = (ev) => {
		if (!tilt) return;

		const target = ev.currentTarget;

		const rect = target.getBoundingClientRect();

		const x = ev.clientX - rect.left;
		const y = ev.clientY - rect.top;

		el.style.setProperty('--drop-x', `${x}px`);
		el.style.setProperty('--drop-y', `${y}px`);

		const width = el.offsetWidth;
		const height = el.offsetHeight;

		const cX = rect.x + width / 2;
		const cY = rect.y + height / 2;

		const mX = ev.clientX - cX;
		const mY = ev.clientY - cY;

		const rY = ((tilt * mX) / (width / 2)).toFixed(2);
		const rX = ((-1 * (tilt * mY)) / (height / 2)).toFixed(2);

		el.style.setProperty('--rot-x', `${rX}deg`);
		el.style.setProperty('--rot-y', `${rY}deg`);
	};

	$effect(() => {
		if (!el) return;

		el.style.setProperty('--border-color', borderColor);
		el.style.setProperty('--drop-color', dropColor);
		el.style.setProperty('--bg-color', bgColor);

		if (bgImg) {
			el.style.setProperty('--bg-img', `url("${bgImg}")`);
		}

		if (tilt) {
			el.style.setProperty('--drop-x', '0');
			el.style.setProperty('--drop-y', '0');
			el.style.setProperty('--rot-x', '0');
			el.style.setProperty('--rot-y', '0');
		}
	});

	$effect(() => {
		// as defined by shadcn
		el.style.setProperty('--card-color', 'oklch(var(--fancy-skill-card) / 1)');
		el.style.setProperty('--card-color-60', 'oklch(var(--fancy-skill-card) / 0.6)');
		el.style.setProperty('--card-color-30', 'oklch(var(--fancy-skill-card) / 0.3)');
	});
</script>

<svelte:element
	this={href ? 'a' : 'div'}
	bind:this={el}
	{href}
	class={cn(
		'card rounded-lg border border-muted-foreground bg-card text-card-foreground shadow-sm',
		className
	)}
	{...reset}
	onmousemove={onHover}
>
	<div class="card-color flex flex-1 flex-col">
		{@render children?.()}
	</div>
</svelte:element>

<style>
	.card {
		background:
			linear-gradient(
				90deg,
				var(--card-color) 0%,
				var(--card-color) 60%,
				var(--card-color-30) 100%
			),
			no-repeat right 40% / 40% var(--bg-img);
	}

	/* Mouse and trackpad: the glow follows the pointer and the card tilts towards it. Gated on
	   `hover: hover` so a tap on a touch screen doesn't leave a card stuck mid-tilt. */
	@media (hover: hover) {
		.card:hover {
			transform: perspective(1000px) rotateX(var(--rot-x)) rotateY(var(--rot-y)) scale(1.01);
			border-color: var(--border-color);
		}

		.card-color:hover {
			background-color: var(--bg-color);
			background-image: radial-gradient(
				circle at var(--drop-x) var(--drop-y),
				var(--drop-color),
				transparent
			);
		}
	}

	/* Touch screens can't hover, so the glow stays on, fixed at the top centre (there is no
	   pointer to follow), and the card doesn't tilt. Keyed to the device, not the screen width,
	   so a tablet in landscape gets it too. */
	@media (hover: none) {
		.card {
			border-color: var(--border-color);
		}

		.card-color {
			background-color: var(--bg-color);
			background-image: radial-gradient(circle at 50% 0%, var(--drop-color), transparent);
		}
	}
</style>
