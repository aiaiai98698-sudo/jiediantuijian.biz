<template>
  <section v-if="faqItems.length > 0" class="na-faq-section" aria-label="常见问题">
    <h2 id="na-page-faq" class="na-faq-heading">常见问题（FAQ）</h2>
    <div class="na-faq-list">
      <details
        v-for="(item, idx) in faqItems"
        :key="idx"
        class="na-faq-item"
        open
      >
        <summary class="na-faq-q">{{ item.q }}</summary>
        <div class="na-faq-a">
          <p>{{ item.a }}</p>
        </div>
      </details>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

interface FaqItem {
  q: string
  a: string
}

const { frontmatter } = useData()

const faqItems = computed<FaqItem[]>(() => {
  if (frontmatter.value?.pageType === 'brand-dossier') return []
  const raw = frontmatter.value?.faq
  if (!Array.isArray(raw)) return []
  return raw.filter(
    (item): item is FaqItem =>
      Boolean(item && typeof item.q === 'string' && item.q.trim() && typeof item.a === 'string' && item.a.trim()),
  )
})
</script>

<style scoped>
.na-faq-section {
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--na-border);
}

.na-faq-heading {
  margin: 0 0 1rem;
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--na-navy);
  line-height: 1.4;
}

.na-faq-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.na-faq-item {
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  border-radius: 10px;
  padding: 0.85rem 1.05rem;
  transition: border-color 0.15s ease;
}

.na-faq-item[open] {
  border-color: var(--na-border-strong);
}

.na-faq-q {
  cursor: pointer;
  font-weight: 600;
  font-size: 0.96rem;
  color: var(--na-navy);
  line-height: 1.55;
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.na-faq-q::-webkit-details-marker {
  display: none;
}

.na-faq-q::after {
  content: '＋';
  font-family: var(--na-font-mono);
  font-size: 0.95rem;
  color: var(--na-primary);
  flex-shrink: 0;
}

.na-faq-item[open] .na-faq-q::after {
  content: '－';
}

.na-faq-a {
  margin-top: 0.6rem;
  padding-top: 0.6rem;
  border-top: 1px dashed var(--na-border);
  font-size: 0.92rem;
  line-height: 1.72;
  color: var(--na-text);
}

.na-faq-a p {
  margin: 0;
}
</style>
