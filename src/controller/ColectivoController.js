import colectivoSchema from "../validation/colectivoSchema.js";

class ColectivoController {
  constructor(service) {
    this.service = service;
  }

  postColectivo = async (req, res) => {
    try {
      const { error } = colectivoSchema.validate(req.body);

      if (error) {
        return res.status(400).json({ guardado: false });
      }

      const resultado = await this.service.guardarUbicacion(req.body);

      return res.status(201).json(resultado);

    } catch (err) {
      return res.status(500).json({ error: "Error interno" });
    }
  };

  getColectivos = async (req, res) => {
    try {
      const data = await this.service.getColectivos();
      res.status(200).json(data);
    } catch (err) {
      res.status(500).json({ error: "Error interno" });
    }
  };
}

export default ColectivoController;