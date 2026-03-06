
const express = require("express")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

let products = []

app.get("/products",(req,res)=>{
res.json(products)
})

app.post("/products",(req,res)=>{

const p = {
id:Date.now(),
name:req.body.name,
qty:req.body.qty,
price:req.body.price
}

products.push(p)

res.json(p)

})

app.listen(3001,()=>{
console.log("StockMasterERP API rodando na porta 3001")
})
