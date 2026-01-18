const express=require("express")
const router=express.Router()
const db=require("../db.json")
const { route } = require("./products.routes")


router.post("/",(req,res)=>{
    const{productId,quantity}=req.body
    const product=db.products.find(p=>p.id===productId)
    if(!product) return res.status(404).json({error:"product not found"})
        if(product.stock===0||quantity>product.stock){
            return res.status(400).json({error:"Insufficient stock"})
        }


        const order={
            id:db.orders.length+1,
            productId,
            quantity,
            totalAmount:product.price*quantity,
            status:"placed",
            createdAt:new Date()

        }

        db.orders.push(order)
        product.stock-=quantity
        res.status(200).json(order)
})


router.get("/",(req,res)=>{
    res.json(db.orders)
})

router.delete("/:orderId",(req,res)=>{
    const orderId=+req.params.orderId
    const order=db.orders.find(o=>o.id===orderId)
    if(!order)return res.status(404).json({error:"order not found"})
        if(order.createdAt.toDateString()!==new Date().toDateString()){
            return res.status(400).json({error:"cancellation not allowed"})
        }
        order.status="cancelled"
        res.json({massage:"order cancelled"})
})

router.patch("/change-status/:orderId",(req,res)=>{
    const  orderId=+req.params.orderId
    const{status}=req.body
    const order=db.orders.find(o=>o.id===orderId)
    if(!order) return res.status(404).json({error:"order not found"})
        const validFlow=["placed","shipped","deliverd"]
    const currentIndex=validFlow.indexOf(order.status)
    const newIndex=validFlow.indexOf(status)
    if(newIndex!==currentIndex+1){
        return res.status(400).json({error:"invalid status flow"})
    }
    order.status=status
    res.json(order)
})

module.exports=router