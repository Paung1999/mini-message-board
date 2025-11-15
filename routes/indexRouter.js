const { Router, text} = require('express');

const router = Router();

const messages = [
    {
        text: "Hi there!",
        user: "Amando",
        added: new Date()

    },
    {
        text: "Hello World!",
        user: "Charles",
        added: new Date()

    },
    {
        text: "Mingalarbar!",
        user: "Lisa",
        added: new Date()

    }
];

const links = [
    { href: '/', text: 'Home'},
    { href: '/new', text: 'New Message'},
];

router.get('/', (req, res)=> res.render('index', {links: links, messages: messages}));



router.get('/new', (req, res)=> res.render('form', {links: links}));

router.post('/new', (req, res)=> {
    const message = req.body.message;
    const user = req.body.user;
    console.log('POST /new - req.body =', req.body);
    messages.push({text: message, user: user, added: new Date()});
    console.log('messages after push =', messages);
    res.redirect('/');
});



module.exports = router;