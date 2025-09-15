const express=require('express');const router=express.Router();const {auth,requireRoles}=require('../middlewares/authMiddleware');
router.use(auth);
router.get('/health',(req,res)=>res.json({ok:true, user:req.user?.email||null}));
module.exports=router;