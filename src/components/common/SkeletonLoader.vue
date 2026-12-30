<template>
  <div class="skeleton-container">
    <div class="skeleton-hero">
      <div class="skeleton-avatar skeleton"></div>
      <div class="skeleton-line title skeleton"></div>
      <div class="skeleton-line subtitle skeleton"></div>
      <div class="skeleton-line text skeleton"></div>
      <div class="skeleton-buttons">
        <div class="skeleton-btn skeleton"></div>
        <div class="skeleton-btn skeleton"></div>
      </div>
    </div>

    <div class="skeleton-grid">
      <div v-for="i in 3" :key="i" class="skeleton-card">
        <div class="skeleton-card-img skeleton"></div>
        <div class="skeleton-line skeleton" style="width: 70%;"></div>
        <div class="skeleton-line skeleton" style="width: 90%;"></div>
        <div class="skeleton-line skeleton" style="width: 40%;"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SkeletonLoader'
};
</script>

<style scoped lang="scss">
.skeleton-container {
  min-height: 80vh;
  padding: 6rem 2rem 4rem;
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4rem;
}

.skeleton-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  width: 100%;
  max-width: 650px;
}

.skeleton-avatar {
  width: 160px;
  height: 160px;
  border-radius: var(--radius-full);
}

.skeleton-line {
  height: 1.25rem;
  width: 100%;
  border-radius: var(--radius-sm);

  &.title {
    height: 2.75rem;
    width: 60%;
  }

  &.subtitle {
    height: 1.75rem;
    width: 45%;
  }

  &.text {
    height: 3.5rem;
    width: 85%;
  }
}

.skeleton-buttons {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.skeleton-btn {
  width: 130px;
  height: 44px;
  border-radius: var(--radius-md);
}

.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  width: 100%;
}

.skeleton-card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.skeleton-card-img {
  width: 100%;
  height: 160px;
  border-radius: var(--radius-md);
}
</style>
