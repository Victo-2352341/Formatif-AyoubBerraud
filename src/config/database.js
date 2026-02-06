import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

async function connectAndQuery() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT
    });

    const [rows, fields] = await connection.execute('SELECT * FROM salutations');
    console.log('Données importées de la base de données:');
    console.log(rows);
    await connection.end();
    return rows;
  } catch (err) {
    console.error('Erreur de connexion à la base de données:', err.message);
    return null;
  }
}

export { connectAndQuery };
