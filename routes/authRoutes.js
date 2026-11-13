
const express = require('express'); //require express to require express router to make route for register
const router = express.Router(); //require express router for routing purpose


const register = require('../controllers/auth/register');  //get logic of register from controller register file i made
const login= require('../controllers/auth/login');

router.post('/register', register); //make a route for register the user
router.post('/login', login );

module.exports = router; //export as router name and get 
