const mongoose = require('mongoose');

const rescateSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true
    },
    descripcion: {
      type: String,
      required: [true, 'La descripción es obligatoria'],
      trim: true
    },
    categoria: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      enum: ['Perro', 'Gato', 'Silvestre']
    },
    urgencia: {
      type: String,
      required: [true, 'La urgencia es obligatoria'],
      enum: ['Alta', 'Media', 'Baja']
    },
    estado: {
      type: String,
      enum: ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'],
      default: 'Rescatado'
    }
  },
  {
    timestamps: true,
    collection: 'Rescates',
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        return ret;
      }
    }
  }
);

module.exports = mongoose.model('Rescate', rescateSchema);