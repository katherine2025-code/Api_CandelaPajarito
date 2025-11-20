import { config } from "dotenv"

config();

// Configuración para API_CANDELA - Clever Cloud
export const BD_HOST = process.env.BD_HOST || 'b0jbh6yhvssnbn5thsgz-mysql.services.clever-cloud.com'
export const BD_DATABASE = process.env.BD_NAME || 'b0jbh6yhvssnbn5thsgz'
export const BD_USER = process.env.BD_USER || 'u7hrc8d2c3mwcg6h'
export const BD_PASSWORD = process.env.BD_PASSWORD || '8mhzPBxBp743064TAylI'
export const BD_PORT = process.env.BD_PORT || 3306
export const PORT = process.env.PORT || 3000
export const JWT_SECRET = process.env.JWT_SECRET || "candela_pajarito_2024"