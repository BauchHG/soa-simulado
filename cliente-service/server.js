const express = require('express')
const app = express()
const PORT = 3000

app.use(express.json())

const clientes = [
    {
        id: 1,
        nome: 'Maria'
    },
    {
        id: 2,
        nome: 'José'
    },
    {
        id: 3,
        nome: 'Ana'
    },
    {
        id: 4,
        nome: 'Pedro'
    }
]

app.get('/clientes/:id',(req, res)=>{
    const cliente = clientes.find(c=>c.id == parseInt(req.params.id))
    if(!cliente) return res.status(404).json({ erro: 'Cliente não encontrado'})
        res.json(cliente)

})

app.listen(PORT, ()=>{
    console.log('Cliente Service rodando na porta 3000')
})