import {data} from "./exercicio1.js"

const atividade1 = () => {
    for(let c in data.clientes){
    
    if(data.clientes[c].ativo == true){
        console.log("------------------")
        console.log(`nome:  ${data.clientes[c].nome}`)
        let tag = 0;

        for(let t in data.clientes[c].tags){
        tag++
    }
    console.log(`tag:  ${tag}`)
    console.log("------------------")
        }
    }
}
const atividade2 = () =>{
    for(let v in data.vendas){
    console.log(`tipo: ${data.vendas[v].pagamento.tipo}`)
    console.log(`parcelas: ${data.vendas[v].pagamento.parcelas}`)
    console.log("------------------")
    }
}
const atividade3 = () => {
    for(let p in data.produtos){
    if(data.produtos[p].estoque > 0){
        console.log(`sku: ${data.produtos[p].sku}`)
        console.log(`nome: ${data.produtos[p].nome}`)
        console.log(`estoque: ${data.produtos[p].estoque}`)
        console.log("------------------")
        }
    }
}
