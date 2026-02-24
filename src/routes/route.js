import express from "express";
import ColectivoService from "../services/ColectivoService.js";
import ColectivoController from "../controller/ColectivoController.js";
import ParadaController from "../controller/ParadaController.js";

class Router {
  constructor() {

    this.router = express.Router();

    const service = new ColectivoService();

    this.colectivoController = new ColectivoController(service);
    this.paradaController = new ParadaController(service);
  }

  startRoutes() {
    this.router.post("/colectivos", this.colectivoController.postColectivo);
    this.router.get("/colectivos", this.colectivoController.getColectivos);
    this.router.get("/paradas", this.paradaController.getParadas);
    return this.router;
  }
}

export default Router