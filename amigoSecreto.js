//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. 
// Aqui você deverá desenvolver a lógica para resolver o problema.

let amigos = []

function adicionarAmigo()
{
    let amigo = document.querySelector('input').value;

    if(amigo == '')
    {
        alert("Por favor, insira um nome.");
    }
    else 
    {
        amigos.push(amigo)
        limparCampo();
        exibirListaAmigos();
        
        if(amigos.length == 1)
            limparResultado();
    }
}

function limparCampo()
{
    let campo = document.querySelector('input');
    campo.value = '';
}

function exibirListaAmigos()
{
    let cont = 0;
    let listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = '';

    while(cont < amigos.length)
    {
        listaAmigos.innerHTML += `<li>${amigos[cont]}</li>`;
        cont++;
    }
}

function limparListaAmigos()
{
    amigos = [];
    let listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = '';
}

function limparResultado()
{
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
}

function sortearAmigo()
{
    if(amigos.length == 0)
    {
        alert("Lista de amigos vazia, por favor insira os nomes dos amigos.");
        limparResultado();
        return;
    }

    let posicaoAmigo = parseInt(Math.random() * amigos.length);
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `O amigo secreto é: ${amigos[posicaoAmigo]}`;
    limparListaAmigos();
}