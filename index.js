const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
const port = 3000

const produtos = [
    { id: 1, nome: 'Smartphone Motorola G85', marca: 'Motorola', preco: 1800.00, quantidade: 50, descricao: 'O Moto G85 oferece tela P-OLED de 6,67 polegadas com resolução de 1.080 x 2.400 pixels e taxa de atualização de 120 Hz, protegida por Corning Gorilla Glass 5. Vem equipado com 8 GB de RAM e 256 GB de armazenamento interno, expansível até 1 TB via microSD e suporta redes 5G, além de possuir NFC. A bateria de 5.000 mAh suporta carregamento rápido de 30 W. O aparelho possui estrutura em plástico e traseira em couro vegano ou plástico dependendo da cor escolhida. Confira abaixo as especificações técnicas.' }, 
    { id: 2, nome: 'Smart TV LG 42" 4K OLED42C2', marca: 'LG', preco: 1499.99, quantidade: 12, descricao: 'Os pixels que se autoiluminam da LG OLED ficaram ainda mais vívidos. O Brightness Booster leva os refinamentos do processador a9 Gen 5 AI para o próximo nível, oferecendo até 20% mais luminância. Agora, os elementos visuais ficam mais acentuados, graças à maior eficiência de iluminação. O cérebro por trás da beleza. Seguindo os avanços de aprendizado profundo, o processador a9 Gen 5 AI da LG aprimora objetos em primeiro e segundo plano adicionar profundidade natural torna as cores espetaculares'}
]
/** Ponto de entrada raíz da aplicação 
 * @param req objeto com os dados da requisição HTTP
 * @param res objeto para tratar a resposta HTTP
*/
app.get('/', (req, res) => { res.redirect('/produtos') })
/** Devolve a lista de todos os produtos */
app.get('/produtos', (req, res) => { res.json(produtos) })
/** Devolve um produto específico pelo seu id */
app.get('/produtos/:id', (req, res) => {
    const id = +req.params.id
    if (req.params.id && id >= 0) {
        const prod = produtos.find(p => p.id === id)
        if (prod) { 
          res.json(prod) 
        } else { 
          res.json({}) 
        }
    } else {
      res.json({})
    }
})
//Obter o preço de um produto dado o seu id
app.get('/produtos/:id/preco', (req, res) => {
  const id = +req.params.id
    if (req.params.id && id >= 0) {
        const prod = produtos.find(p => p.id === id)
        if (prod) { 
          res.json(prod.preco) 
        } else { 
          res.json({}) 
        }
    } else {
      res.json({})
    }
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})