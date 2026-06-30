<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
COMPONENTS: PAGES > PRICING > PRICING-SECTION
> PRICING_SECTION.VUE
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<script setup lang="ts">
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import { NanoWomanLight, NanoWomanDark } from '../../../../assets';
import Show from '../../../utils/Show.vue';
import CardHeader from './CardHeader.vue';
import FeaturesList from './FeaturesList.vue';
import CallToActionButton from './CallToActionButton.vue';
import { UsePricingComposable } from '../../pages-composables/UsePricingComposable.ts';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

const {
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
} = UsePricingComposable();
</script>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
                    </>MARKUP</>
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<template>
	<section :class="pricingSectionStyleClasses">
		<!-- COMPONENT-GROUP: dark/light background layers (no inline style) -->
		<img :src="NanoWomanLight" alt="" :class="pricingBgLightStyleClasses" />
		<img :src="NanoWomanDark" alt="" :class="pricingBgDarkStyleClasses" />

		<div :class="pricingContainerStyleClasses">
			<div :class="pricingHeadingWrapStyleClasses">
				<h2 :class="pricingHeadingStyleClasses">Our Pricing Plans</h2>
			</div>

			<div :class="pricingGridStyleClasses">
				<!-- COMPONENT-GROUP: tier card -->
				<div
					v-for="(tier, index) in TIER_INFO"
					:key="index"
					:class="getPricingCardStyleClasses(tier.isPopular)"
				>
					<CardHeader :tier="tier" />

					<div :class="pricingPriceCenterStyleClasses">
						<Show :when="tier.monthlyCost">
							<template #default="{ value }">
								<p :class="pricingMonthlyTextStyleClasses">${{ value }}/month</p>
							</template>
							<template #fallback>
								<div :class="pricingMaintenanceStackStyleClasses">
									<p :class="pricingMonthlyTextStyleClasses">
										{{ tier.maintenance.freeSessions }} free maintenance
										{{ tier.maintenance.freeSessions === 1 ? 'session' : 'sessions' }}/year
									</p>
									<p :class="pricingMaintenanceNoteStyleClasses">
										Additional sessions: ${{ tier.maintenance.extraSessionCost }} each
									</p>
									<p :class="pricingMaintenanceNoteStyleClasses">
										Maintenance &amp; hosting: $250/year after first year
									</p>
								</div>
							</template>
						</Show>
					</div>

					<div :class="pricingFeaturesBlockStyleClasses">
						<FeaturesList title="Features" :features="tier.features" />
					</div>

					<Show :when="tier.hostingIncludes.length > 0">
						<div :class="pricingFeaturesBlockStyleClasses">
							<FeaturesList title="Hosting Includes" :features="tier.hostingIncludes" />
						</div>
					</Show>

					<div :class="pricingCtaWrapStyleClasses">
						<CallToActionButton :tier="tier" />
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
