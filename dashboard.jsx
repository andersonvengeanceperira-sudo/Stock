
import { useState } from "react"
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts"

export default function Dashboard(){

const [products,setProducts] = useState([])
const [name,setName] = useState("")
const [qty,setQty] = useState(0)
const [price,setPrice] = useState(0)

function addProduct(){

const p = {
id: Date.now(),
name,
qty:Number(qty),
price:Number(price),
sold:0
}

setProducts([...products,p])
setName("")
setQty(0)
setPrice(0)
}

function sell(id){
setProducts(products.map(p=>{
if(p.id===id && p.qty>0){
return {...p, qty:p.qty-1, sold:p.sold+1}
}
return p
}))
}

const total = products.reduce((a,p)=>a+p.qty*p.price,0)

const chart = products.map(p=>({
name:p.name,
vendas:p.sold
}))

return(

<div style={{padding:40,fontFamily:"Arial"}}>

<h1>StockMasterERP v2.0</h1>

<h2>Cadastro Produto</h2>

<input placeholder="Produto" value={name} onChange={e=>setName(e.target.value)} />
<input placeholder="Quantidade" type="number" value={qty} onChange={e=>setQty(e.target.value)} />
<input placeholder="Preço" type="number" value={price} onChange={e=>setPrice(e.target.value)} />

<button onClick={addProduct}>Adicionar</button>

<h2>Valor total estoque: R$ {total}</h2>

<h2>Produtos</h2>

{products.map(p=>(

<div key={p.id} style={{border:"1px solid #ccc",margin:10,padding:10}}>
<b>{p.name}</b>
<div>Quantidade: {p.qty}</div>
<div>Preço: {p.price}</div>
<button onClick={()=>sell(p.id)}>Registrar saída</button>
</div>

))}

<h2>Gráfico vendas</h2>

<BarChart width={500} height={300} data={chart}>
<XAxis dataKey="name"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="vendas"/>
</BarChart>

</div>

)
}
