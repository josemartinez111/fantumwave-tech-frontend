// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// PAGES: CONTACT-US > COMPOSABLES > USE_CONTACT_TOP_COMPOSABLE.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

export const UseContactTopComposable = () => {
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- Style classes ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const topBlobWrapStyleClasses = twMerge(
		clsx(
			'absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden',
			'blur-3xl tablet:top-[-20rem]',
		),
	);

	const topBlobStyleClasses = twMerge(
		clsx(
			'clip-blob relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem]',
			'max-w-none -translate-x-1/2 rotate-[30deg] opacity-30',
			'bg-linear-to-tr from-[#ff80b5] to-[#9089fc]',
			'tablet:left-[calc(50%-40rem)] tablet:w-[72.1875rem]',
		),
	);

	const topContainerStyleClasses = twMerge(
		clsx('mx-auto max-w-2xl pt-16 text-center'),
	);

	const topTitleStyleClasses = twMerge(
		clsx(
			'pt-16! text-4xl font-semibold tracking-tight text-gray-900',
			'tablet:text-5xl desktop:text-7xl',
			'dark:via-pink-friday dark:bg-linear-to-r dark:from-gray-600',
			'dark:to-pink-400 dark:bg-clip-text dark:text-transparent',
		),
	);

	const topLeadStyleClasses = twMerge(
		clsx('mt-2 text-lg/8 text-gray-600 dark:text-gray-300'),
	);

	return {
		topBlobWrapStyleClasses,
		topBlobStyleClasses,
		topContainerStyleClasses,
		topTitleStyleClasses,
		topLeadStyleClasses,
	};
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
