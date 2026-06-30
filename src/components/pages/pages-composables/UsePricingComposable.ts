// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// PAGES: PRICING > COMPOSABLES > USE_PRICING_COMPOSABLE.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

export type TierOptions = {
	title: string;
	buildCost: string;
	monthlyCost?: number;
	pageLimit: number;
	additionalPageCost: number;
	features: Array<string>;
	hostingIncludes: Array<string>;
	maintenance: {
		freeSessions: number;
		extraSessionCost: number;
		yearlyMaintenanceCost?: number;
	};
	notifications?: {
		email: boolean;
		text: boolean;
	};
	hasAdvancedAnalytics: boolean;
	isPopular: boolean;
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

export const UsePricingComposable = () => {
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- Data ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const TIER_INFO: Array<TierOptions> = [
		{
			title: 'Static Single Page App',
			buildCost: '2,500',
			pageLimit: 1,
			additionalPageCost: 350,
			features: [
				'Responsive design optimized for all devices',
				'Basic single-page app with minimal content',
			],
			hostingIncludes: [
				'Managed hosting setup',
				'Performance monitoring',
				'Regular software updates',
			],
			maintenance: {
				freeSessions: 1,
				extraSessionCost: 150,
			},
			hasAdvancedAnalytics: false,
			isPopular: false,
		},
		{
			title: 'Static Website',
			buildCost: '5,000',
			pageLimit: 3,
			additionalPageCost: 250,
			features: [
				'Responsive design optimized for all devices',
				'Hosting with performance monitoring',
				'Regular security updates',
				'Email notifications for form submissions',
				'Text notifications for form submissions',
			],
			hostingIncludes: [
				'Managed hosting setup',
				'Performance monitoring',
				'Regular software updates',
			],
			maintenance: {
				freeSessions: 2,
				extraSessionCost: 150,
			},
			notifications: {
				email: true,
				text: true,
			},
			hasAdvancedAnalytics: false,
			isPopular: false,
		},
		{
			title: 'Website with Authentication',
			buildCost: '7,500',
			monthlyCost: 275,
			pageLimit: 5,
			additionalPageCost: 275,
			features: [
				'Secure login and user registration',
				'Role-based access controls',
				'Enhanced authentication security',
				'Advanced user analytics',
				'Email notifications for form submissions',
				'Text notifications for form submissions',
			],
			hostingIncludes: [
				'Secure hosting for user data',
				'Database backups',
				'Proactive security monitoring',
			],
			maintenance: {
				freeSessions: 2,
				extraSessionCost: 150,
			},
			notifications: {
				email: true,
				text: true,
			},
			hasAdvancedAnalytics: true,
			isPopular: true,
		},
		{
			title: 'Website with Authentication & Database',
			buildCost: '10,000',
			monthlyCost: 500,
			pageLimit: 7,
			additionalPageCost: 500,
			features: [
				'Database integration for structured data',
				'Real-time data syncing',
				'Advanced reporting tools',
				'Comprehensive user analytics',
				'Email notifications for form submissions',
				'Text notifications for form submissions',
			],
			hostingIncludes: [
				'Scalable backend hosting',
				'Database management & backups',
				'Uptime monitoring',
			],
			maintenance: {
				freeSessions: 2,
				extraSessionCost: 150,
			},
			notifications: {
				email: true,
				text: true,
			},
			hasAdvancedAnalytics: true,
			isPopular: false,
		},
	];

	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- Style classes ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const pricingSectionStyleClasses = twMerge(
		clsx(
			'relative isolate overflow-hidden',
			'px-4 pt-20 tablet:pt-24 laptop:py-28 desktop:py-36',
		),
	);

	// --- Background layers toggle on dark mode (no inline style) ---
	const pricingBgLightStyleClasses = twMerge(
		clsx(
			'pointer-events-none absolute inset-0 -z-10 block h-full w-full',
			'object-contain object-center dark:hidden',
		),
	);

	const pricingBgDarkStyleClasses = twMerge(
		clsx(
			'pointer-events-none absolute inset-0 -z-10 hidden h-full w-full',
			'object-contain object-center dark:block',
		),
	);

	const pricingContainerStyleClasses = twMerge(
		clsx('container mx-auto desktop:px-4 desktop:py-8'),
	);

	const pricingHeadingWrapStyleClasses = twMerge(
		clsx(
			'mx-auto rounded-lg px-4 py-5 backdrop-blur-xl',
			'laptop:max-w-(--breakpoint-sm)',
		),
	);

	const pricingHeadingStyleClasses = twMerge(
		clsx(
			'text-center text-2xl font-bold text-black',
			'tablet:text-3xl laptop:text-5xl desktop:text-6xl dark:text-snow-white',
		),
	);

	const pricingGridStyleClasses = twMerge(
		clsx(
			'-mx-4 mt-12 grid grid-cols-1 gap-6',
			'tablet:grid-cols-2 laptop:grid-cols-3',
		),
	);

	const getPricingCardStyleClasses = (isPopular: boolean): string => {
		return twMerge(
			clsx(
				'flex flex-col items-center justify-between rounded-lg',
				'border border-white/20 bg-white/60 bg-clip-padding backdrop-blur-xl',
				'min-h-[380px] p-4',
				'tablet:min-h-[420px] tablet:p-6',
				'laptop:min-h-[480px] laptop:p-8',
				'transition-all hover:shadow-2xl',
				'dark:border-white/10 dark:bg-gray-900/60',
				isPopular && 'border-blue-500 shadow-lg',
			),
		);
	};

	const pricingPriceCenterStyleClasses = twMerge(clsx('text-center'));

	const pricingMonthlyTextStyleClasses = twMerge(
		clsx('text-lg font-bold text-csdark dark:text-snow-white'),
	);

	const pricingMaintenanceStackStyleClasses = twMerge(clsx('space-y-2'));

	const pricingMaintenanceNoteStyleClasses = twMerge(
		clsx(
			'text-base font-semibold shadow-black/30 drop-shadow-lg',
			'text-black dark:text-snow-white',
		),
	);

	const pricingFeaturesBlockStyleClasses = twMerge(clsx('mt-4 space-y-4'));
	const pricingCtaWrapStyleClasses = twMerge(clsx('mt-6 w-full'));

	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- CardHeader sub-component ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const cardHeaderSectionStyleClasses = twMerge(clsx('grow'));
	const cardHeaderPopularBadgeStyleClasses = twMerge(
		clsx(
			'absolute -top-4 right-4 rounded-full bg-blue-500',
			'px-3 py-1 text-sm text-white',
		),
	);
	const cardHeaderTitleStyleClasses = twMerge(
		clsx('text-xl font-bold text-black dark:text-snow-white'),
	);
	const cardHeaderCostStyleClasses = twMerge(
		clsx(
			'mt-2 text-2xl font-bold text-oh-yea-blue shadow-black/30',
			'drop-shadow-lg dark:text-oh-yea-blue-light',
		),
	);
	const cardHeaderMonthlyCostStyleClasses = twMerge(
		clsx(
			'mt-1 text-2xl font-bold text-oh-yea-blue shadow-black/30',
			'drop-shadow-lg dark:text-oh-yea-blue-light',
		),
	);
	const cardHeaderCostSuffixStyleClasses = twMerge(
		clsx('ml-1 text-sm font-semibold text-gray-800 dark:text-snow-white'),
	);
	const cardHeaderSpacerStyleClasses = twMerge(clsx('mt-8 h-10'));

	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- FeaturesList sub-component ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const featuresTitleStyleClasses = twMerge(
		clsx('mb-2 text-lg font-semibold text-black dark:text-snow-white'),
	);
	const featuresUlStyleClasses = twMerge(clsx('space-y-2'));
	const getFeatureLiStyleClasses = (feature: string): string => {
		return twMerge(
			clsx(
				'flex items-start',
				feature.includes('Advanced analytics tools') &&
					'text-lg font-semibold text-black brightness-150',
			),
		);
	};
	const featureCheckIconStyleClasses = twMerge(clsx('mt-1 h-4 w-4 shrink-0 text-blue-500'));
	const featureLabelStyleClasses = twMerge(
		clsx('ml-2 text-sm font-semibold dark:text-gray-300'),
	);
	const featuresEmptyStyleClasses = twMerge(
		clsx('text-sm text-gray-500 dark:text-gray-400'),
	);

	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- CallToActionButton sub-component (shared w/ Web+iOS) ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const getCtaButtonStyleClasses = (extraClass = ''): string => {
		return twMerge(
			clsx(
				'mt-8 w-full rounded-md bg-blue-500',
				'py-2 text-sm font-bold capitalize tracking-wide text-white active:opacity-10',
				'transition-all duration-200 hover:brightness-110 dark:bg-gray-950 dark:text-white',
				'hover:shadow-thick focus:outline-hidden focus:ring-2 focus:ring-blue-300',
				'hover:bg-pink-friday hover:scale-105 dark:hover:bg-blue-500',
				extraClass,
			),
		);
	};

	return {
		TIER_INFO,
		pricingSectionStyleClasses,
		pricingBgLightStyleClasses,
		pricingBgDarkStyleClasses,
		pricingContainerStyleClasses,
		pricingHeadingWrapStyleClasses,
		pricingHeadingStyleClasses,
		pricingGridStyleClasses,
		getPricingCardStyleClasses,
		pricingPriceCenterStyleClasses,
		pricingMonthlyTextStyleClasses,
		pricingMaintenanceStackStyleClasses,
		pricingMaintenanceNoteStyleClasses,
		pricingFeaturesBlockStyleClasses,
		pricingCtaWrapStyleClasses,
		cardHeaderSectionStyleClasses,
		cardHeaderPopularBadgeStyleClasses,
		cardHeaderTitleStyleClasses,
		cardHeaderCostStyleClasses,
		cardHeaderMonthlyCostStyleClasses,
		cardHeaderCostSuffixStyleClasses,
		cardHeaderSpacerStyleClasses,
		featuresTitleStyleClasses,
		featuresUlStyleClasses,
		getFeatureLiStyleClasses,
		featureCheckIconStyleClasses,
		featureLabelStyleClasses,
		featuresEmptyStyleClasses,
		getCtaButtonStyleClasses,
	};
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
