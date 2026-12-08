<script setup lang="ts">
import {computed, ref} from "vue";
import {useRoute} from "vue-router";
import {findEntryById, getCategoryLabel, getEntryCategory} from "../utils/entries.ts";
import {getArticle, getReadingTime} from "../data/articles.ts";
import {getGalleryImages, getImageSize, getThumbImages} from "../data/gallery.ts";
import avatar from "../assets/images/profile.webp";
import Lightbox from "../components/Lightbox.vue";
import {fadeUpOnce} from "../composables/useMotionPresets.ts";

const route = useRoute();

const id = computed(() => route.params.id as string);
const entry = computed(() => findEntryById(id.value));
const article = computed(() => getArticle(id.value));
const externalLink = computed(() => /^https?:/.test(entry.value?.link ?? '') ? entry.value?.link : undefined);
const photos = computed(() => getGalleryImages(id.value));
const thumbs = computed(() => getThumbImages(id.value));
const hero = computed(() => photos.value[0]);
const filmstrip = computed(() => photos.value.slice(1));

const categoryLabel = computed(() => {
  const category = getEntryCategory(id.value);
  return category ? getCategoryLabel(category) : undefined;
});

const isAutomation = computed(() => getEntryCategory(id.value) === "automation");
const isProject = computed(() => getEntryCategory(id.value) === "projects");
const back = computed(() => isAutomation.value ? {to: '/automation', label: 'Back to Automation'} : isProject.value ? {to: '/projects', label: 'Back to Projects'} : {to: '/about', label: 'Back to About Me'});

const accentVar = computed(() => `var(--${article.value?.accent ?? "googleblue"})`);

const readingTime = computed(() => getReadingTime(id.value));

const headerMotion = fadeUpOnce(0, {durationMs: 320, riseYPx: 14});
const bodyMotion = fadeUpOnce(120, {durationMs: 320, riseYPx: 14});

const lightboxOpen = ref(false);
const lightboxIndex = ref(0);

// Inline figures in the body open the lightbox at their photo.
function onBodyActivate(event: Event) {
  const img = (event.target as HTMLElement).closest("figure img");
  const index = img ? photos.value.indexOf(img.getAttribute("src") ?? "") : -1;
  if (index < 0) return;
  event.preventDefault();
  openLightbox(index);
}

function openLightbox(index: number) {
  lightboxIndex.value = index;
  lightboxOpen.value = true;
}
</script>

<template>
  <article v-if="entry && article" class="article" :style="{'--accent': accentVar}">
    <RouterLink :to="back.to" class="back-link">
      <span class="back-arrow">&larr;</span> {{ back.label }}
    </RouterLink>

    <header class="article-header" v-motion="headerMotion">
      <h1 class="article-title">{{ entry.title }}</h1>
      <p class="article-subtitle">{{ entry.description }}</p>
      <div class="article-author">
        <img :src="avatar" alt="" class="author-avatar" width="44" height="44"/>
        <div class="author-text">
          <span class="author-name">Jiu Axl Tabilla</span>
          <span class="article-meta">
            <span v-if="entry.date">{{ entry.date }}</span>
            <span v-if="entry.date" class="meta-dot">&middot;</span>
            <span>{{ readingTime }} min read</span>
            <span v-if="categoryLabel" class="meta-dot">&middot;</span>
            <span v-if="categoryLabel">{{ categoryLabel }}</span>
          </span>
        </div>
      </div>
    </header>

    <div class="accent-rule"></div>

    <div v-if="article.youtubeId" class="article-video">
      <iframe
          :src="`https://www.youtube-nocookie.com/embed/${article.youtubeId}`"
          :title="`${entry.title}: video walkthrough`"
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
      ></iframe>
    </div>
    <img v-else-if="hero" :src="hero" :alt="article.alts?.[0] ?? entry.title" class="article-hero img-skeleton" :width="getImageSize(hero)?.width" :height="getImageSize(hero)?.height" fetchpriority="high" decoding="async" @click="openLightbox(0)"/>

    <div
        class="article-body"
        v-motion="bodyMotion"
        v-html="article.bodyHtml"
        @click="onBodyActivate"
        @keydown.enter="onBodyActivate"
        @keydown.space="onBodyActivate"
    ></div>

    <p v-if="article.app" class="visit-link">
      <a :href="article.app.url" target="_blank" rel="noopener noreferrer">Visit {{ article.app.name }}<span class="sr-only"> (opens in a new tab)</span> &nearr;</a>
    </p>

    <div v-if="filmstrip.length && !article.youtubeId" class="filmstrip-section">
      <p class="filmstrip-title">In photos</p>
      <div class="filmstrip">
        <img
            v-for="(src, index) in filmstrip"
            :key="src"
            :src="thumbs[index + 1] ?? src"
            class="filmstrip-photo img-skeleton"
            :width="getImageSize(thumbs[index + 1] ?? src)?.width"
            :height="getImageSize(thumbs[index + 1] ?? src)?.height"
            loading="lazy"
            decoding="async"
            :alt="article.alts?.[index + 1] ?? `${entry.title} - photo ${index + 2}`"
            role="button"
            tabindex="0"
            v-reveal="index"
            @click="openLightbox(index + 1)"
            @keydown.enter="openLightbox(index + 1)"
            @keydown.space.prevent="openLightbox(index + 1)"
        />
      </div>
    </div>

    <Lightbox
        v-model="lightboxOpen"
        :images="photos"
        :thumbs="thumbs"
        :start-index="lightboxIndex"
        :item="entry"
    />
  </article>
  <div v-else class="article-not-found">
    <h1 class="not-found-title">No write-up for this one</h1>
    <p v-if="externalLink" class="mb-3">
      <strong>{{ entry?.title }}</strong> lives on its original post instead.
      <a :href="externalLink" target="_blank" rel="noopener noreferrer">Open the original post<span class="sr-only"> (opens in a new tab)</span></a>.
    </p>
    <p v-else class="mb-3">That article does not exist.</p>
    <p class="mb-3">Back to <RouterLink to="/about">About Me</RouterLink> or <RouterLink to="/all">everything</RouterLink>.</p>
  </div>
