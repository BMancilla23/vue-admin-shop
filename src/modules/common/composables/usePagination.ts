import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

export function usePagination() {
  const route = useRoute();
  const router = useRouter();

  // Computed reactivo de la página actual
  const page = computed(() => Number(route.query.page ?? 1));

  const isFirstPage = computed(() => page.value === 1);

  // Actions
  const goToPage = (newPage: number) => {
    router.replace({ query: { ...route.query, page: newPage } });
  };

  const nextPage = () => goToPage(page.value + 1);
  const prevPage = () => {
    if (page.value > 1) goToPage(page.value - 1);
  };

  return {
    page,
    isFirstPage,
    nextPage,
    prevPage,
    goToPage,
  };
}
