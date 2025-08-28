import { setLocale } from 'yup';

/**
 * Configuración global de Yup para mensajes en español.
 * Reutilizable en cualquier proyecto, solo importar en main.ts o index.ts.
 */
setLocale({
  mixed: {
    required: 'Este campo es obligatorio',
    notType: 'Formato inválido',
    oneOf: 'Debe ser uno de los siguientes valores: ${values}',
    defined: 'Este campo debe estar definido',
  },
  string: {
    length: ({ length }) => `Debe tener exactamente ${length} caracteres`,
    min: ({ min }) => `Debe tener al menos ${min} caracteres`,
    max: ({ max }) => `No puede superar ${max} caracteres`,
    matches: 'El formato no es válido',
    email: 'Debe ser un correo electrónico válido',
    url: 'Debe ser una URL válida',
    uuid: 'Debe ser un UUID válido',
    trim: 'No debe contener espacios al inicio o final',
    lowercase: 'Debe estar en minúsculas',
    uppercase: 'Debe estar en mayúsculas',
  },
  number: {
    min: ({ min }) => `Debe ser mayor o igual a ${min}`,
    max: ({ max }) => `Debe ser menor o igual a ${max}`,
    lessThan: ({ less }) => `Debe ser menor que ${less}`,
    moreThan: ({ more }) => `Debe ser mayor que ${more}`,
    positive: 'Debe ser un número positivo',
    negative: 'Debe ser un número negativo',
    integer: 'Debe ser un número entero',
  },
  date: {
    min: ({ min }) => `Debe ser posterior a ${min}`,
    max: ({ max }) => `Debe ser anterior a ${max}`,
  },
  array: {
    min: ({ min }) => `Debe contener al menos ${min} ${min === 1 ? 'elemento' : 'elementos'}`,
    max: ({ max }) => `No puede contener más de ${max} ${max === 1 ? 'elemento' : 'elementos'}`,
    length: ({ length }) =>
      `Debe contener exactamente ${length} ${length === 1 ? 'elemento' : 'elementos'}`,
  },
  object: {
    noUnknown: 'Tiene llaves no especificadas en el esquema',
  },
});
