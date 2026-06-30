// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// PAGES: HOME > COMPOSABLES > USE_FEATURES_SHOWCASE_COMPOSABLE.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { FunctionalComponent } from 'vue';
import {
	BarChart,
	Bell,
	Cloud,
	CloudUpload,
	Database,
	Laptop,
	LayoutTemplate,
	Lock,
	Server,
	ShieldCheck,
	Smartphone,
	UserCheck,
	Zap,
} from '@lucide/vue';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// --- Icon colour map for the key-features grid ---
export const FEATURE_ICON_COLORS = {
	orange: 'bg-reggie-orange dark:bg-orange-600',
	blue: 'bg-blue-700 dark:bg-blue-600',
	pink: 'bg-pink-friday dark:bg-pink-600',
	darkBlue: 'bg-blue-950 dark:bg-blue-800',
	purple: 'bg-purple-700 dark:bg-purple-600',
	brightYellow: 'bg-yellow-500 dark:bg-yellow-400',
	matGray: 'bg-gray-500 dark:bg-gray-400',
} as const;
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

export type FeatureItemOptions = {
	Icon: FunctionalComponent;
	title: string;
	description: string;
	iconBgColor: keyof typeof FEATURE_ICON_COLORS;
};

export type ApiFeatureItemOptions = {
	Icon: FunctionalComponent;
	title: string;
	description: string;
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

export const UseFeaturesShowcaseComposable = () => {
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- Data ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const FEATURES: Array<FeatureItemOptions> = [
		{
			Icon: Zap,
			title: 'Responsive Design',
			description:
				'Optimized for all devices, ensuring a seamless user experience across desktops, tablets, and mobile devices.',
			iconBgColor: 'orange',
		},
		{
			Icon: Server,
			title: 'Hosting & Performance Monitoring',
			description:
				'Reliable hosting with performance insights to keep your application running smoothly and efficiently.',
			iconBgColor: 'blue',
		},
		{
			Icon: ShieldCheck,
			title: 'Regular Security Updates',
			description:
				'Comprehensive updates to keep your website and data safe from potential threats.',
			iconBgColor: 'pink',
		},
		{
			Icon: Lock,
			title: 'Secure Authentication',
			description:
				'Secure login and registration systems with enhanced measures for user authentication.',
			iconBgColor: 'orange',
		},
		{
			Icon: UserCheck,
			title: 'Role-Based Access Control',
			description:
				'Manage users and their permissions with robust role-based access control systems.',
			iconBgColor: 'purple',
		},
		{
			Icon: BarChart,
			title: 'Advanced Analytics',
			description:
				'Gain actionable insights with tools for tracking user behavior and reporting key metrics.',
			iconBgColor: 'brightYellow',
		},
		{
			Icon: Database,
			title: 'Database Integration',
			description:
				'Manage structured data with ease using centralized backend systems and real-time data syncing.',
			iconBgColor: 'blue',
		},
		{
			Icon: Smartphone,
			title: 'Native iOS Applications',
			description:
				'Deliver sleek, user-friendly iOS apps built with SwiftUI for a polished mobile experience.',
			iconBgColor: 'orange',
		},
		{
			Icon: Bell,
			title: 'Push Notifications',
			description:
				'Enhance user engagement with real-time push notifications directly to their devices.',
			iconBgColor: 'matGray',
		},
		{
			Icon: Cloud,
			title: 'Custom Backend Solutions',
			description:
				'Centralized systems tailored to your business needs, built for scalability and reliability.',
			iconBgColor: 'purple',
		},
	];

	const API_FEATURES: Array<ApiFeatureItemOptions> = [
		{
			Icon: LayoutTemplate,
			title: 'Dynamic Template Management',
			description:
				'Build reusable, adaptable templates for streamlined workflows and consistent content delivery across your platforms.',
		},
		{
			Icon: CloudUpload,
			title: 'Simple Restful Architecture',
			description:
				'Develop scalable, Restful APIs that power efficient and reliable management of your application’s data.',
		},
		{
			Icon: Laptop,
			title: 'Modern Framework Expertise',
			description:
				'Crafted with React, Vue.js (Composition API), and SwiftUI, ensuring modern, maintainable, and scalable solutions.',
		},
		{
			Icon: Server,
			title: 'Real-Time Data Solutions',
			description:
				'Design real-time systems that keep your applications in sync and responsive to user interactions across platforms.',
		},
		{
			Icon: BarChart,
			title: 'Custom Analytics Integration',
			description:
				'Built-in analytics systems designed to track and report on user behaviors, empowering data-driven decision-making.',
		},
	];

	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- Style classes: API feature section ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const apiSectionStyleClasses = twMerge(
		clsx('overflow-hidden bg-white py-16 tablet:py-24'),
	);

	const apiContainerStyleClasses = twMerge(
		clsx('mx-auto max-w-7xl px-6 laptop:px-8'),
	);

	const apiGridStyleClasses = twMerge(
		clsx(
			'mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16',
			'tablet:gap-y-20 laptop:mx-0 laptop:max-w-none laptop:grid-cols-2',
		),
	);

	const apiCopyColumnStyleClasses = twMerge(clsx('laptop:pr-8 laptop:pt-4'));
	const apiCopyInnerStyleClasses = twMerge(clsx('laptop:max-w-lg'));

	const apiEyebrowStyleClasses = twMerge(
		clsx('text-base font-semibold leading-7 text-pink-friday'),
	);

	const apiHeadingStyleClasses = twMerge(
		clsx(
			'mt-2 text-2xl font-bold tracking-tight text-gray-900',
			'tablet:text-3xl laptop:text-4xl',
		),
	);

	const apiLeadStyleClasses = twMerge(clsx('mt-6 text-lg leading-8 text-gray-600'));

	const apiFeatureListStyleClasses = twMerge(
		clsx(
			'mt-10 max-w-xl space-y-8 text-base leading-7 text-gray-600 laptop:max-w-none',
		),
	);

	const apiFeatureItemStyleClasses = twMerge(clsx('relative pl-9'));
	const apiFeatureTermStyleClasses = twMerge(
		clsx('inline font-semibold text-gray-900'),
	);
	const apiFeatureIconStyleClasses = twMerge(
		clsx('absolute left-1 top-1 h-5 w-5 text-pink-friday'),
	);
	const apiFeatureDescStyleClasses = twMerge(clsx('inline'));

	const apiLinkRowStyleClasses = twMerge(clsx('mt-10 flex'));

	const contactUsButtonStyleClasses = twMerge(
		clsx(
			'animate-bounce rounded-md bg-pink-friday',
			'px-3.5 py-2.5 laptop:px-11',
			'text-sm font-semibold text-white shadow-xs transition',
			'hover:scale-105 hover:bg-blue-500',
			'focus-visible:outline-2 focus-visible:outline-offset-2',
			'focus-visible:outline-indigo-600 active:opacity-10',
		),
	);

	const apiImageStyleClasses = twMerge(
		clsx(
			'w-[22rem] max-w-none place-items-center rounded-xl shadow-xl',
			'ring-1 ring-gray-400/10 tablet:-ml-4 laptop:ml-0 laptop:w-[48rem]',
		),
	);

	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- Style classes: key-features section ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const featuresWrapperStyleClasses = twMerge(clsx('bg-white py-12 dark:bg-black'));

	const featuresContainerStyleClasses = twMerge(
		clsx('mx-auto max-w-7xl px-4 tablet:px-6 laptop:px-8'),
	);

	const featuresHeaderStyleClasses = twMerge(
		clsx(
			'mx-auto flex max-w-5xl flex-col items-center justify-center',
			'laptop:text-center',
		),
	);

	const featuresBadgeStyleClasses = twMerge(
		clsx(
			'mb-4 rounded-lg bg-pink-friday px-3 text-sm font-semibold uppercase',
			'leading-7 text-blue-100 tablet:mb-6 tablet:text-base laptop:mb-8',
			'dark:bg-pink-700 dark:text-blue-50',
		),
	);

	const featuresTitleStyleClasses = twMerge(
		clsx(
			'text-center text-2xl font-bold tracking-tight text-gray-900',
			'tablet:text-4xl laptop:text-6xl desktop:text-7xl dark:text-white',
		),
	);

	const featuresTitleGradientStyleClasses = twMerge(
		clsx(
			'bg-linear-to-r from-blue-700 via-pink-friday to-gray-900',
			'bg-clip-text text-transparent dark:from-blue-400 dark:via-pink-500 dark:to-gray-300',
		),
	);

	const featuresLeadStyleClasses = twMerge(
		clsx(
			'mt-6 max-w-lg text-center text-sm text-gray-600',
			'tablet:text-base dark:text-gray-300',
		),
	);

	const featuresGridWrapperStyleClasses = twMerge(
		clsx('mx-auto mt-12 max-w-2xl tablet:mt-16 laptop:mt-24 laptop:max-w-4xl'),
	);

	const featuresGridStyleClasses = twMerge(
		clsx(
			'grid max-w-xl grid-cols-1 gap-6 tablet:gap-8',
			'laptop:max-w-none laptop:grid-cols-2 laptop:gap-y-16',
		),
	);

	const featureItemStyleClasses = twMerge(clsx('relative pl-16'));
	const featureTermStyleClasses = twMerge(
		clsx('text-base font-semibold leading-7 text-gray-900 dark:text-white'),
	);
	const featureIconStyleClasses = twMerge(clsx('h-6 w-6 text-white'));
	const featureDescStyleClasses = twMerge(
		clsx('mt-2 text-sm leading-7 text-gray-600 tablet:text-base dark:text-gray-300'),
	);

	// --- Icon box needs the dynamic colour per feature ---
	const getFeatureIconBoxStyleClasses = (
		iconBgColor: keyof typeof FEATURE_ICON_COLORS,
	): string => {
		return twMerge(
			clsx(
				'absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-lg',
				FEATURE_ICON_COLORS[iconBgColor],
			),
		);
	};

	return {
		FEATURES,
		API_FEATURES,
		apiSectionStyleClasses,
		apiContainerStyleClasses,
		apiGridStyleClasses,
		apiCopyColumnStyleClasses,
		apiCopyInnerStyleClasses,
		apiEyebrowStyleClasses,
		apiHeadingStyleClasses,
		apiLeadStyleClasses,
		apiFeatureListStyleClasses,
		apiFeatureItemStyleClasses,
		apiFeatureTermStyleClasses,
		apiFeatureIconStyleClasses,
		apiFeatureDescStyleClasses,
		apiLinkRowStyleClasses,
		contactUsButtonStyleClasses,
		apiImageStyleClasses,
		featuresWrapperStyleClasses,
		featuresContainerStyleClasses,
		featuresHeaderStyleClasses,
		featuresBadgeStyleClasses,
		featuresTitleStyleClasses,
		featuresTitleGradientStyleClasses,
		featuresLeadStyleClasses,
		featuresGridWrapperStyleClasses,
		featuresGridStyleClasses,
		featureItemStyleClasses,
		featureTermStyleClasses,
		featureIconStyleClasses,
		featureDescStyleClasses,
		getFeatureIconBoxStyleClasses,
	};
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
