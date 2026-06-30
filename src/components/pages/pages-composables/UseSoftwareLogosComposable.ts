// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// PAGES: HOME > COMPOSABLES > USE_SOFTWARE_LOGOS_COMPOSABLE.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

export const UseSoftwareLogosComposable = () => {
	const logosSectionStyleClasses = twMerge(clsx('bg-white dark:bg-black'));

	const logosContainerStyleClasses = twMerge(
		clsx('mx-auto max-w-7xl px-4 pb-8 laptop:pb-16'),
	);

	const logosGridStyleClasses = twMerge(
		clsx(
			'grid grid-cols-2 gap-6 place-items-center',
			'text-gray-500 tablet:grid-cols-3 laptop:grid-cols-6 dark:text-gray-400',
		),
	);

	const logoLinkStyleClasses = twMerge(
		clsx(
			'flex items-center hover:text-gray-900',
			'laptop:justify-center dark:hover:text-white',
		),
	);

	const logoSvgStyleClasses = twMerge(clsx('mr-3 h-9'));

	const logoLabelStyleClasses = twMerge(clsx('text-lg font-semibold'));

	return {
		logosSectionStyleClasses,
		logosContainerStyleClasses,
		logosGridStyleClasses,
		logoLinkStyleClasses,
		logoSvgStyleClasses,
		logoLabelStyleClasses,
	};
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
