//dados iniciais
var nome = prompt("Digite seu nome:");
var renda = Number(prompt("Informe sua renda mensal:"));
let despesas = Number(prompt("Quantidade de despesas (1 a 5):"));

if (despesas < 1) {
    despesas = 1;
} 
else if (despesas > 5) {
    despesas = 5;
}

//validação com while
while (isNaN(despesas)) {
    despesas = Number(prompt("Entrada inválida. Digite um número para a quantidade de despesas:"));
}

//Lançamento de despesas com for
let totalDespesas = 0;
for (let i = 1; i <= despesas; i++) {
    let valor = Number(prompt(`Digite o valor da Despesa ${i}:`));
    while (isNaN(valor)) {
        valor = Number(prompt(`Valor inválido. Digite o número da Despesa ${i}:`));
    }
    totalDespesas = totalDespesas + valor;
}

// 4. Análise com if / else (conforme slide 18)
let sobra = renda - totalDespesas;
let mensagem = "";

if (totalDespesas > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
} 
else {
    if (sobra >= (0.3 * renda)) {
        mensagem = "✅ Ótimo: boa margem de sobra.";
    } else {
        mensagem = "🙂 Ok: dá para melhorar a sobra.";
    }
}

// 5. Saída final 
let resultado = `
Nome: ${nome}
Renda: ${renda}
Despesas: ${totalDespesas}
Sobra: ${sobra}
Mensagem: ${mensagem}
`;

alert(resultado);
console.log(resultado);