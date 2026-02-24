class ColectivoMemoryDAO {
  constructor() {
    this.colectivos = [];
  }

  async getAll() {
    return this.colectivos;
  }

  async saveOrUpdate(colectivo) {
    const index = this.colectivos.findIndex(c => c.id === colectivo.id);

    if (index !== -1) {
      this.colectivos[index] = {
        ...this.colectivos[index],
        latitud: colectivo.latitud,
        longitud: colectivo.longitud,
        velocidad: colectivo.velocidad,
        updatedAt: new Date()
      };
      return this.colectivos[index];
    }

    const nuevo = {
      ...colectivo,
      updatedAt: new Date()
    };

    this.colectivos.push(nuevo);
    return nuevo;
  }
}

export default ColectivoMemoryDAO;