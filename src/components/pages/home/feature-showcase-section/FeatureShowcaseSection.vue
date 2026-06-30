<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
    COMPONENTS: PAGES > HOME > FEATURE-SHOWCASE-SECTION
    > FEATURE_SHOWCASE_SECTION.VUE
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<script setup lang="ts">
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import { UseFeaturesShowcaseComposable } from '../../pages-composables/UseFeaturesShowcaseComposable.ts';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

const {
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
} = UseFeaturesShowcaseComposable();
</script>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
                    </>MARKUP</>
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<template>
	<!-- COMPONENT-GROUP: enterprise API feature block -->
	<section :class="apiSectionStyleClasses">
		<div :class="apiContainerStyleClasses">
			<div :class="apiGridStyleClasses">
				<div :class="apiCopyColumnStyleClasses">
					<div :class="apiCopyInnerStyleClasses">
						<h2 :class="apiEyebrowStyleClasses">Produce faster</h2>
						<p :class="apiHeadingStyleClasses">An Enterprise API</p>
						<p :class="apiLeadStyleClasses">
							Build scalable, modern APIs to power your applications and
							streamline your development workflows.
						</p>
						<dl :class="apiFeatureListStyleClasses">
							<div
								v-for="apiFeature in API_FEATURES"
								:key="apiFeature.title"
								:class="apiFeatureItemStyleClasses"
							>
								<dt :class="apiFeatureTermStyleClasses">
									<component :is="apiFeature.Icon" :class="apiFeatureIconStyleClasses" />
									{{ apiFeature.title }}&nbsp;
								</dt>
								<dd :class="apiFeatureDescStyleClasses">{{ apiFeature.description }}</dd>
							</div>
						</dl>
					</div>

					<!-- CONTACT LINK -->
					<div :class="apiLinkRowStyleClasses">
						<RouterLink to="/contact" :class="contactUsButtonStyleClasses">
							Contact us
						</RouterLink>
					</div>
				</div>

				<!-- TODO(port): replace remote Unsplash placeholder with a real product asset -->
				<img
					src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHw4fHxjb21wdXRlcnxlbnwwfDB8fHwxNjkxODE2NjY3fDA&ixlib=rb-4.0.3&q=80&w=1080"
					alt="Product screenshot"
					width="2432"
					height="1442"
					:class="apiImageStyleClasses"
				/>
			</div>
		</div>
	</section>

	<!-- COMPONENT-GROUP: key features grid -->
	<div :class="featuresWrapperStyleClasses">
		<div :class="featuresContainerStyleClasses">
			<div :class="featuresHeaderStyleClasses">
				<h2 :class="featuresBadgeStyleClasses">Key Features</h2>
				<h1 :class="featuresTitleStyleClasses">
					Build Smarter&nbsp;
					<span :class="featuresTitleGradientStyleClasses">
						Solutions for Your Business
					</span>
				</h1>
				<p :class="featuresLeadStyleClasses">
					Empower your business with expertly crafted web and mobile solutions.
					From scalable APIs to custom apps, we design with precision and deliver
					with impact.
				</p>
			</div>

			<div :class="featuresGridWrapperStyleClasses">
				<dl :class="featuresGridStyleClasses">
					<div
						v-for="feature in FEATURES"
						:key="feature.title"
						:class="featureItemStyleClasses"
					>
						<dt :class="featureTermStyleClasses">
							<div :class="getFeatureIconBoxStyleClasses(feature.iconBgColor)">
								<component :is="feature.Icon" :class="featureIconStyleClasses" />
							</div>
							{{ feature.title }}
						</dt>
						<dd :class="featureDescStyleClasses">{{ feature.description }}</dd>
					</div>
				</dl>
			</div>
		</div>
	</div>
</template>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
                          STYLES
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<style scoped lang="postcss">
/* prettier-ignore */
</style>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
