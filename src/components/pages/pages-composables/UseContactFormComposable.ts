// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// PAGES: CONTACT-US > COMPOSABLES > USE_CONTACT_FORM_COMPOSABLE.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

export type FormFieldOptions = {
	id: string;
	name: string;
	label: string;
	typeOfInput: string;
	autoComplete?: string;
	isFullWidth?: boolean;
	placeholder?: string;
};

export const UseContactFormComposable = () => {
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- Form data ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const FIELDS: Array<FormFieldOptions> = [
		{
			id: 'first-name',
			name: 'first-name',
			label: 'First name',
			typeOfInput: 'text',
			autoComplete: 'given-name',
			placeholder: 'Enter your first name',
		},
		{
			id: 'last-name',
			name: 'last-name',
			label: 'Last name',
			typeOfInput: 'text',
			autoComplete: 'family-name',
			placeholder: 'Enter your last name',
		},
		{
			id: 'company',
			name: 'company',
			label: 'Company',
			typeOfInput: 'text',
			autoComplete: 'organization',
			isFullWidth: true,
			placeholder: 'Enter your company name',
		},
		{
			id: 'email',
			name: 'email',
			label: 'Email',
			typeOfInput: 'email',
			autoComplete: 'email',
			isFullWidth: true,
			placeholder: 'Enter your email address',
		},
	];

	const COUNTRY_OPTIONS: Array<string> = ['US', 'CA', 'EU'];

	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	// --- Style classes ---
	// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
	const formStyleClasses = twMerge(
		clsx('mx-auto mt-16 max-w-xl cursor-pointer tablet:mt-20'),
	);

	const gridStyleClasses = twMerge(
		clsx('grid grid-cols-1 gap-x-8 gap-y-6 tablet:grid-cols-2'),
	);

	const fullWidthStyleClasses = twMerge(clsx('tablet:col-span-2'));

	const labelStyleClasses = twMerge(
		clsx('block text-sm/6 font-semibold text-gray-900 dark:text-gray-100'),
	);

	const fieldWrapStyleClasses = twMerge(clsx('mt-2.5'));

	const inputStyleClasses = twMerge(
		clsx(
			'block w-full cursor-pointer rounded-md bg-gray-200 px-3.5 py-2',
			'text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300',
			'placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2',
			'focus:outline-indigo-600 dark:bg-black dark:text-gray-100',
			'dark:outline-gray-700 dark:placeholder:text-gray-500',
		),
	);

	const textareaStyleClasses = twMerge(
		clsx(inputStyleClasses, 'h-48 dark:placeholder-snow-white'),
	);

	// --- Phone group ---
	const phoneInputWrapStyleClasses = twMerge(
		clsx(
			'flex rounded-md bg-white outline-1 -outline-offset-1 outline-gray-300',
			'focus-within:outline-2 focus-within:-outline-offset-2',
			'focus-within:outline-indigo-600 dark:bg-gray-800 dark:outline-gray-700',
		),
	);

	const phoneSelectWrapStyleClasses = twMerge(
		clsx('grid shrink-0 grid-cols-1 focus-within:relative'),
	);

	const phoneSelectStyleClasses = twMerge(
		clsx(
			'col-start-1 row-start-1 w-full appearance-none rounded-md py-2 pl-3.5 pr-7',
			'text-base font-semibold text-gray-500 placeholder:text-gray-400',
			'focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600',
			'tablet:text-sm/6 dark:text-gray-600 dark:placeholder:text-gray-500',
		),
	);

	const phoneChevronStyleClasses = twMerge(
		clsx(
			'pointer-events-none col-start-1 row-start-1 mr-2 size-5',
			'self-center justify-self-end text-gray-500 tablet:size-4 dark:text-gray-300',
		),
	);

	const phoneInputStyleClasses = twMerge(
		clsx(
			'block min-w-0 grow cursor-pointer bg-gray-200 py-1.5 pl-1 pr-3',
			'text-base font-semibold text-gray-900 placeholder:text-gray-400',
			'focus:outline-hidden tablet:text-sm/6 dark:bg-black dark:text-gray-100',
			'dark:placeholder:text-gray-500',
		),
	);

	const submitWrapStyleClasses = twMerge(clsx('mt-10'));

	const submitButtonStyleClasses = twMerge(
		clsx(
			'block w-full rounded-md bg-pink-friday px-3.5 py-2.5 text-center',
			'text-sm font-semibold text-white shadow-xs transition duration-300',
			'ease-in-out hover:bg-blue-500 focus-visible:outline-2',
			'focus-visible:outline-offset-2 focus-visible:outline-indigo-600',
		),
	);

	return {
		FIELDS,
		COUNTRY_OPTIONS,
		formStyleClasses,
		gridStyleClasses,
		fullWidthStyleClasses,
		labelStyleClasses,
		fieldWrapStyleClasses,
		inputStyleClasses,
		textareaStyleClasses,
		phoneInputWrapStyleClasses,
		phoneSelectWrapStyleClasses,
		phoneSelectStyleClasses,
		phoneChevronStyleClasses,
		phoneInputStyleClasses,
		submitWrapStyleClasses,
		submitButtonStyleClasses,
	};
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
