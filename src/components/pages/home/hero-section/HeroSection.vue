<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
    COMPONENTS: PAGES > HOME > HERO-SECTION
    > HERO_SECTION.VUE
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<script setup lang="ts">
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import { Coffee } from '@lucide/vue';
import { UseHomeHeroComposable } from '../../pages-composables/UseHomeHeroComposable.ts';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

const {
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
} = UseHomeHeroComposable();
</script>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
                    </>MARKUP</>
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<template>
	<section :class="heroSectionStyleClasses">
		<div :class="heroGridStyleClasses">
			<!-- COMPONENT-GROUP: hero copy + CTAs -->
			<div :class="heroCopyContainerStyleClasses">
				<h1 :class="heroTitleStyleClasses">
					Engineering the Future
					<br />
					One Solution at a Time.
				</h1>
				<p :class="heroLeadStyleClasses">
					We design and develop powerful, scalable software tailored to your
					needs. Whether it's web applications or IOS experiences, our team
					delivers precision-crafted solutions with unwavering dedication.
					Proudly veteran-owned, we bring a commitment to excellence in every
					project.
				</p>
				<div :class="heroButtonRowStyleClasses">
					<!-- GITHUB BUTTON -->
					<a href="https://github.com/josemartinez111" :class="githubButtonStyleClasses">
						<i class="pi pi-github mr-2 text-xl"></i>
						<span class="font-semibold">View my GitHub</span>
					</a>
					<!-- BUY ME A COFFEE BUTTON -->
					<a href="#" :class="coffeeButtonStyleClasses">
						<Coffee :class="heroButtonIconStyleClasses" />
						<span>Buy me a coffee</span>
					</a>
				</div>
			</div>

			<!-- COMPONENT-GROUP: hero logo (above copy on mobile) -->
			<div :class="heroImageContainerStyleClasses">
				<svg
					role="img"
					aria-label="Fantum Wave Logo"
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 375 374.999991"
					preserveAspectRatio="xMidYMid meet"
					:class="heroImageStyleClasses"
				>
					<defs>
						<g />
						<clipPath id="d2a331f292">
							<path
								d="M 37.5 180.121094 L 337.546875 180.121094 L 337.546875 206.847656 L 37.5 206.847656 Z M 37.5 180.121094 "
								clip-rule="nonzero"
							/>
						</clipPath>
						<clipPath id="09c4743141">
							<path
								d="M 49.5 180.121094 L 325.5 180.121094 C 332.128906 180.121094 337.5 185.492188 337.5 192.121094 L 337.5 194.847656 C 337.5 201.476562 332.128906 206.847656 325.5 206.847656 L 49.5 206.847656 C 42.871094 206.847656 37.5 201.476562 37.5 194.847656 L 37.5 192.121094 C 37.5 185.492188 42.871094 180.121094 49.5 180.121094 Z M 49.5 180.121094 "
								clip-rule="nonzero"
							/>
						</clipPath>
					</defs>
					<rect x="-37.5" width="450" fill="#ffffff" y="-37.499999" height="449.999989" fill-opacity="1" />
					<rect x="-37.5" width="450" fill="#000000" y="-37.499999" height="449.999989" fill-opacity="1" />
					<g fill="#38b6ff" fill-opacity="1">
						<g transform="translate(22.80762, 228.486724)">
							<g>
								<path d="M 84.5 -80.34375 L 35.578125 -80.34375 L 35.578125 -57.09375 L 80.625 -57.09375 L 80.625 -37.015625 L 35.578125 -37.015625 L 35.578125 0 L 10.046875 0 L 10.046875 -100.421875 L 84.5 -100.421875 Z M 84.5 -80.34375 " />
							</g>
						</g>
					</g>
					<g fill="#38b6ff" fill-opacity="1">
						<g transform="translate(109.452707, 228.486724)">
							<g>
								<path d="M 122.953125 0 L 96.703125 0 L 78.046875 -69.4375 L 59.109375 0 L 32.703125 0 L -0.140625 -100.421875 L 27.109375 -100.421875 L 46.765625 -26.546875 L 66 -100.421875 L 90.953125 -100.421875 L 110.609375 -26.546875 L 129.984375 -100.421875 L 156.09375 -100.421875 Z M 122.953125 0 " />
							</g>
						</g>
					</g>
					<g fill="#38b6ff" fill-opacity="1">
						<g transform="translate(264.524446, 228.486724)">
							<g>
								<path d="M 86.796875 -79.90625 L 56.53125 -79.90625 L 56.53125 0 L 30.984375 0 L 30.984375 -79.90625 L 1 -79.90625 L 1 -100.578125 L 86.796875 -100.578125 Z M 86.796875 -79.90625 " />
							</g>
						</g>
					</g>
					<g clip-path="url(#d2a331f292)">
						<g clip-path="url(#09c4743141)">
							<path
								fill="#251e40"
								d="M 37.5 180.121094 L 337.546875 180.121094 L 337.546875 206.847656 L 37.5 206.847656 Z M 37.5 180.121094 "
								fill-opacity="1"
								fill-rule="nonzero"
							/>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(94.725668, 198.360515)">
							<g>
								<path d="M 2.796875 -9.453125 L 2.796875 -5.359375 L 8.171875 -5.359375 L 8.171875 -4.40625 L 2.796875 -4.40625 L 2.796875 0 L 1.6875 0 L 1.6875 -10.40625 L 8.828125 -10.40625 L 8.828125 -9.453125 Z M 2.796875 -9.453125 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(110.885917, 198.360515)">
							<g>
								<path d="M 8.21875 -2.78125 L 2.421875 -2.78125 L 1.171875 0 L 0.03125 0 L 4.78125 -10.40625 L 5.875 -10.40625 L 10.625 0 L 9.46875 0 Z M 7.8125 -3.671875 L 5.3125 -9.25 L 2.828125 -3.671875 Z M 7.8125 -3.671875 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(128.293367, 198.360515)">
							<g>
								<path d="M 10.390625 -10.40625 L 10.390625 0 L 9.484375 0 L 2.796875 -8.4375 L 2.796875 0 L 1.6875 0 L 1.6875 -10.40625 L 2.59375 -10.40625 L 9.296875 -1.96875 L 9.296875 -10.40625 Z M 10.390625 -10.40625 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(147.126192, 198.360515)">
							<g>
								<path d="M 3.71875 -9.453125 L 0.0625 -9.453125 L 0.0625 -10.40625 L 8.46875 -10.40625 L 8.46875 -9.453125 L 4.8125 -9.453125 L 4.8125 0 L 3.71875 0 Z M 3.71875 -9.453125 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(162.410428, 198.360515)">
							<g>
								<path d="M 5.890625 0.09375 C 4.535156 0.09375 3.484375 -0.289062 2.734375 -1.0625 C 1.984375 -1.84375 1.609375 -2.96875 1.609375 -4.4375 L 1.609375 -10.40625 L 2.703125 -10.40625 L 2.703125 -4.484375 C 2.703125 -3.273438 2.972656 -2.375 3.515625 -1.78125 C 4.066406 -1.1875 4.859375 -0.890625 5.890625 -0.890625 C 6.921875 -0.890625 7.707031 -1.1875 8.25 -1.78125 C 8.800781 -2.375 9.078125 -3.273438 9.078125 -4.484375 L 9.078125 -10.40625 L 10.15625 -10.40625 L 10.15625 -4.4375 C 10.15625 -2.96875 9.78125 -1.84375 9.03125 -1.0625 C 8.28125 -0.289062 7.234375 0.09375 5.890625 0.09375 Z M 5.890625 0.09375 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(180.931453, 198.360515)">
							<g>
								<path d="M 12.5 -10.40625 L 12.5 0 L 11.4375 0 L 11.4375 -8.328125 L 7.359375 -1.328125 L 6.828125 -1.328125 L 2.75 -8.28125 L 2.75 0 L 1.6875 0 L 1.6875 -10.40625 L 2.59375 -10.40625 L 7.125 -2.6875 L 11.59375 -10.40625 Z M 12.5 -10.40625 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(201.872641, 198.360515)">
							<g />
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(212.524411, 198.360515)">
							<g>
								<path d="M 15.96875 -10.40625 L 12.46875 0 L 11.3125 0 L 8.265625 -8.875 L 5.203125 0 L 4.0625 0 L 0.546875 -10.40625 L 1.671875 -10.40625 L 4.6875 -1.453125 L 7.78125 -10.40625 L 8.8125 -10.40625 L 11.875 -1.40625 L 14.921875 -10.40625 Z M 15.96875 -10.40625 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(235.781826, 198.360515)">
							<g>
								<path d="M 8.21875 -2.78125 L 2.421875 -2.78125 L 1.171875 0 L 0.03125 0 L 4.78125 -10.40625 L 5.875 -10.40625 L 10.625 0 L 9.46875 0 Z M 7.8125 -3.671875 L 5.3125 -9.25 L 2.828125 -3.671875 Z M 7.8125 -3.671875 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(253.189272, 198.360515)">
							<g>
								<path d="M 10.34375 -10.40625 L 5.734375 0 L 4.65625 0 L 0.046875 -10.40625 L 1.234375 -10.40625 L 5.21875 -1.359375 L 9.234375 -10.40625 Z M 10.34375 -10.40625 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(270.314622, 198.360515)">
							<g>
								<path d="M 9.046875 -0.953125 L 9.046875 0 L 1.6875 0 L 1.6875 -10.40625 L 8.828125 -10.40625 L 8.828125 -9.453125 L 2.796875 -9.453125 L 2.796875 -5.75 L 8.171875 -5.75 L 8.171875 -4.8125 L 2.796875 -4.8125 L 2.796875 -0.953125 Z M 9.046875 -0.953125 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(156.753007, 261.202015)">
							<g>
								<path d="M 3.71875 -9.453125 L 0.0625 -9.453125 L 0.0625 -10.40625 L 8.46875 -10.40625 L 8.46875 -9.453125 L 4.8125 -9.453125 L 4.8125 0 L 3.71875 0 Z M 3.71875 -9.453125 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(172.037246, 261.202015)">
							<g>
								<path d="M 9.046875 -0.953125 L 9.046875 0 L 1.6875 0 L 1.6875 -10.40625 L 8.828125 -10.40625 L 8.828125 -9.453125 L 2.796875 -9.453125 L 2.796875 -5.75 L 8.171875 -5.75 L 8.171875 -4.8125 L 2.796875 -4.8125 L 2.796875 -0.953125 Z M 9.046875 -0.953125 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(188.732014, 261.202015)">
							<g>
								<path d="M 6.21875 0.09375 C 5.1875 0.09375 4.253906 -0.132812 3.421875 -0.59375 C 2.597656 -1.050781 1.945312 -1.679688 1.46875 -2.484375 C 1 -3.296875 0.765625 -4.203125 0.765625 -5.203125 C 0.765625 -6.203125 1 -7.101562 1.46875 -7.90625 C 1.945312 -8.71875 2.601562 -9.347656 3.4375 -9.796875 C 4.269531 -10.253906 5.195312 -10.484375 6.21875 -10.484375 C 7 -10.484375 7.710938 -10.351562 8.359375 -10.09375 C 9.015625 -9.84375 9.570312 -9.46875 10.03125 -8.96875 L 9.328125 -8.28125 C 8.515625 -9.101562 7.488281 -9.515625 6.25 -9.515625 C 5.425781 -9.515625 4.675781 -9.320312 4 -8.9375 C 3.332031 -8.5625 2.804688 -8.046875 2.421875 -7.390625 C 2.046875 -6.742188 1.859375 -6.015625 1.859375 -5.203125 C 1.859375 -4.390625 2.046875 -3.65625 2.421875 -3 C 2.804688 -2.34375 3.332031 -1.828125 4 -1.453125 C 4.675781 -1.078125 5.425781 -0.890625 6.25 -0.890625 C 7.5 -0.890625 8.523438 -1.304688 9.328125 -2.140625 L 10.03125 -1.4375 C 9.570312 -0.945312 9.015625 -0.566406 8.359375 -0.296875 C 7.703125 -0.0351562 6.988281 0.09375 6.21875 0.09375 Z M 6.21875 0.09375 " />
							</g>
						</g>
					</g>
					<g fill="#fffcfc" fill-opacity="1">
						<g transform="translate(206.169165, 261.202015)">
							<g>
								<path d="M 10.390625 -10.40625 L 10.390625 0 L 9.296875 0 L 9.296875 -4.796875 L 2.796875 -4.796875 L 2.796875 0 L 1.6875 0 L 1.6875 -10.40625 L 2.796875 -10.40625 L 2.796875 -5.765625 L 9.296875 -5.765625 L 9.296875 -10.40625 Z M 10.390625 -10.40625 " />
							</g>
						</g>
					</g>
				</svg>
			</div>
		</div>
	</section>
</template>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
                          STYLES
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<style scoped lang="postcss">
/* prettier-ignore */
</style>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
