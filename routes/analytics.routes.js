const express=require("express")
const router=express.Router()
const db=require("../db.json")

router.get("/allorders",(req,res)=>{
    const count=db.orders.length
    res.json({count,orders:db.orders})
})

router.get("/shipped",(req,res)=>{
    const shipped=db.orders.filter(o=>o.status==="shipped")
    res.json({count:shipped.length,orders:shipped})
})
router.get("/total-revenue/:productId",(req,res)=>{
    const productId=+req.params.productId
    const revenue=db.orders
    .filter(o=>o.productId===productId&& o.status!=="cancelled")
    .map(o=>o.totalAmount)
    .reduce((acc,amt)=>acc+amt,0)
    res.json({productId,totalRevenue:revenue})
})

router.get("/alltotalrevenue",(req,res)=>{
    const revenue=db.orders
    .filter(o=>o.status!=="cancelled")
    .map(o=>o.totalAmount)
    .reduce((acc,amt)=>acc+amt,0)
    res.json({totalRevenue:revenue})
})
module.exports=router