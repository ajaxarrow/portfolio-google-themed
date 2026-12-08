<script setup lang="ts">
import ResultHeader from "../components/ResultHeader.vue";
import {about} from "../data/about.ts";
import SearchLinkItem from "../components/SearchLinkItem.vue";
import {aboutQuestions} from "../data/questions.ts";
import AccordionItem from "../components/AccordionItem.vue";
import {isVisible} from "../utils/entries.ts";
import SideProfile from "../components/SideProfile.vue";
import {useScreenStore} from "../stores/screenSizeStore.ts";

const {isMobile, isSmall} = useScreenStore();

const visibleAbout = about.filter(isVisible)
const aboutItems = [...visibleAbout]
const aboutData = [...visibleAbout]

</script>

<template>
  <div>
    <h1 class="sr-only">Jiu Axl Ramos Tabilla: Full-Stack Software Engineer in Bukidnon, Philippines</h1>
    <SideProfile v-if="isMobile || isSmall" compact />
    <ResultHeader :results="visibleAbout.length"/>
    <div class="mt-5">
      <SearchLinkItem
          v-for="(link, index) in aboutData.slice(0, 2)"
          :key="link.id"
          :searchItem="link"
          :index="index"
      />
      <div class="mb-7">
        <p class="text-suggestion mb-3">People Also Ask</p>
        <VDivider class="mb-3"/>
        <AccordionItem
            v-for="item in aboutQuestions"
            :key="item.question"
            :item="item"
        />
      </div>
      <SearchLinkItem
          v-for="(link, index) in aboutItems.slice(2)"
          :key="link.id"
          :searchItem="link"
          :index="index"
      />
      <section class="mb-7" aria-labelledby="hire-heading">
        <h2 id="hire-heading" class="text-suggestion mb-3">Hire a full-stack developer in the Philippines</h2>
        <VDivider class="mb-3"/>
        <p class="hire-text">I am open to freelance projects and to remote full-time roles. I am based in Bukidnon, Mindanao, near Cagayan de Oro, on UTC+8, and I already work with a team in Canada.</p>
        <p class="hire-text">Backends in Django and Python, or Laravel and PHP, like <RouterLink to="/article/straightline">StraightLine</RouterLink>. Frontends in Vue.js, Next.js and React, like <RouterLink to="/article/techrepnetwork">TechRepNetwork</RouterLink>. Flutter mobile apps, like <RouterLink to="/article/visage">Visage</RouterLink>.</p>
        <p class="hire-text">I also build n8n and AI workflow automations, such as <RouterLink to="/article/document-expiration-monitoring">Document Expiration Monitoring</RouterLink>, and Twilio SMS and calling integrations. For the sites I build I do technical SEO, as on <RouterLink to="/article/socbridge">SocBridge</RouterLink> and TechRepNetwork. It is a secondary skill, not my specialty.</p>
        <p class="hire-text">Have a project? <RouterLink to="/contact">Get in touch</RouterLink>.</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.sr-only{
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.text-suggestion{
  font-weight: 500;
  font-size: 20px;
}

.hire-text{
  margin-bottom: 12px;
  line-height: 1.6;
}

.hire-text a{
  color: var(--googleblue);
  text-decoration: underline;
}
</style>