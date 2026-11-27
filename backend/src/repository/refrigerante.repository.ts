import { db } from "../database/knex.js";
import type { createRefrigerante } from "../types/refrigerante.types.js";

class RefrigeranteRepository {
    async getAll() {
        await db('refrigerante').select('*').returning('*')
    }
    async getById(id: string) {
        await db('refrigerante').where(id).select('*').returning('*')
    }
    async create(dados: createRefrigerante) {
        await db('refrigerante').insert(dados).returning('*')
    }
    async update(id: string, dados: createRefrigerante) {
        await db('refrigerante').where(id).update(dados).returning('*')
    }
    async delete(id: string) {
        await db('refrigerante').where(id).del().returning('*')
    }
}

export const refrigeranteRepository = new RefrigeranteRepository