const router = require('express').Router();
const { signedupValiation, loggedinValiation } = require('../Middlewares/AuthValidation');
const { signup, login } = require('../Controllers/AuthController');


// Define routes for signup and login
// These routes will use the validation middleware defined above


router.post('/signup', signedupValiation, signup);
router.post('/login', loggedinValiation, login);

module.exports = router;