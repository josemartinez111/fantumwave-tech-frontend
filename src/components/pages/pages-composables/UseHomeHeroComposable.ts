// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// PAGES: HOME > COMPOSABLES > USE_HOME_HERO_COMPOSABLE.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

export const UseHomeHeroComposable = () => {
	const heroSectionStyleClasses = twMerge(clsx('bg-white dark:bg-black'));

	const heroGridStyleClasses = twMerge(
		clsx(
			'mx-auto grid max-w-7xl px-4 pb-8 pt-16 tablet:pt-20',
			'laptop:grid-cols-12 laptop:gap-8 laptop:py-16 laptop:pt-28',
		),
	);

	const heroCopyContainerStyleClasses = twMerge(
		clsx('mr-auto place-self-center laptop:col-span-7'),
	);

	const heroTitleStyleClasses = twMerge(
		clsx(
			'mb-4 max-w-2xl text-3xl font-extrabold leading-none tracking-tight',
			'tablet:text-4xl laptop:text-5xl desktop:text-6xl dark:text-white',
		),
	);

	const heroLeadStyleClasses = twMerge(
		clsx(
			'mb-6 max-w-2xl font-light text-gray-500',
			'tablet:text-lg laptop:mb-8 laptop:text-xl dark:text-gray-400',
		),
	);

	const heroButtonRowStyleClasses = twMerge(
		clsx('space-y-4 tablet:flex tablet:space-x-4 tablet:space-y-0'),
	);

	const githubButtonStyleClasses = twMerge(
		clsx(
			'inline-flex w-full items-center justify-center rounded-lg',
			'border border-gray-200 px-5 py-3 text-center text-sm',
			'font-medium text-gray-900 hover:bg-gray-100 focus:ring-1',
			'bg-gray-700 text-snow-white dark:border-gray-700 dark:text-white',
			'transition-all hover:bg-pink-friday focus:ring-gray-800',
			'active:opacity-10 tablet:w-auto hover:scale-105',
			'dark:text-white dark:hover:bg-blue-500 dark:focus:ring-gray-800',
		),
	);

	const coffeeButtonStyleClasses = twMerge(
		clsx(
			'mb-2 mr-2 inline-flex w-full items-center justify-center',
			'rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm',
			'font-medium text-gray-900 hover:bg-gray-100 hover:text-blue-700',
			'focus:z-10 focus:outline-hidden focus:ring-1 focus:ring-gray-200 tablet:w-auto',
			'bg-reggie-orange font-semibold text-snow-white active:opacity-10',
			'dark:border-gray-600 dark:bg-pink-friday',
			'transition hover:scale-105 hover:animate-spin',
			'dark:hover:bg-reggie-orange dark:hover:text-white dark:focus:ring-gray-700',
		),
	);

	const heroButtonIconStyleClasses = twMerge(clsx('mr-2 h-5 w-5'));

	const heroImageContainerStyleClasses = twMerge(
		clsx(
			'order-first laptop:order-none laptop:col-span-5',
			'laptop:mt-0 laptop:flex',
		),
	);

	const heroImageStyleClasses = twMerge(
		clsx(
			'h-64 pb-8 pl-[0.65rem]',
			'tablet:h-[21rem] laptop:h-[28rem] laptop:w-auto',
		),
	);

	return {
		heroSectionStyleClasses,
		heroGridStyleClasses,
		heroCopyContainerStyleClasses,
		heroTitleStyleClasses,
		heroLeadStyleClasses,
		heroButtonRowStyleClasses,
		githubButtonStyleClasses,
		coffeeButtonStyleClasses,
		heroButtonIconStyleClasses,
		heroImageContainerStyleClasses,
		heroImageStyleClasses,
	};
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
