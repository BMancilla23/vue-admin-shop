<template>
  <form
    class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-white rounded-lg shadow"
    @submit="onSubmit"
  >
    <!-- Columna izquierda: inputs -->
    <div class="space-y-6 lg:col-span-2">
      <!-- Título y Slug -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Título</label>
          <input v-bind="titleAttrs" v-model="title" type="text" class="input" />
          <span class="error">{{ errors.title }}</span>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Slug</label>
          <input v-bind="slugAttrs" v-model="slug" type="text" class="input" />
          <span class="error">{{ errors.slug }}</span>
        </div>
      </div>

      <!-- Descripción -->
      <div>
        <label class="block text-sm font-medium text-gray-700">Descripción</label>
        <textarea v-bind="descriptionAttrs" v-model="description" rows="4" class="input"></textarea>
        <span class="error">{{ errors.description }}</span>
      </div>

      <!-- Inputs cortos (precio, stock, género) -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Precio</label>
          <input v-bind="priceAttrs" v-model.number="price" type="text" class="input" />
          <span class="error">{{ errors.price }}</span>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Stock</label>
          <input v-bind="stockAttrs" v-model.number="stock" type="text" class="input" />
          <span class="error">{{ errors.stock }}</span>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Género</label>
          <select v-bind="genderAttrs" v-model="gender" class="input">
            <option value="">Seleccione...</option>
            <option value="men">Hombre</option>
            <option value="women">Mujer</option>
            <option value="kid">Niño</option>
            <option value="unisex">Unisex</option>
          </select>
          <span class="error">{{ errors.gender }}</span>
        </div>
      </div>

      <!-- Tallas -->
      <div>
        <label class="block text-sm font-medium text-gray-700">Tallas</label>
        <div class="flex flex-wrap gap-2 mt-2">
          <button
            v-for="size in allSizes"
            :key="size"
            @click="toggleSize(size)"
            type="button"
            :class="sizeButtonClass(size)"
          >
            {{ size }}
          </button>
        </div>
        <span class="error">{{ errors.sizes }}</span>
      </div>
    </div>

    <!-- Columna derecha: imágenes -->
    <div class="space-y-4">
      <label class="block text-sm font-medium text-gray-700">Imágenes</label>

      <!-- Dropzone -->
      <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500">
        Arrastra y suelta imágenes aquí
      </div>

      <!-- Previsualización -->
      <div class="grid grid-cols-2 gap-2">
        <!-- <div
          v-for="(img, index) in [
            'https://via.placeholder.com/150',
            'https://via.placeholder.com/150',
          ]"
          :key="index"
          class="relative"
        >
          <img :src="img" class="w-full h-auto rounded" />
          <button
            type="button"
            class="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full text-xs"
          >
            ✕
          </button> -->

        <div class="relative" v-for="imageField in imagesField" :key="imageField.value">
          <img :src="imageField.value" class="w-full h-auto rounded" :alt="title" />
        </div>
        <!--    </div> -->
      </div>
    </div>

    <div class="col-span-1 md:col-span-3 flex justify-end">
      <!--  <button type="submit" :disabled="isPending" class="button-primary">Guardar</button> -->

      <UiButton :disabled="isPending">
        <template #icon-left>
          <v-icon v-if="isPending" name="ri-loader-4-line" class="animate-spin mr-2" />
        </template>
        Guardar Producto
      </UiButton>
    </div>
  </form>

  <div class="grid grid-cols-2 mt-2 debug-json">
    <pre class="bg-blue-200 p-2">
      {{ JSON.stringify(values, null, 2) }}
    </pre>
    <pre class="bg-red-200 p-2">
      {{ JSON.stringify(errors, null, 2) }}
    </pre>

    <pre class="bg-green-200 p-2 col-span-2">
      {{ JSON.stringify(meta, null, 2) }}
    </pre>
  </div>
</template>

<style scoped>
@reference '@/assets/main.css';

.input {
  @apply w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2;
}
.error {
  @apply text-sm text-red-500;
}
/* :deep(pre)
     En <style scoped> de Vue, los selectores se aíslan para que los estilos
     no "ensucien" otros componentes. Pero eso rompe cuando quieres dar
     estilo a algo que está dentro de un slot o un subcomponente.
     :deep() desactiva ese aislamiento para el selector que pongas dentro.

     En este caso:
     - .debug-json → el contenedor padre
     - :deep(pre)  → selecciona todos los <pre> hijos, aunque provengan
                     de otros componentes.
     Así no tienes que ir a cada <pre> y ponerle la clase manualmente.
  */
.debug-json :deep(pre) {
  /* Explicación:
     - min-w-0 / max-w-full → evita desbordes
     - whitespace-pre-wrap → respeta saltos de línea y permite cortar texto
     - break-words → corta palabras largas sin espacio */
  @apply w-full min-w-0 max-w-full whitespace-pre-wrap break-words;
}

.button-primary {
  @apply px-6 py-2 rounded-md shadow
         bg-indigo-600 text-white hover:bg-indigo-500
         disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none;
}
</style>

<script src="./ProductView.ts" lang="ts"></script>
