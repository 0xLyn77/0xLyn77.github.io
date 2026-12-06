<script setup lang="ts">
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import { data as works } from "../data/works.data";
import { data as about } from "../data/about.data";

const { frontmatter } = useData();

const featuredWorks = computed(() => works.slice(0, 6));

const hasAboutContent = computed(
  () => about.intro.length > 0 || about.sections.length > 0,
);

function isExternal(href?: string): boolean {
  return Boolean(href && /^https?:\/\//i.test(href));
}

function resolveHref(href?: string): string {
  if (!href) return "#";
  return href.startsWith("/") ? withBase(href) : href;
}
</script>

<template>
  <div class="ed-home">
    <section class="ed-intro ed-wrap">
      <h1>
        {{ frontmatter.heroLead ?? "山高万仞，"
        }}<em>{{ frontmatter.heroAccent ?? "只登一步。" }}</em
        >{{ frontmatter.heroSuffix ?? "" }}
      </h1>
      <p>
        {{ frontmatter.heroSub ?? "这里是 0xLyn77，欢迎拜访。" }}
      </p>
    </section>

    <section class="ed-sec" id="works">
      <div class="ed-wrap">
        <div class="ed-sec-head">
          <h2>作品</h2>
          <a :href="withBase('/works/')">全部作品</a>
        </div>
        <ul class="ed-works">
          <li v-for="w in featuredWorks" :key="w.url">
            <a :href="withBase(w.url)">
              <h3>{{ w.title }}</h3>
              <p>{{ w.summary }}</p>
              <time>{{ w.date }}</time>
            </a>
          </li>
        </ul>
      </div>
    </section>

    <section v-if="hasAboutContent" class="ed-sec" id="about">
      <div class="ed-wrap ed-about">
        <div class="ed-about-head">
          <h2>{{ about.title }}</h2>
        </div>

        <div class="ed-about-body">
          <div v-if="about.intro.length" class="ed-about-intro">
            <p v-for="(para, i) in about.intro" :key="i">
              <template v-for="(tok, j) in para" :key="j">
                <a
                  v-if="tok.type === 'link'"
                  :href="resolveHref(tok.href)"
                  :target="isExternal(tok.href) ? '_blank' : undefined"
                  :rel="isExternal(tok.href) ? 'noreferrer' : undefined"
                  >{{ tok.text }}</a
                >
                <strong v-else-if="tok.type === 'strong'">{{
                  tok.text
                }}</strong>
                <code v-else-if="tok.type === 'code'">{{ tok.text }}</code>
                <template v-else>{{ tok.text }}</template>
              </template>
            </p>
          </div>

          <div
            v-for="(sec, idx) in about.sections"
            :key="idx"
            class="ed-about-group"
          >
            <h3 v-if="sec.heading">{{ sec.heading }}</h3>

            <p
              v-for="(para, pIdx) in sec.paragraphs"
              :key="`p-${pIdx}`"
              class="ed-about-para"
            >
              <template v-for="(tok, j) in para" :key="j">
                <a
                  v-if="tok.type === 'link'"
                  :href="resolveHref(tok.href)"
                  :target="isExternal(tok.href) ? '_blank' : undefined"
                  :rel="isExternal(tok.href) ? 'noreferrer' : undefined"
                  >{{ tok.text }}</a
                >
                <strong v-else-if="tok.type === 'strong'">{{
                  tok.text
                }}</strong>
                <code v-else-if="tok.type === 'code'">{{ tok.text }}</code>
                <template v-else>{{ tok.text }}</template>
              </template>
            </p>

            <ul v-if="sec.items.length" class="ed-about-list">
              <li v-for="(item, lIdx) in sec.items" :key="`i-${lIdx}`">
                <template v-for="(tok, j) in item" :key="j">
                  <a
                    v-if="tok.type === 'link'"
                    :href="resolveHref(tok.href)"
                    :target="isExternal(tok.href) ? '_blank' : undefined"
                    :rel="isExternal(tok.href) ? 'noreferrer' : undefined"
                    >{{ tok.text }}</a
                  >
                  <strong v-else-if="tok.type === 'strong'">{{
                    tok.text
                  }}</strong>
                  <code v-else-if="tok.type === 'code'">{{ tok.text }}</code>
                  <template v-else>{{ tok.text }}</template>
                </template>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ed-home {
  --ed-rail: clamp(200px, 28%, 340px);
  --ed-gap: clamp(24px, 4vw, 48px);
  color: var(--ed-ink);
}

.ed-intro {
  padding: clamp(56px, 8.5vw, 108px) 0 clamp(44px, 6vw, 76px);
}

.ed-intro h1 {
  font-family: var(--ed-serif);
  font-weight: 400;
  font-size: clamp(2.25rem, 6.8vw, 6.25rem);
  line-height: 1.06;
  letter-spacing: -0.035em;
  max-width: 11em;
  margin: 0;
  color: var(--ed-ink);
  text-wrap: balance;
}

.ed-intro h1 em {
  font-style: italic;
  color: var(--ed-accent);
}

.ed-intro p {
  margin: 28px 0 0;
  max-width: 46ch;
  color: var(--ed-muted);
  font-size: var(--ed-text-body);
  line-height: 1.65;
}

.ed-sec {
  padding: clamp(44px, 6vw, 84px) 0;
  border-top: 1px solid var(--ed-line);
  scroll-margin-top: 72px;
}

.ed-sec:last-child {
  padding-bottom: clamp(56px, 7vw, 96px);
}

.ed-sec-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 36px;
  gap: 24px;
}

