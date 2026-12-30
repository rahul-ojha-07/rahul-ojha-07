import { ref, shallowRef } from 'vue';

type BundledPortfolio = typeof import('@/assets/data.json');
export type Portfolio = Partial<Omit<BundledPortfolio, 'sectionVisibility'>> & {
  profile: BundledPortfolio['profile'];
  sectionVisibility?: Partial<BundledPortfolio['sectionVisibility']>;
};

async function loadPortfolioData(fallback?: Portfolio): Promise<Portfolio> {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}data.json`, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!data?.profile?.name) throw new Error('Missing portfolio profile');
    return data;
  } catch (error) {
    console.warn('Using bundled portfolio data:', error);
    return fallback ?? (await import('@/assets/data.json')).default;
  }
}

export function usePortfolioData(initialData?: Portfolio) {
  const portfolioData = shallowRef<Portfolio | undefined>(initialData);
  const isLoading = ref(!initialData);
  const loadError = ref('');

  async function fetchData() {
    // Keep the rendered page in place while checking for live data.json edits.
    isLoading.value = !portfolioData.value;
    loadError.value = '';
    try {
      portfolioData.value = await loadPortfolioData(portfolioData.value);
    } catch (error) {
      console.error('Failed to load portfolio data:', error);
      loadError.value = 'Error loading content. Please try again.';
    } finally {
      isLoading.value = false;
    }
  }

  return { portfolioData, isLoading, loadError, fetchData };
}
