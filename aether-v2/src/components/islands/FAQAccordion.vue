<template>
  <!-- FAQAccordion.vue — Vue 3 Island (client:visible) -->
  <div>
    <div
      v-for="(item, i) in faqs"
      :key="i"
      class="faq-item"
      :class="{ open: openIdx === i }"
    >
      <button
        class="faq-trigger"
        :aria-expanded="openIdx === i"
        :aria-controls="`faq-body-${i}`"
        @click="toggle(i)"
      >
        <span class="faq-q">{{ item.q }}</span>
        <span class="faq-icon" :class="{ rotated: openIdx === i }" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
      </button>
      <Transition name="accordion">
        <div v-if="openIdx === i" :id="`faq-body-${i}`" class="faq-body" role="region">
          <p>{{ item.a }}</p>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const openIdx = ref<number | null>(0);

const toggle = (i: number) => {
  openIdx.value = openIdx.value === i ? null : i;
};

const faqs = [
  {
    q: 'What exactly does Aether generate?',
    a: 'Aether produces a complete visual identity system from a single prompt: logo concepts (wordmark, icon mark, sub-marks), a full colour palette with usage guidelines, typography pairings with scale hierarchy, a curated moodboard of 12–24 references, social and editorial layout templates, and a print-ready brand book PDF.',
  },
  {
    q: 'How is this different from tools like Looka or Canva Brand Kit?',
    a: 'Aether is built for design professionals, not beginners. It operates at a creative director level — producing strategy-informed work that understands aesthetics, cultural context, and category conventions. The outputs are starting points for refinement, not off-the-shelf templates.',
  },
  {
    q: 'Can I iterate on the results?',
    a: 'Yes. Every output session supports follow-up prompts to refine specific elements — adjust the palette temperature, push typography toward editorial or functional, evolve the logo concept. You can run multiple variants in parallel and compare them side by side.',
  },
  {
    q: 'What file formats are included in the export?',
    a: 'All logo files export as SVG (vector, infinite scale), PNG (transparent background, multiple sizes), and PDF. Colour palettes export as ASE (Adobe Swatch Exchange), HEX/RGB reference sheet, and Figma-compatible JSON. Typography specs export as a web-ready CSS variables file.',
  },
  {
    q: 'Is the generated identity legally ownable?',
    a: 'All outputs are generated uniquely for your session and cleared for commercial use. We run similarity checks against trademark databases in your selected jurisdictions before delivery. We recommend filing for trademark registration, and can provide a clearance report as part of the Studio tier.',
  },
  {
    q: 'What is the Studio tier and who is it for?',
    a: 'Studio is our agency-facing plan — white-label exports, client-facing PDF reports, priority queue, team seats, and API access for embedding Aether into your own workflow or pitch process. It\'s designed for brand studios, consultancies, and product teams running more than 10 projects per month.',
  },
];
</script>

<style scoped>
.faq-item {
  border-bottom: 1px solid rgba(46, 51, 71, 0.5);
  transition: border-color 0.3s;
}
.faq-item:first-child { border-top: 1px solid rgba(46, 51, 71, 0.5); }
.faq-item.open { border-color: rgba(139, 127, 168, 0.3); }

.faq-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 22px 0;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  font-family: 'DM Sans', sans-serif;
}

.faq-q {
  font-size: clamp(0.9375rem, 1.2vw + 0.25rem, 1.0625rem);
  font-weight: 400;
  color: #D8DFE8;
  line-height: 1.4;
  flex: 1;
  transition: color 0.2s;
}
.faq-trigger:hover .faq-q { color: #F2F4F8; }

.faq-icon {
  color: #4A5068;
  flex-shrink: 0;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), color 0.2s;
}
.faq-icon.rotated { transform: rotate(180deg); color: #B4AACB; }

.faq-body {
  overflow: hidden;
  padding-bottom: 22px;
}
.faq-body p {
  font-size: 0.9375rem;
  color: #8892A8;
  font-weight: 300;
  line-height: 1.75;
  max-width: 640px;
}

/* Vue transition */
.accordion-enter-active,
.accordion-leave-active {
  transition: max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
  max-height: 400px;
  opacity: 1;
}
.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>
