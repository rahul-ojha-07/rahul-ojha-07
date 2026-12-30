import { ref, shallowRef } from 'vue';

type BundledPortfolio = typeof import('@/assets/data.json');
type Portfolio = Omit<BundledPortfolio, 'sectionVisibility'> & {
  sectionVisibility?: Partial<BundledPortfolio['sectionVisibility']>;
};

async function loadPortfolioData(): Promise<Portfolio> {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}data.json`, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn('Using bundled portfolio data:', error);
    return (await import('@/assets/data.json')).default;
  }
}

export function usePortfolioData() {
  const portfolioData = shallowRef<Portfolio | null>(null);
  const isLoading = ref(true);
  const loadError = ref('');

  async function fetchData() {
    isLoading.value = true;
    loadError.value = '';
    try {
      portfolioData.value = await loadPortfolioData();
    } catch (error) {
      console.error('Failed to load portfolio data:', error);
      loadError.value = 'Error loading content. Please try again.';
    } finally {
      isLoading.value = false;
    }
  }

  return { portfolioData, isLoading, loadError, fetchData };
}
