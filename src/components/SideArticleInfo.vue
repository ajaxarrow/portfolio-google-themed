<script setup lang="ts">
import {computed} from "vue";
import {useRoute} from "vue-router";
import Profile from '../assets/images/closeup.webp'
import {findEntryById, getCategoryLabel, getEntryCategory} from "../utils/entries.ts";
import {articles, getReadingTime} from "../data/articles.ts";
import {getImageSize, getLogoImage, getThumbImage} from "../data/gallery.ts";

const route = useRoute();
const id = computed(() => route.params.id as string);
const entry = computed(() => findEntryById(id.value));
const hasArticle = computed(() => id.value in articles);

const categoryLabel = computed(() => {
  const category = getEntryCategory(id.value);
  return category ? getCategoryLabel(category) : undefined;
});

const readingTime = computed(() => getReadingTime(id.value));

const BIOS: Record<string, string> = {
  projects: "Builds SaaS backends, marketplaces and AI tools for startups and small teams.",
  automation: "Automates document and compliance workflows so teams stop tracking them by hand.",
};
const bio = computed(() => BIOS[getEntryCategory(id.value) ?? ""] ?? "Talks and trainings on frontend development, knowledge management and API integration.");

// Seeded by the current id (string hash -> LCG shuffle) so prerender and hydration agree,
// while each article still links to a different trio. No Math.random at render.
function seededShuffle<T>(items: T[], seed: string): T[] {
  let state = 0;
  for (const char of seed) state = (state * 31 + char.charCodeAt(0)) >>> 0;
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const otherArticles = computed(() =>
  seededShuffle(Object.keys(articles).filter((articleId) => articleId !== id.value).sort(), id.value)
    .map((articleId) => findEntryById(articleId))
    .filter((item): item is NonNullable<typeof item> => !!item)
    .slice(0, 3)
    .map((item) => {
      const image = getThumbImage(item.id) ?? getLogoImage(item.id);
      return {...item, image, size: getImageSize(image)};
    })
);
</script>

<template>
  <div v-if="entry && hasArticle" class="side-article-container">
    <div class="d-flex align-center ga-2">
      <img :src="Profile" alt="Jiu Axl" class="avatar">
      <div>
        <p class="text-name">Jiu Axl R. Tabilla</p>
        <p class="text-role">Full-Stack Software Engineer</p>
      </div>
    </div>
    <p class="bio-text my-4">
      {{ bio }}
    </p>
    <RouterLink to="/about" class="about-link">More about Jiu Axl &rarr;</RouterLink>

    <VDivider class="my-4"/>

    <div class="field-group">
      <div v-if="categoryLabel" class="field">
        <p class="field-label">Category</p>
        <p class="field-value">{{ categoryLabel }}</p>
      </div>
      <div v-if="entry.date" class="field">
        <p class="field-label">Published</p>
        <p class="field-value">{{ entry.date }}</p>
      </div>
      <div class="field">
        <p class="field-label">Reading time</p>
        <p class="field-value">{{ readingTime }} min read</p>
      </div>
    </div>

    <template v-if="otherArticles.length">
      <VDivider class="my-4"/>
      <p class="section-title mb-2">More from the blog</p>
      <RouterLink
          v-for="other in otherArticles"
          :key="other.id"
          :to="`/article/${other.id}`"
          class="read-next-row"
      >
        <img v-if="other.image" :src="other.image" alt="" class="read-next-thumb" :width="other.size?.width ?? 56" :height="other.size?.height ?? 56" loading="lazy" decoding="async">
        <span class="read-next-text">
          <span class="read-next-title">{{ other.title }}</span>
          <span class="read-next-desc">{{ other.description }}</span>
        </span>
      </RouterLink>
    </template>
  </div>
</template>

<style scoped>
.side-article-container{
  background-color: var(--grey-50);
  border-radius: 16px;
  padding: 24px;
  /* Lines the panel up with the article's kicker badge instead of its "Back" link,
     which sits above the kicker with no equivalent on this side. */
  margin-top: 49px;
}

.avatar{
  height: 56px;
  width: 56px;
  border-radius: 16px;
  object-fit: cover;
}

.text-name{
  font-size: 16px;
  font-weight: 500;
  color: var(--ink);
}

.text-role{
  font-size: 12px;
  color: var(--meta);
}

.bio-text{
  font-size: 14px;
  line-height: 1.5;
  color: var(--ink);
}

.about-link{
  font-size: 12px;
  font-weight: 500;
  color: var(--google-link);
  text-decoration: none;
}

.about-link:hover{
  text-decoration: underline;
}

.section-title{
  font-weight: 600;
  font-size: 14px;
  color: var(--ink);
}

.field-group{
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.field-label{
  font-size: 12px;
  font-weight: 600;
  color: var(--meta);
  margin-bottom: 2px;
}

.field-value{
  font-size: 14px;
  color: var(--ink);
  line-height: 1.4;
}

.read-next-row{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px;
  margin: 0 -10px;
  border-radius: 16px;
  text-decoration: none;
  transition: background-color var(--duration-fast) var(--ease-out-quart);
}

.read-next-row:hover{
  background-color: var(--grey-100);
}

.read-next-row:hover .read-next-title{
  text-decoration: underline;
}

.read-next-thumb{
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border: 1px solid var(--grey-300);
  border-radius: 8px;
  object-fit: cover;
  object-position: top center;
  background-color: var(--grey-100);
}

.read-next-text{
  min-width: 0;
}

.read-next-title{
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: var(--google-link);
  margin-bottom: 4px;
}

.read-next-desc{
  display: -webkit-box;
  font-size: 12px;
  color: var(--meta);
  line-height: 1.4;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
