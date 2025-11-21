const db = require('../db/queries');

const links = [
    { href: '/', text: 'Home'},
    { href: '/new', text: 'New Message'},
];

async function getMessages(req,res ){
    const messages = await db.getAllMessages();
    res.render('index', {messages: messages, links: links});

}

async function newMessageGet(req, res) {
    res.render('form', {links: links});
}


async function newMessagePost(req, res) {
    const message = req.body.message;
    const user = req.body.user;
    await db.newMessage(message, user);
    res.redirect('/');
}

module.exports = {
    getMessages,
    newMessagePost,
    newMessageGet

};