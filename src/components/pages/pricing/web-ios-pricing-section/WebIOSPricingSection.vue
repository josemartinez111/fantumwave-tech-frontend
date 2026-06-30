<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
COMPONENTS: PAGES > PRICING > WEB-IOS-PRICING-SECTION
> WEB_IOS_PRICING_SECTION.VUE
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<script setup lang="ts">
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import { CheckCircle } from '@lucide/vue';
import { WebIOSPricingImage, NanoWomanLight, NanoWomanDark } from '../../../../assets';
import CallToActionButton from '../pricing-section/CallToActionButton.vue';
import { UseWebIOSPricingComposable } from '../../pages-composables/UseWebIOSPricingComposable.ts';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

const {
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
} = UseWebIOSPricingComposable();
</script>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
                    </>MARKUP</>
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<template>
	<section :class="webIosSectionStyleClasses">
		<div :class="webIosContainerStyleClasses">
			<!-- COMPONENT-GROUP: left image -->
			<div :class="webIosLeftColStyleClasses">
				<div :class="webIosImageWrapStyleClasses">
					<img
						:src="WebIOSPricingImage"
						alt="Web and iOS App Pricing Tier"
						:class="webIosImageLightStyleClasses"
					/>
					<img
						:src="NanoWomanDark"
						alt="Web and iOS App Pricing Tier"
						:class="webIosImageDarkStyleClasses"
					/>
				</div>
			</div>

			<!-- COMPONENT-GROUP: right content card -->
			<div :class="webIosRightContainerStyleClasses">
				<!-- dark/light background layers (no inline style) -->
				<img :src="NanoWomanLight" alt="" :class="webIosRightBgLightStyleClasses" />
				<img :src="NanoWomanDark" alt="" :class="webIosRightBgDarkStyleClasses" />

				<div :class="webIosContentStyleClasses">
					<h2 :class="webIosHeadingStyleClasses">Web &amp; iOS App Tier</h2>
					<p :class="webIosSubheadStyleClasses">
						The ultimate package for businesses looking to scale across web and
						mobile platforms.
					</p>

					<div :class="webIosPricingBlockStyleClasses">
						<h4 :class="webIosPriceStyleClasses">
							$27,000
							<span :class="webIosPriceSuffixStyleClasses">/ Build Cost</span>
						</h4>
						<h4 :class="webIosPriceStyleClasses">
							$780
							<span :class="webIosPriceSuffixStyleClasses">
								/ Monthly Hosting &amp; Maintenance
							</span>
						</h4>
						<p :class="webIosPriceNoteStyleClasses">
							Includes up to 6 screens/pages. Additional screens/pages: $600 each.
						</p>
					</div>

					<div :class="webIosFeaturesBlockStyleClasses">
						<h3 :class="webIosFeaturesTitleStyleClasses">Features</h3>
						<ul :class="webIosUlStyleClasses">
							<li
								v-for="(feature, index) in WEB_IOS_FEATURES"
								:key="index"
								:class="webIosLiStyleClasses"
							>
								<CheckCircle :class="webIosCheckIconStyleClasses" />
								<span :class="webIosFeatureLabelStyleClasses">{{ feature }}</span>
							</li>
						</ul>
					</div>

					<div :class="webIosCtaWrapStyleClasses">
						<CallToActionButton
							title="Inquire About This Tier"
							extra-class="dark:bg-gray-800"
						/>
					</div>
				</div>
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
