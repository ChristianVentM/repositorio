let questions,resultado, posicion = 0;
document.addEventListener("DOMContentLoaded", () => {
    questions = [
        {qleft: "1", qright: 'some books on the shelf.', answer:"",correct:"IS"},
        {qleft: '2', qright:'very little money left in the box.',answer:"",correct:"ARE"},
        {qleft: "3", qright: 'only one student in the lab now.', answer:"",correct:"IS"},
        {qleft: '4', qright:'very few people at the conference.',answer:"",correct:"ARE"},
        {qleft: "5", qright: 'no more milk in the jug.', answer:"",correct:"IS"},
        {qleft: '6', qright:' no more cassettes in the box.',answer:"",correct:"ARE"},
        {qleft: "7", qright: 'no time left.', answer:"",correct:"IS"},
        {qleft: '8', qright:'several helicopters in the airfield',answer:"",correct:"ARE"},
        {qleft: "9", qright: ' some letters for you on the desk.', answer:"",correct:"IS"},
        {qleft: '10', qright:' a lot of mistakes in your composition.',answer:"",correct:"ARE"},
    ];
    mostrarPregunta(posicion);

    document.getElementById('btnprev').addEventListener('click',() => {
        if (posicion != 0) {
            posicion--;
            mostrarPregunta(posicion);
        }
    })

    document.getElementById('btnnext').addEventListener('click',() => {
        if (posicion != questions.length-1) {
            posicion++;
            mostrarPregunta(posicion);
        } else {
            document.getElementById("btnnext").innerHTML = "Finlizar"
        }
    })
})

function MostrarResultado(resultado){
    const resfinal = document.getElementById("quistions")[0];
    resfinal.innerHTML = `
    <div class="title1">
        <p>RESULTADO</p>
    </div>
        <P class="subt">ACERTADAS</P>
        <div class="caja"></div>
        <P class="subt">INCORRECTAS</P>
        <div class="caja"></div>
    
    `
}

function mostrarPregunta(posicion){
    const question = document.getElementsByClassName('quistions')[0];
    question.innerHTML= `
        <p>${questions[posicion].qleft}</p>
        <input type="text" id="q1" name="q1" value="${questions[posicion].answer}" readonly ondrop="SoltarTexto(event)" ondragover="PermitirSoltar(event)" > <!--el readonly es para que solo sea de lectura-->
        <p>${questions[posicion].qright}</p>`;

     
    
}
function iniciarArrastre (evento){
    //dataTransfer.setData() se utiliza almazenar informacion en la cache de navegador
    //trim() se utiliza para eliminar espacio al inicio y al inal de un string
    evento.dataTransfer.setData("text/plain",evento.target.textContent.trim());
}

function PermitirSoltar(evento){
    evento.preventDefault();
}
function SoltarTexto(evento){
    evento.preventDefault();
    //dataTransfer.getData() se utiliza para recuperar la informacion de la cache
    const datos = evento.dataTransfer.getData("text/plain");
    questions[posicion].answer = datos;
    evento.target.value = datos;
}
