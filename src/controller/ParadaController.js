class ParadaController {
  constructor(service) {
    this.service = service;
  }

  getParadas = async (req, res) => {
    try {
      const paradas = await this.service.getParadas();
      res.status(200).json(paradas);
    } catch (err) {
      res.status(500).json({ error: "Error interno" });
    }
  };
}

export default ParadaController;