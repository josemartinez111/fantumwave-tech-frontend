// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// PAGES: PRICING > COMPOSABLES > USE_WEB_IOS_PRICING_COMPOSABLE.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

export const UseWebIOSPricingComposable = () => {
	const WEB_IOS_FEATURES: Array<string> = [
		'Responsive web app built with React or Vue.js.',
		'Native iOS app developed with SwiftUI.',
		'Centralized backend with real-time data synchronization.',
		'Integrated analytics tools for user behavior tracking.',
		'Push notifications for enhanced user engagement.',
	];

	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- Style classes ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const webIosSectionStyleClasses = twMerge(
		clsx('h-full px-4 py-12 tablet:py-16'),
	);

	const webIosContainerStyleClasses = twMerge(
		clsx(
			'mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-8',
			'laptop:flex-row',
		),
	);

	const webIosLeftColStyleClasses = twMerge(clsx('w-full flex-1 p-4'));
	const webIosImageWrapStyleClasses = twMerge(
		clsx('aspect-auto overflow-hidden rounded-lg'),
	);
	const webIosImageLightStyleClasses = twMerge(
		clsx('h-full w-full object-cover dark:hidden'),
	);
	const webIosImageDarkStyleClasses = twMerge(
		clsx('hidden h-full w-full object-cover dark:block'),
	);

	const webIosRightContainerStyleClasses = twMerge(
		clsx(
			'relative isolate flex w-full flex-col items-center justify-between overflow-hidden',
			'rounded-lg border border-gray-300/20 dark:border-gray-700',
			'min-h-[450px] h-full p-6 text-center duration-200 transition-all hover:shadow-2xl',
		),
	);

	const webIosRightBgLightStyleClasses = twMerge(
		clsx(
			'pointer-events-none absolute inset-0 -z-10 block h-full w-full',
			'object-cover object-center dark:hidden',
		),
	);
	const webIosRightBgDarkStyleClasses = twMerge(
		clsx(
			'pointer-events-none absolute inset-0 -z-10 hidden h-full w-full',
			'object-cover object-center dark:block',
		),
	);

	const webIosContentStyleClasses = twMerge(
		clsx(
			'relative z-10 mx-auto w-full max-w-md rounded-2xl px-6 py-8',
			'bg-white/70 backdrop-blur-xl dark:bg-gray-900/70',
		),
	);

	const webIosHeadingStyleClasses = twMerge(
		clsx(
			'text-center text-2xl font-bold text-black',
			'tablet:text-3xl laptop:text-left dark:text-snow-white',
		),
	);
	const webIosSubheadStyleClasses = twMerge(
		clsx(
			'mt-4 text-center font-semibold text-gray-900',
			'laptop:text-left dark:text-gray-300',
		),
	);

	const webIosPricingBlockStyleClasses = twMerge(
		clsx('mt-6 space-y-4 text-center laptop:text-left'),
	);
	const webIosPriceStyleClasses = twMerge(
		clsx(
			'text-xl font-bold text-black drop-shadow-md',
			'tablet:text-2xl dark:text-snow-white',
		),
	);
	const webIosPriceSuffixStyleClasses = twMerge(
		clsx('ml-1 text-sm font-semibold text-gray-900 dark:text-gray-300'),
	);
	const webIosPriceNoteStyleClasses = twMerge(
		clsx('mt-4 text-sm font-semibold text-gray-900 dark:text-gray-300'),
	);

	const webIosFeaturesBlockStyleClasses = twMerge(clsx('mt-8 space-y-4'));
	const webIosFeaturesTitleStyleClasses = twMerge(
		clsx('text-xl font-bold text-black dark:text-snow-white'),
	);
	const webIosUlStyleClasses = twMerge(clsx('space-y-2'));
	const webIosLiStyleClasses = twMerge(clsx('flex items-start'));
	const webIosCheckIconStyleClasses = twMerge(clsx('h-4 w-4 shrink-0 text-blue-500'));
	const webIosFeatureLabelStyleClasses = twMerge(
		clsx('ml-2 text-sm font-semibold text-gray-900 dark:text-gray-300'),
	);
	const webIosCtaWrapStyleClasses = twMerge(clsx('mt-8'));

	return {
		WEB_IOS_FEATURES,
		webIosSectionStyleClasses,
		webIosContainerStyleClasses,
		webIosLeftColStyleClasses,
		webIosImageWrapStyleClasses,
		webIosImageLightStyleClasses,
		webIosImageDarkStyleClasses,
		webIosRightContainerStyleClasses,
		webIosRightBgLightStyleClasses,
		webIosRightBgDarkStyleClasses,
		webIosContentStyleClasses,
		webIosHeadingStyleClasses,
		webIosSubheadStyleClasses,
		webIosPricingBlockStyleClasses,
		webIosPriceStyleClasses,
		webIosPriceSuffixStyleClasses,
		webIosPriceNoteStyleClasses,
		webIosFeaturesBlockStyleClasses,
		webIosFeaturesTitleStyleClasses,
		webIosUlStyleClasses,
		webIosLiStyleClasses,
		webIosCheckIconStyleClasses,
		webIosFeatureLabelStyleClasses,
		webIosCtaWrapStyleClasses,
	};
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
