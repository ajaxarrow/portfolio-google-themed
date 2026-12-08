<script setup lang="ts">
import ResultHeader from "../components/ResultHeader.vue";
import SearchLinkItem from "../components/SearchLinkItem.vue";
import {automations} from "../data/automations.ts";
import {isVisible} from "../utils/entries.ts";

const allAutomations = automations.filter(isVisible);
</script>

<template>
  <div>
    <ResultHeader :results="allAutomations.length"/>
    <div class="mt-5">
      <SearchLinkItem
          v-for="(link, index) in allAutomations"
          :key="link.id"
          :searchItem="link"
          :index="index"
      />
    </div>
  </div>
</template>

<style scoped>

</style>