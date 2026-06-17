import { model, Schema } from "mongoose";

const envioSchema = new Schema({
  remitente: {
    type: String,
    trim: true,
    required: true,
  },

  destinatario: {
    type: String,
    trim: true,
    required: true,

    validate: {
      validator: function (valor) {
        return valor !== this.remitente;
      },
      message: "El destinatario no puede ser igual al remitente",
    },
  },

  direccion: {
    type: String,
    trim: true,
    required: true,
  },

  estado: {
    type: String,
    enum: ["pendiente", "en tránsito", "entregado"],
    trim: true,
    required: true,
  },
});

export const Envio = model("Envio", envioSchema);
