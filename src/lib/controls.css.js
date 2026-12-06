/**
 * Shared control styles for the editor's ShadowDOM components.
 *
 * Verbatim from src/styles.css (Button, Text Field + Select, Slider, Tabs):
 * each custom element includes this string at the top of its own <style>,
 * followed by its component-specific rules, so the look does not change.
 * CSS variables (Radix tokens) are inherited from the page into every shadow root.
 */
export const controlsCss = `
* {
	box-sizing: border-box;
	scrollbar-width: thin;
	scrollbar-color: var(--gray-a6) transparent;
}
button,
input,
select,
textarea {
	font: inherit;
	letter-spacing: inherit;
	color: inherit;
}
/* The fields of a panel in a fieldset, which only disables them. */
fieldset.lock {
	display: contents;
	min-width: 0;
	margin: 0;
	padding: 0;
	border: 0;
}
/* Nothing can be changed while it plays: what would be, says so. */
:is(input, select, textarea, button):disabled {
	cursor: not-allowed;
}
button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
	gap: var(--space-2);
	height: var(--space-6);
	padding: 0 var(--space-2);
	border: 0;
	border-radius: var(--radius-2);
	background: var(--gray-a3);
	color: var(--gray-a11);
	font-weight: var(--font-weight-medium);
	white-space: nowrap;
	user-select: none;
	cursor: default;
}
button:hover {
	background: var(--gray-a4);
}
button:active {
	background: var(--gray-a5);
}
button:focus-visible {
	outline: 2px solid var(--focus-8);
	outline-offset: -1px;
}
button[aria-pressed='true'] {
	background: var(--accent-a3);
	color: var(--accent-a11);
	&:hover {
		background: var(--accent-a4);
	}
	&:active {
		background: var(--accent-a5);
	}
}
button.solid {
	background: var(--accent-9);
	color: var(--accent-contrast);
	&:hover {
		background: var(--accent-10);
	}
	&:active {
		filter: brightness(0.92) saturate(1.1);
	}
	&:focus-visible {
		outline-offset: 2px;
	}
}
button.ghost {
	background: none;
	&:hover {
		background: var(--gray-a3);
	}
	&:active {
		background: var(--gray-a4);
	}
}
button:disabled {
	background: var(--gray-a3);
	color: var(--gray-a8);
}
input:not([type='range'], [type='color']),
select,
textarea {
	height: var(--space-6);
	min-width: 0;
	padding: 0 calc(var(--space-2) - 1px);
	border: 0;
	border-radius: var(--radius-2);
	background: var(--color-surface);
	box-shadow: inset 0 0 0 1px var(--gray-a7);
	color: var(--gray-12);
	&::placeholder {
		color: var(--gray-a10);
	}
	&::selection {
		background: var(--accent-a5);
	}
	&:focus-visible {
		outline: 2px solid var(--focus-8);
		outline-offset: -1px;
	}
	&:disabled {
		background: var(--gray-a2);
		box-shadow: inset 0 0 0 1px var(--gray-a6);
		color: var(--gray-a11);
	}
}
input[type='number'] {
	appearance: textfield;
	font-variant-numeric: tabular-nums;
	&::-webkit-inner-spin-button {
		appearance: none;
	}
}
select {
	appearance: none;
	padding-right: var(--space-5);
	background-image:
		linear-gradient(45deg, transparent 50%, currentColor 50%),
		linear-gradient(135deg, currentColor 50%, transparent 50%);
	background-position:
		right 13px center,
		right 9px center;
	background-size: 4px 4px;
	background-repeat: no-repeat;
	&:hover {
		box-shadow: inset 0 0 0 1px var(--gray-a8);
	}
}
input[type='color'] {
	width: var(--space-6);
	height: var(--space-6);
	padding: 0;
	border: 0;
	border-radius: var(--radius-2);
	background: none;
	box-shadow: inset 0 0 0 1px var(--gray-a7);
	overflow: hidden;
	&::-webkit-color-swatch-wrapper {
		padding: 3px;
	}
	&::-webkit-color-swatch {
		border: 0;
		border-radius: var(--radius-1);
	}
	&::-moz-color-swatch {
		border: 0;
		border-radius: var(--radius-1);
	}
	&:focus-visible {
		outline: 2px solid var(--focus-8);
		outline-offset: -1px;
	}
}
label {
	color: var(--gray-a11);
}
input[type='range'] {
	--track: 6px;
	appearance: none;
	width: 120px;
	height: var(--space-4);
	margin: 0;
	background: none;
	&::-webkit-slider-runnable-track {
		height: var(--track);
		border-radius: var(--radius-full);
		background: var(--gray-a3);
		box-shadow: inset 0 0 0 1px var(--gray-a5);
	}
	&::-moz-range-track {
		height: var(--track);
		border-radius: var(--radius-full);
		background: var(--gray-a3);
		box-shadow: inset 0 0 0 1px var(--gray-a5);
	}
	&::-moz-range-progress {
		height: var(--track);
		border-radius: var(--radius-full);
		background: var(--accent-9);
	}
	&::-webkit-slider-thumb {
		appearance: none;
		width: 13px;
		height: 13px;
		margin-top: -3.5px;
		border-radius: var(--radius-full);
		background: #fff;
		box-shadow: 0 0 0 1px var(--black-a4);
	}
	&::-moz-range-thumb {
		width: 13px;
		height: 13px;
		border: 0;
		border-radius: var(--radius-full);
		background: #fff;
		box-shadow: 0 0 0 1px var(--black-a4);
	}
	&:focus-visible {
		outline: 0;
	}
	&:focus-visible::-webkit-slider-thumb {
		box-shadow:
			0 0 0 1px var(--black-a4),
			0 0 0 3px var(--accent-3),
			0 0 0 5px var(--focus-8);
	}
	&:focus-visible::-moz-range-thumb {
		box-shadow:
			0 0 0 1px var(--black-a4),
			0 0 0 3px var(--accent-3),
			0 0 0 5px var(--focus-8);
	}
}
.tabs {
	display: flex;
	align-items: center;
	height: var(--space-6);
	padding: 0 var(--space-2);
	box-shadow: inset 0 -1px 0 0 var(--gray-a5);
	font-size: var(--font-size-1);
	line-height: var(--line-height-1);
	white-space: nowrap;
	user-select: none;
}
.tab {
	position: relative;
	align-self: stretch;
	display: flex;
	align-items: center;
	gap: var(--space-2);
	padding: 0 var(--space-2);
	color: var(--gray-12);
	font-weight: var(--font-weight-medium);
	letter-spacing: var(--tab-active-letter-spacing);
	&::before {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 2px;
		background: var(--accent-9);
	}
	small {
		color: var(--gray-a10);
		font-size: inherit;
		font-weight: var(--font-weight-regular);
	}
}
`
