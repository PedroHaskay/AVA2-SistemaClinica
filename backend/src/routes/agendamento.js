const express=require('express');const router=express.Router();const {auth,requireRoles}=require('../middlewares/authMiddleware');const ctrl=require('../controllers/agendamentoController');
router.use(auth);
router.post('/',ctrl.create);
router.get('/',ctrl.list);
module.exports=router;