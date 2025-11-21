const { Client } = require('pg');
require('dotenv').config();

const SQL = ` CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    message_code TEXT NOT NULL
);

INSERT INTO messages(username, message_code) VALUES ('Rose', 'Hello World') , ('Lisa', 'Hello World!'), ('Jennie', 'Mingalarpar'), ('Jieso', 'Hola World');
`;

async function main(){
    console.log('Seeding....');
    const client = new Client({
        host: process.env.HOST,
        user: process.env.USER,
        password: process.env.PASSWORD,
        database: process.env.DATABASE,
        port: process.env.PORT,

    });

    await client.connect();
    await client.query(SQL);
    await client.end();
    console.log('done');

}

main();
