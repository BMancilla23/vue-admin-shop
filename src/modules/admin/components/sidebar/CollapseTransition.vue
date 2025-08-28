<script setup lang="ts">
interface Props {
  /* Duración de la transición en ms */
  duration?: number;
}

const props = withDefaults(defineProps<Props>(), {
  duration: 300,
});

/**
 *Enter: altura 0 -> altura real
 *  */

const onEnter = (el: Element) => {
  const node = el as HTMLElement;
  node.style.transition = `height ${props.duration}ms ease`;
  node.style.overflow = 'hidden';

  node.style.height = '0px';
  // Fuerza reflow
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  node.offsetHeight;
  node.style.height = `${node.scrollHeight}px`;
};

/**
 * Leave: altura real -> 0
 */
const onLeave = (el: Element) => {
  const node = el as HTMLElement;
  node.style.transition = `height ${props.duration}ms ease`;
  node.style.overflow = 'hidden';

  node.style.height = `${node.scrollHeight}px`;
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  node.offsetHeight;
  node.style.height = '0px';
};

/**
 * Limpia estilos al terminar transición
 */
const resetHeight = (el: Element) => {
  const node = el as HTMLElement;
  node.style.height = 'auto';
  node.style.overflow = '';
  node.style.transition = '';
};
</script>

<template>
  <Transition
    @enter="onEnter"
    @after-enter="resetHeight"
    @before-leave="onLeave"
    @after-leave="resetHeight"
  >
    <slot />
  </Transition>
</template>
