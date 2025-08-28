export function useScroll() {
  const scrollToTop = (smoth = true) => {
    window.scrollTo({ top: 0, behavior: smoth ? 'smooth' : 'auto' });
  };

  const scrollTo = (y: number, smooth: true) => {
    window.scrollTo({ top: y, behavior: smooth ? 'smooth' : 'auto' });
  };

  return {
    scrollToTop,
    scrollTo,
  };
}
