<script setup lang="ts">
import type { Support } from "./projects";

defineProps<{ version: Support }>();

const colors: Record<string, string> = {
  white: "#abb2bf",
  red: "#de6a73",
  purple: "#c678dd",
  blue: "#61afef",
  green: "#98c379",
  orange: "#d19a66",
};
</script>

<template>
  <div class="proj-game-badge" :style="{ backgroundColor: colors[version.color] }">
    <span>{{ version.label }}</span>
    <div class="proj-games">
      <div v-for="game in version.allGames" :key="game" class="proj-game">
        <div v-if="!version.games.includes(game)" class="proj-game-lock" />
        <img :alt="game" :src="'/games/' + game + '.webp'" />
      </div>
    </div>
  </div>
</template>

<style lang="css" scoped>
.proj-game-badge {
  background-color: var(--vp-c-accent);
  display: flex;
  font-size: 12px;
  height: 28px;
  color: white;
  padding: 2px 6px;
  font-weight: bold;
  align-items: center;
  justify-content: space-between;
  border-radius: 15px;
  column-gap: 1em;
}

.proj-games {
  display: flex;
  gap: 4px;
}

.proj-game {
  display: flex;
  align-items: center;
  gap: 4px;

  img {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    cursor: initial !important;
    pointer-events: none;
  }
}

.proj-game-lock {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: rgb(0 0 0 / 50%);
}
</style>