h2 {
  font-family: var(--ed-serif);
  font-weight: 400;
  font-size: var(--ed-text-heading);
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 0;
  color: var(--ed-ink);
}

.ed-sec-head a {
  display: inline-block;
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
  text-decoration: none;
  border-bottom: 1px solid var(--ed-line);
  padding-bottom: 2px;
  transition:
    color 160ms var(--ed-ease),
    border-color 160ms var(--ed-ease);
}

.ed-sec-head a:hover {
  color: var(--ed-accent);
  border-color: var(--ed-accent);
}

.ed-works {
  list-style: none;
  margin: 0;
  padding: 0;
}

.ed-works li a {
  display: grid;
  grid-template-columns: var(--ed-rail) minmax(0, 1fr) auto;
  column-gap: var(--ed-gap);
  row-gap: 8px;
  align-items: baseline;
  padding: 28px 0;
  border-bottom: 1px solid var(--ed-line);
  color: inherit;
  text-decoration: none;
  transition:
    padding-left 220ms var(--ed-ease),
    color 160ms var(--ed-ease);
}

.ed-works li:first-child a {
  border-top: 1px solid var(--ed-line);
}

.ed-works li a:hover {
  padding-left: 16px;
  color: var(--ed-accent);
}

.ed-works h3 {
  font-family: var(--ed-serif);
  font-weight: 400;
  font-size: var(--ed-text-heading);
  line-height: 1.12;
  letter-spacing: -0.02em;
  margin: 0;
}

.ed-works p {
  margin: 0;
  color: var(--ed-muted);
  font-size: var(--ed-text-body);
  max-width: 52ch;
}

.ed-works time {
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.ed-about {
  display: grid;
  grid-template-columns: var(--ed-rail) minmax(0, 1fr);
  column-gap: var(--ed-gap);
  row-gap: 24px;
  align-items: start;
}

.ed-about-body {
  padding-top: 10px;
  min-width: 0;
}

.ed-about-intro p,
.ed-about-para {
  max-width: 56ch;
  font-size: var(--ed-text-body);
  line-height: 1.75;
  color: var(--ed-ink);
  margin: 0;
}

.ed-about-intro p + p,
.ed-about-para + .ed-about-para {
  margin-top: 14px;
}

.ed-about-group {
  margin-top: 36px;
}

.ed-about-group:first-child {
  margin-top: 0;
}

.ed-about-group h3 {
  font-family: var(--ed-sans);
  font-weight: 500;
  font-size: var(--ed-text-sm);
  line-height: 1.4;
  color: var(--ed-muted);
  margin: 0 0 12px;
}

.ed-about-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.ed-about-para + .ed-about-list {
  margin-top: 16px;
}

.ed-about-list li {
  padding: 16px 0;
  border-bottom: 1px solid var(--ed-line);
  font-size: var(--ed-text-body);
  line-height: 1.6;
  color: var(--ed-ink);
}

.ed-about-list li:first-child {
  border-top: 1px solid var(--ed-line);
}

.ed-about-body a {
  color: var(--ed-accent);
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-color: color-mix(in srgb, var(--ed-accent) 35%, transparent);
  transition: text-decoration-color 160ms var(--ed-ease);
}

.ed-about-body a:hover {
  text-decoration-color: var(--ed-accent);
}

.ed-about-body strong {
  font-weight: 500;
  color: var(--ed-ink);
}

.ed-about-body code {
  font-size: var(--ed-text-sm);
  padding: 2px 6px;
  border-radius: 4px;
  background-color: var(--ed-surface);
}

@media (max-width: 760px) {
  .ed-works li a {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .ed-works li a:hover {
    padding-left: 0;
  }

  .ed-about {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 20px;
  }

  .ed-about-body {
    padding-top: 0;
  }

  .ed-about-group {
    margin-top: 28px;
  }
}
</style>