</template>

<style scoped>
.article{
  max-width: 680px;
  margin: 0 auto;
  padding-bottom: 40px;
}

.back-link{
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 28px;
  font-size: 14px;
  font-weight: 500;
  color: var(--meta);
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-out-quart);
}

.back-arrow{
  transition: transform var(--duration-fast) var(--ease-out-quart);
}

.back-link:hover{
  color: var(--ink);
}

.back-link:hover .back-arrow{
  transform: translateX(-3px);
}

.article-title{
  font-family: 'Literata', Georgia, serif !important;
  font-weight: 600;
  font-size: clamp(2rem, 1.6rem + 1.6vw, 2.75rem);
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin-bottom: 16px;
  text-wrap: balance;
}

.article-subtitle{
  font-family: 'Literata', Georgia, serif !important;
  font-size: 20px;
  line-height: 1.5;
  color: var(--meta);
  margin-bottom: 24px;
  text-wrap: pretty;
}

.article-author{
  display: flex;
  align-items: center;
  gap: 12px;
}

.author-avatar{
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
}

.author-text{
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.author-name{
  font-size: 15px;
  font-weight: 600;
  color: var(--ink);
}

.article-meta{
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--meta);
}

.meta-dot{
  color: var(--grey-400);
}

.accent-rule{
  height: 3px;
  width: 56px;
  border-radius: 2px;
  background-color: var(--accent);
  margin: 24px 0 32px;
}

.article-hero{
  width: 100%;
  height: auto;
  min-height: 220px; /* hold the space while the hero loads */
  max-height: 420px;
  object-fit: cover;
  border-radius: 16px;
  border: 1px solid var(--grey-300);
  cursor: pointer;
  margin-bottom: 36px;
  display: block;
}

.article-video{
  position: relative;
  aspect-ratio: 16 / 9;
  margin-bottom: 36px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--grey-300);
  background-color: var(--grey-300);
}

.article-video iframe{
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.visit-link{
  margin: 28px 0 0;
  font-size: 17px;
  font-weight: 500;
}

.visit-link a{
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.article-body :deep(*){
  font-family: 'Literata', Georgia, serif !important;
}

.article-body :deep(figure){
  margin: 28px 0 32px;
}

.article-body :deep(figure img){
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px;
  border: 1px solid var(--grey-300);
  cursor: zoom-in;
}

.article-body :deep(figure img:focus-visible){
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.article-body :deep(figcaption){
  margin-top: 10px;
  font-size: 14px;
  line-height: 1.4;
  text-align: center;
  color: var(--meta);
}

.article-body :deep(p){
  font-size: 19px;
  line-height: 1.7;
  color: var(--ink);
  margin-bottom: 20px;
  text-wrap: pretty;
}

.article-body :deep(h2){
  font-family: 'Literata', Georgia, serif !important;
  font-weight: 600;
  font-size: 26px;
  line-height: 1.3;
  color: var(--ink);
  margin: 40px 0 16px;
  text-wrap: balance;
}

.article-body :deep(em){
  color: var(--meta);
}

.filmstrip-section{
  margin-top: 44px;
  padding-top: 32px;
  border-top: 1px solid var(--grey-300);
}

.filmstrip-title{
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
  margin-bottom: 14px;
}

.filmstrip{
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.filmstrip-photo{
  height: 140px;
  width: auto;
  min-width: 200px;
  flex-shrink: 0;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid var(--grey-300);
  cursor: pointer;
  transition: opacity var(--duration-fast) var(--ease-out-quart);
}

.filmstrip-photo:hover{
  opacity: 0.85;
}

.not-found-title{
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 8px;
}

.article-not-found{
  max-width: 680px;
  margin: 0 auto;
}

@media (max-width: 600px){
  .article-title{
    font-size: clamp(1.75rem, 1.4rem + 2vw, 2.25rem);
  }
}
</style>
