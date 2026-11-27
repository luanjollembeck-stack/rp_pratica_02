import type { createRefrigerante } from "../types/refrigerante.types.js";
import { refrigeranteRepository } from '../repository/refrigerante.repository.js';

class RefrigeranteService {
    async getAll(){
        return await refrigeranteRepository.getAll()
    }
    async getById(id: string){
        return await refrigeranteRepository.getById(id)
    }
    async create(refrigerante: createRefrigerante){
        return await refrigeranteRepository.create(refrigerante)
    }
    async update(id: string, refrigerante: createRefrigerante){
        return await refrigeranteRepository.update(id, refrigerante)
    }
    async delete(id:string){
        return await refrigeranteRepository.delete(id)
    }
}

export const refrigeranteService = new RefrigeranteService