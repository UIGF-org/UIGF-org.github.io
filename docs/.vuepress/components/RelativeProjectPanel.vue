<template>
  <div class="relative-project-panel">
    <slot></slot>
  </div>
</template>

<style scoped lang="scss">
.relative-project-panel {
  columns: 16rem 2;
  gap: 1.2em;
  @media (max-width: 768px) {
    column-count: 1;
  }
}
</style>
