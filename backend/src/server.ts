import express, { type Request, type Response } from 'express'
import { refrigeranteRouter } from './routes/refrigerante.route.js'

const app = express()
const port = 3000

app.use(express.json())

app.use("/", refrigeranteRouter)

app.listen(port, () => console.log(`API rodando em http://localhost:${port}`))