<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
    COMPONENTS: PAGES > HOME > SOFTWARE-LOGOS-SECTION
    > SOFTWARE_LOGOS_SECTION.VUE
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<script setup lang="ts">
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import { UseSoftwareLogosComposable } from '../../pages-composables/UseSoftwareLogosComposable.ts';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

const {
	logosSectionStyleClasses,
	logosContainerStyleClasses,
	logosGridStyleClasses,
	logoLinkStyleClasses,
	logoSvgStyleClasses,
	logoLabelStyleClasses,
} = UseSoftwareLogosComposable();
</script>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
                    </>MARKUP</>
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<template>
	<section :class="logosSectionStyleClasses">
		<div :class="logosContainerStyleClasses">
			<div :class="logosGridStyleClasses">
				<!-- HOSTINGER -->
				<a href="https://www.hostinger.com/" :class="logoLinkStyleClasses">
					<svg
						:class="logoSvgStyleClasses"
						viewBox="7.002 8.287 148.203 175.426"
						fill="currentColor"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="m7.002 8.287 39.319 21.172v39.32h57.467l36.295 21.172h-133.081zm148.203 75.615v-54.443l-42.344-21.172v51.418zm0 99.811-39.319-21.172v-39.32h-57.467l-36.295-21.172h133.081zm-148.203-75.615v54.443l42.343 21.172v-51.418z"
							fill="currentColor"
						/>
					</svg>
					<span :class="logoLabelStyleClasses">Hostinger</span>
				</a>

				<!-- REACT -->
				<a href="https://react.dev/" :class="logoLinkStyleClasses">
					<svg
						:class="logoSvgStyleClasses"
						viewBox="-11.5 -10.23174 23 20.46348"
						xmlns="http://www.w3.org/2000/svg"
					>
						<circle r="2.05" fill="currentColor" />
						<g stroke="currentColor" fill="none">
							<ellipse rx="11" ry="4.2" />
							<ellipse rx="11" ry="4.2" transform="rotate(60)" />
							<ellipse rx="11" ry="4.2" transform="rotate(120)" />
						</g>
					</svg>
					<span :class="logoLabelStyleClasses">React</span>
				</a>

				<!-- VUE.JS -->
				<a href="https://vuejs.org/" :class="logoLinkStyleClasses">
					<svg
						:class="logoSvgStyleClasses"
						viewBox="0 0 261.76 226.69"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z"
							fill="currentColor"
						/>
						<path
							d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z"
							fill="currentColor"
							opacity=".5"
						/>
					</svg>
					<span :class="logoLabelStyleClasses">Vue.js</span>
				</a>

				<!-- VERCEL -->
				<a href="#" :class="logoLinkStyleClasses">
					<svg
						:class="logoSvgStyleClasses"
						viewBox="0 0 76 65"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="currentColor" />
					</svg>
					<span :class="logoLabelStyleClasses">Vercel</span>
				</a>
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
