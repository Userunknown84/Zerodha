const { Signup, Login} = require('../controllers/AuthController.js');
const {userVerification} = require('../middleware/AuthMiddleware.js')
const router = require("express").Router();

router.post("/signup", Signup);
router.post('/login', Login)
router.post('/userVerification',userVerification)

module.exports = router;