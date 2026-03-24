import mongoose from 'mongoose';

const amanteSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
    },
    edad: {
      type: Number,
      required: [true, 'La edad es obligatoria'],
      min: [18, 'La edad mínima es 18'],
    },
    intereses: {
      type: [String],
      required: [true, 'Los intereses son obligatorios'],
      validate: {
        validator: (arr) => arr.length > 0,
        message: 'Debe incluir al menos un interés',
      },
    },
  },
  { timestamps: true }
);

export const Amante = mongoose.model('Amante', amanteSchema);
