const relogio = document.querySelector('.relogio');
const iniciar = document.querySelector('.iniciar');
const pausar = document.querySelector('.pausar');
const zerar = document.querySelector('.zerar');
const inputTarefa = document.querySelector('.input-tarefa');
const addTarefa = document.querySelector('.add-tarefa');
const tarefas = document.querySelector('.tarefas');

let contador = new Date();
contador.setHours(0,30,0,0);
let timer = null;

function atualizarRelogio(){
  contador.setSeconds(contador.getSeconds() - 1);
  const minutos = String(contador.getMinutes()).padStart(2, '0');
  const segundos = String(contador.getSeconds()).padStart(2, '0');
  relogio.innerHTML = `${minutos}:${segundos}`;
}

function iniciarRelogio() {
  //if (timer) return; 
  timer = setInterval(atualizarRelogio, 1000);
  relogio.classList.remove('pausado')
}
function pausarRelogio(){
    setTimeout(function(){
      clearInterval(timer)
  },0);
  relogio.classList.add('pausado')
}

function zerarRelogio(){
   setTimeout(function(){
      clearInterval(timer)
  },0);
  relogio.innerHTML = "30:00";
  contador.setHours(0,30,0,0);
  relogio.classList.remove('pausado')
}
addTarefa.addEventListener('click', function(){
    if(!inputTarefa.value) return;
    criaTarefa(inputTarefa.value);
})

function criaLi(){
    const li = document.createElement('li');
    return li;
}

inputTarefa.addEventListener('keypress', function(e){
    if (e.keyCode === 13) {
        if(!inputTarefa.value) return;
        criaTarefa(inputTarefa.value);
    }
});

function limpaInput() {
    inputTarefa.value = '';
    inputTarefa.focus();
}
function criaBotaoApagar(li){
    li.innerText += ' ';
    const botaoApagar = document.createElement('button');
    botaoApagar.innerText = 'Apagar';
    botaoApagar.setAttribute('class', 'apagar');
    botaoApagar.setAttribute('title', 'Apagar esta tarefa');
    li.appendChild(botaoApagar);
}

function criaTarefa(textoInput){
    const li = criaLi();
    li.innerText = textoInput;
    tarefas.appendChild(li);
    limpaInput();
    criaBotaoApagar(li);
}

document.addEventListener('click', function(e) {
    const el = e.target;
    if (el.classList.contains('apagar')) {
        el.parentElement.remove();
        salvarTarefas();
    }
})


iniciar.addEventListener('click', iniciarRelogio);
pausar.addEventListener('click', pausarRelogio);
zerar.addEventListener('click', zerarRelogio);