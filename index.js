const express=require("express")
const app=express()
app.use(express.json())

const productRouter=require("./routes/products.routes")
const ordersRouter=require("./routes/orders.routes")
const analyticsRouter=require("./routes/analytics.routes")

app.use("/products",productRouter)
app.use("/orders",ordersRouter)
app.use("/analytics",analyticsRouter)

app.listen(3000,()=>console.log("server running on port 3000"))