import Factory from "../model/Factory.js";

class ColectivoService {

  constructor() {

    const persistence = process.env.PERSISTENCE;

    this.colectivoDAO = Factory.createColectivoDAO(persistence);
    this.paradaDAO = Factory.createParadaDAO(persistence);
  }

  distanciaGPS(lat1, lon1, lat2, lon2) {

    const R = 6371000; // radio terrestre en metros

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const lat1Rad = lat1 * Math.PI / 180;
    const lat2Rad = lat2 * Math.PI / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1Rad) *
      Math.cos(lat2Rad) *
      Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  async guardarUbicacion(data) {

    const colectivo = await this.colectivoDAO.saveOrUpdate(data);

    const paradas = await this.paradaDAO.getAll();

    let paradaMasCercana = null;
    let distanciaMinima = Infinity;

    for (const parada of paradas) {

      const distancia = this.distanciaGPS(
        colectivo.latitud,
        colectivo.longitud,
        parada.latitud,
        parada.longitud
      );

      if (distancia < distanciaMinima) {
        distanciaMinima = distancia;
        paradaMasCercana = parada;
      }
    }

    // Si está dentro del radio de 80m
    if (distanciaMinima < 80) {
      return {
        guardado: true,
        alerta: {
          idParada: paradaMasCercana.idParada,
          nombre: paradaMasCercana.nombre,
          distancia: Math.round(distanciaMinima)
        }
      };
    }

    // Si no hay parada cercana
    return {
      guardado: true,
      alerta: null
    };
  }

  async getColectivos() {
    return await this.colectivoDAO.getAll();
  }

  async getParadas() {
    return await this.paradaDAO.getAll();
  }
}

export default ColectivoService;