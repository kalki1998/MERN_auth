const express=require('express')
const { registerPage,loginPage,FindUser } = require('../controllers/userController')
const router=express.Router()

router.post('/register',registerPage)
router.post('/login',loginPage)
router.get('/finduser/:id',FindUser)

module.exports=router