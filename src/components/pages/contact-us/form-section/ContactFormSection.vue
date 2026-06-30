<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
    COMPONENTS: PAGES > CONTACT-US > FORM-SECTION
    > CONTACT_FORM_SECTION.VUE
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<script setup lang="ts">
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import { ChevronDown } from '@lucide/vue';
import { UseContactFormComposable } from '../../pages-composables/UseContactFormComposable.ts';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

const {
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
} = UseContactFormComposable();
</script>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
                    </>MARKUP</>
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<template>
	<form action="#" method="POST" :class="formStyleClasses">
		<div :class="gridStyleClasses">
			<!-- COMPONENT-GROUP: text fields -->
			<div
				v-for="field in FIELDS"
				:key="field.id"
				:class="field.isFullWidth ? fullWidthStyleClasses : ''"
			>
				<label :for="field.id" :class="labelStyleClasses">{{ field.label }}</label>
				<div :class="fieldWrapStyleClasses">
					<input
						:id="field.id"
						:type="field.typeOfInput"
						:name="field.name"
						:autocomplete="field.autoComplete"
						:placeholder="field.placeholder"
						:class="inputStyleClasses"
					/>
				</div>
			</div>

			<!-- COMPONENT-GROUP: phone field -->
			<div :class="fullWidthStyleClasses">
				<label for="phone-number" :class="labelStyleClasses">Phone number</label>
				<div :class="fieldWrapStyleClasses">
					<div :class="phoneInputWrapStyleClasses">
						<!-- country selector -->
						<div :class="phoneSelectWrapStyleClasses">
							<select
								id="country"
								name="country"
								autocomplete="country"
								aria-label="Country"
								:class="phoneSelectStyleClasses"
							>
								<option v-for="country in COUNTRY_OPTIONS" :key="country">
									{{ country }}
								</option>
							</select>
							<ChevronDown :class="phoneChevronStyleClasses" />
						</div>
						<input
							id="phone-number"
							type="text"
							name="phone-number"
							placeholder="Enter number here"
							:class="phoneInputStyleClasses"
						/>
					</div>
				</div>
			</div>

			<!-- COMPONENT-GROUP: message textarea -->
			<div :class="fullWidthStyleClasses">
				<label for="message" :class="labelStyleClasses">Message</label>
				<div :class="fieldWrapStyleClasses">
					<textarea
						id="message"
						name="message"
						aria-label="Message"
						placeholder="Let's talk about your project (resize me in the bottom right corner)"
						:class="textareaStyleClasses"
					/>
				</div>
			</div>
		</div>

		<!-- COMPONENT-GROUP: submit button -->
		<div :class="submitWrapStyleClasses">
			<button type="submit" :class="submitButtonStyleClasses">Let's talk</button>
		</div>
	</form>
</template>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
                          STYLES
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<style scoped lang="postcss">
/* prettier-ignore */
</style>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
