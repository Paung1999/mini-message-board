const { Router, text} = require('express');
const messagesController = require('../controllers/messagesController');

const router = Router();

router.get('/',  messagesController.getMessages);



router.get('/new', messagesController.newMessageGet);

router.post('/new', messagesController.newMessagePost);



module.exports = router;