const { Pool } = require('pg');
require('dotenv').config();


module.exports = new Pool({
    host: process.env.DB_HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
    port: process.env.PORT,
});