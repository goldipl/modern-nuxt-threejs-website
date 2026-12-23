<script setup lang="ts">
import { profile } from '~/data/content'

const c = useContent()
const scrollTo = useScrollTo()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <a href="#top" class="footer-brand" @click.prevent="scrollTo(0)">© {{ profile.brand }}</a>
      <span class="footer-copy">© {{ year }} {{ profile.firstName }} {{ profile.lastName }}. {{ c.footer.rights }}</span>
      <span class="footer-built">{{ c.footer.built }}</span>
      <button type="button" class="footer-top" @click="scrollTo(0)">
        <span class="roll"><span>{{ c.footer.top }} ↑</span><span aria-hidden="true">{{ c.footer.top }} ↑</span></span>
      </button>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--ink);
  border-top: 1px solid var(--line);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 32px;
  padding-block: 28px;
  font-size: 13px;
  color: var(--muted);
}

.footer-brand {
  color: #fff;
  font-weight: 500;
}

.footer-top {
  color: #fff;
  font-size: 13px;
}

@media (max-width: 720px) {
  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
