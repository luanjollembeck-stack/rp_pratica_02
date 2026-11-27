import { Router } from 'express'
import { refrigeranteController } from '../controller/refrigerante.controller.js'

export const refrigeranteRouter = Router()

refrigeranteRouter.get("/", refrigeranteController.getAll)
refrigeranteRouter.get("/id", refrigeranteController.getById)
refrigeranteRouter.post("/criar", refrigeranteController.create)
refrigeranteRouter.patch("/", refrigeranteController.update)
refrigeranteRouter.delete("/", refrigeranteController.delete)