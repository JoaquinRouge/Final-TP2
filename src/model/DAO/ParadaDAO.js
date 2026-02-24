class ParadaMemoryDAO {
  constructor() {
    this.paradas = [
      { idParada: "P01", nombre: "Plaza Central", latitud: -34.6037, longitud: -58.3816 },
      { idParada: "P02", nombre: "Hospital", latitud: -34.6060, longitud: -58.3850 },
      { idParada: "P03", nombre: "Estación", latitud: -34.6095, longitud: -58.3920 },
      { idParada: "P04", nombre: "Universidad", latitud: -34.5982, longitud: -58.3731 }
    ];
  }

  async getAll() {
    return this.paradas;
  }
}

export default ParadaMemoryDAO;