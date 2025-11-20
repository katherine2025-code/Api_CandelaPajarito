import { createPool } from "mysql2/promise";
import { 
    BD_HOST,
    BD_DATABASE,
    BD_USER,
    BD_PASSWORD,
    BD_PORT 
} from './config.js'

// Crear el pool
export const conmysql = createPool({
    host: BD_HOST,
    database: BD_DATABASE,
    user: BD_USER,
    password: BD_PASSWORD,
    port: BD_PORT
});

// Verificar conexión
conmysql.getConnection()
    .then(() => {
        console.log('✅ Conectado a Clever Cloud MySQL');
    })
    .catch(err => {
        console.error('❌ Error conectando a BD:', err.message);
    });

export default conmysql;