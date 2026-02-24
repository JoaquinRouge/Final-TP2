import ColectivoMemoryDAO from "./dao/ColectivoDAO.js";
import ParadaMemoryDAO from "./dao/ParadaDAO.js";

class Factory {

    static colectivoInstance;
    static paradaInstance;

    static createColectivoDAO(persistence) {

        switch (persistence) {

            case "memory":
                console.log("Usando persistencia en memoria (Colectivos)");

                if (!this.colectivoInstance) {
                    this.colectivoInstance = new ColectivoMemoryDAO();
                }

                return this.colectivoInstance;

            default:
                console.log("Persistencia por defecto (memoria - Colectivos)");

                if (!this.colectivoInstance) {
                    this.colectivoInstance = new ColectivoMemoryDAO();
                }

                return this.colectivoInstance;
        }
    }

    static createParadaDAO(persistence) {

        switch (persistence) {

            case "memory":
                console.log("Usando persistencia en memoria (Paradas)");

                if (!this.paradaInstance) {
                    this.paradaInstance = new ParadaMemoryDAO();
                }

                return this.paradaInstance;

            default:
                console.log("Persistencia por defecto (memoria - Paradas)");

                if (!this.paradaInstance) {
                    this.paradaInstance = new ParadaMemoryDAO();
                }

                return this.paradaInstance;
        }
    }
}

export default Factory;