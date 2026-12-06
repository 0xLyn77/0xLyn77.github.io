<template>
  <footer class="ed-footer">
    <div class="ed-wrap ed-footer-inner">
      <span>© 2026 Lyn · 用 VitePress 构建</span>
      <a href="https://github.com/0xLyn77" target="_blank" rel="noreferrer">
        github.com/0xLyn77
      </a>
    </div>
  </footer>
</template>

<style scoped>
.ed-footer {
  border-top: 1px solid var(--ed-line);
  padding: 36px 0 52px;
  color: var(--ed-muted);
  font-size: var(--ed-text-sm);
  background-color: var(--ed-bg);
}

.ed-footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.ed-footer a {
  color: var(--ed-muted);
  text-decoration: none;
  transition: color 160ms var(--ed-ease);
}

.ed-footer a:hover {
  color: var(--ed-accent);
}
</style>
