const pool = require('./pool');

async function getAllMessages() {
    const { rows } = await pool.query('SELECT * FROM messages');
    return rows;

    
}

async function newMessage(message, user) {
    try{
        await pool.query('INSERT INTO messages (message_code, username) VALUES ($1, $2)', [message, user]);

    }catch(error) {
        console.log(error);
    }
}

module.exports = {
    getAllMessages,
    newMessage

};