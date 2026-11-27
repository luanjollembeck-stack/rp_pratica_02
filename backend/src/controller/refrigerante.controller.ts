//controller
import { type Request, type Response } from "express";
import type { createRefrigerante } from "../types/refrigerante.types.js";
import { refrigeranteService } from "../services/refrigerante.service.js"; 

class RefrigeranteController {
    async getAll(req: Request, res: Response) {
        try {
            const refrigerante = await refrigeranteService.getAll()
            return res.json(refrigerante)
        } catch (error) {
            console.error(error);
            return res.json({message: "Erro interno do servidor"})
        }
    }
    async getById(req: Request<{id: string}>, res: Response) {
        try {
            const refrigerante = await refrigeranteService.getById(req.params.id)
            return res.json(refrigerante)
        } catch (error) {
            console.error(error);
            return res.json({message: "Erro interno do servidor"})
        }
    }
    async create(req: Request<createRefrigerante>, res: Response) {
        try {
            const refrigeranteCriado = await refrigeranteService.create(req.body)
            return res.json(refrigeranteCriado)
        } catch (error) {
            console.error(error);
            return res.json({message: "Erro interno do servidor"})
        }
    }
    async update(req: Request<{id: string}, createRefrigerante> , res: Response) {
        try {
            const refrigeranteAtualizado = await refrigeranteService.update(req.params.id, req.body)
            return res.json(refrigeranteAtualizado)
        } catch (error) {
            console.error(error);
            return res.json({message: "Erro interno do servidor"})
        }
    }
    async delete(req: Request<{id: string}>, res: Response) {
        try {
            const refrigeranteDeletado = await refrigeranteService.delete(req.params.id)
            return res.json(refrigeranteDeletado)
        } catch (error) {
            console.error(error);
            return res.json({message: "Erro interno do servidor"})
        }
    }
}

export const refrigeranteController = new RefrigeranteController