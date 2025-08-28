import CustomInput from '@/modules/common/components/CustomInput.vue';
import CustomTextarea from '@/modules/common/components/CustomTextarea.vue';
import UiButton from '@/modules/common/components/ui/UiButton.vue';
import { createUpdateProductAction, getProductById } from '@/modules/products/actions';
import type { Product } from '@/modules/products/interfaces/product.interface';
import { useMutation, useQuery } from '@tanstack/vue-query';
import { useFieldArray, useForm } from 'vee-validate';
import { computed } from 'vue';
import { defineComponent, watch } from 'vue';
import { useRouter } from 'vue-router';
import { toast } from 'vue-sonner';
import { array, number, object, string } from 'yup';

/* function isValidId(id: string) {
  // Ejemplo: MongoID de 24 hex chars
  return /^[a-f\d]{24}$/i.test(id);
} */

const ALLOWED_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const validationSchema = object({
  title: string().required(),
  slug: string().required(),
  description: string().required(),
  /*  stock: string()
    .matches(/^\d+$/, 'Debe contener solo números')
    .transform((v) => (v ? Number(v) : undefined))
    .typeError('Debe ser un número')
    .min(1, 'Debe ser mayor que 0')
    .required('El stock es obligatorio'),

  price: string()
    .matches(/^\d+(\.\d{1,2})?$/, 'Debe ser un número válido con máximo 2 decimales')
    .transform((v) => (v ? Number(v) : undefined))
    .typeError('Debe ser numérico')
    .min(0.01, 'Debe ser mayor que 0')
    .required('El precio es obligatorio'), */
  price: number().min(0.01).required(),
  stock: number().integer().min(1).required(),
  gender: string().required().oneOf(['men', 'women', 'kid', 'unisex']),
  // --- VALIDACIÓN DE TALLAS (sencilla) ---
  // Espera un array de strings: ['M','L']
  sizes: array()
    .of(string().oneOf(ALLOWED_SIZES))
    .ensure()
    .min(1)
    .test('unique-sizes', 'Formato inválido', (arr) => {
      if (!Array.isArray(arr)) return false;

      // Yup garantiza que aquí solo habrá strings o undefined
      const vals = arr.filter((v): v is string => typeof v === 'string' && v.trim() !== '');

      const unique = new Set(vals);
      return (
        vals.length > 0 &&
        unique.size === vals.length &&
        vals.every((s) => ALLOWED_SIZES.includes(s))
      );
    }),
});

export default defineComponent({
  components: {
    CustomInput,
    CustomTextarea,
    UiButton,
  },

  props: {
    id: {
      type: String,
      required: true,
    },
  },

  setup(props) {
    // console.log('Hola Mundo');

    const router = useRouter();

    /*    // Validación temprana
    if (!isValidId(props.id)) {
      router.replace('/admin/products');
      return {};
    } */

    console.log({ props });

    const {
      data: product,
      isError,
      isLoading,
    } = useQuery({
      queryKey: ['product', props.id],
      queryFn: () => getProductById(props.id),
    });

    const {
      mutate,
      isPending,
      isSuccess: isUpdateSuccess,
      data: updatedProduct,
    } = useMutation({
      mutationFn: createUpdateProductAction,
    });

    /*  watchEffect(() => {
      if (isError.value && !isLoading.value) {
        router.replace('/admin/products');
      }
    }); */

    /*   watch(isError, (err) => {
      if (err) router.replace('/admin/products');
    }); */

    type ProductForm = Omit<Product, 'user'>;

    const { values, defineField, errors, handleSubmit, resetForm, meta } = useForm<ProductForm>({
      validationSchema,
      /*   validateOnMount: false, */
      initialValues: {
        sizes: [], // o cualquier otro campo inicial vacío válido
        title: '',
        slug: '',
        description: '',
        price: 0,
        stock: 0,
        gender: '',
        images: [],
      },
    });

    const [title, titleAttrs] = defineField('title');
    const [slug, slugAttrs] = defineField('slug');
    const [description, descriptionAttrs] = defineField('description');
    const [price, priceAttrs] = defineField('price');
    const [stock, stockAttrs] = defineField('stock');
    const [gender, genderAttrs] = defineField('gender');

    const {
      fields: sizesField,
      remove: removeSize,
      push: pushSize,
    } = useFieldArray<string>('sizes');
    const { fields: imagesField } = useFieldArray<string>('images');

    const onSubmit = handleSubmit(async (values) => {
      // console.log({ value });
      mutate(values);
    });

    const toggleSize = (size: string) => {
      const currentSizes = sizesField.value.map((s) => s.value);
      const hasSize = currentSizes.includes(size);

      if (hasSize) {
        removeSize(currentSizes.indexOf(size));
      } else {
        pushSize(size);
      }
    };

    const isSizeSelected = (size: string) => sizesField.value.some((s) => s.value === size);

    const sizeButtonClass = computed(() => {
      return (size: string) => [
        'px-3 py-1 rounded border text-sm',
        isSizeSelected(size) ? 'bg-indigo-500 text-white' : 'hover:bg-gray-100',
      ];
    });

    // Redirigir si hay error y no está cargando
    watch(isError, (errorValue) => {
      if (errorValue && !isLoading.value) {
        router.replace('/admin/products');
      }
    });

    watch(
      product,
      () => {
        if (!product) return;

        resetForm({
          values: product.value,
        });
      },
      {
        deep: true, // Pediente de las properties internas (objetos aniados)
        immediate: true, // La cargue instaneamente si existe en cache (Se disparé pronto sea construido)
      },
    );

    watch(isUpdateSuccess, (value) => {
      /* console.log({
        isUpdateSuccess: isUpdateSuccess.value,
      }); */

      if (!value) return;

      toast.success('Producto actualizado correctamente');

      // TODO: Redirección cuando se crea

      resetForm({
        values: updatedProduct.value,
      });
    });

    return {
      // Properties
      values,
      errors,
      meta,
      sizeButtonClass,
      isPending,

      title,
      titleAttrs,
      slug,
      slugAttrs,
      description,
      descriptionAttrs,
      price,
      priceAttrs,
      stock,
      stockAttrs,
      gender,
      genderAttrs,
      imagesField,
      // Getters
      allSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      // Actions
      onSubmit,
      toggleSize,
    };
  },
});
