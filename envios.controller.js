import { Envio } from "./envios.model.js";
import { DocumentNotFound } from "./error.handler.js";

export class EnvioController {
  async encontrar(req, res) {
    const { id } = req.params;
    const envio = await Envio.findOne({ _id: id });

    if (!envio) {
      throw new DocumentNotFound();
    }

    return res.status(200).json(envio);
  }

  async guardar(req, res) {
    const data = req.body;
    const envio = new Envio(data);
    await envio.save();
    return res.status(201).end();
  }

  async activos(req, res) {
    const envios = await Envio.find({ estado: "en tránsito" });
    return res.status(200).json(envios);
  }

  async estado(req, res) {
    const { id } = req.params;
    const envio = await Envio.findOne({ _id: id });

    if (!envio) {
      throw new DocumentNotFound();
    }

    const { estado } = req.body;
    envio.estado = estado;
    await envio.save();

    return res.status(200).json(envio);
  }

  async test(req, res) {
    return res.status(200).json({ test: "testeando", db: await Envio.find() });
  }

  async delete(req, res) {
    await Envio.deleteMany({});
    return res.status(201).end();
  }
}
