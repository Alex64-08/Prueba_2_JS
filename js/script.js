//Nota mínima para aprobar
const notaMinima = 6;

//Referencias a los elementos HTML
const txtNombre = document.getElementById("txtNombre");
const txtNota1 = document.getElementById("txtNota1");
const txtNota2 = document.getElementById("txtNota2");
const txtNota3 = document.getElementById("txtNota3");
const txtNota4 = document.getElementById("txtNota4");
const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");


//Función para calular el promedio
function calcularPromedio() {

    //Obtener valores de los campos
    let nombre = txtNombre.value.trim();
    let nota1 = parseFloat(txtNota1.value);
    let nota2 = parseFloat(txtNota2.value);
    let nota3 = parseFloat(txtNota3.value);
    let nota4 = parseFloat(txtNota4.value);

    if(nombre == "" || isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4)) {
        resultado.innerHTML = `<div class="alert alert-danger">
                                Complete todos los campos correctamente.
                                </div>`;
        return;
    }

    const promedio = (nota1 + nota2 + nota3 + nota4) / 4;

    let estado = promedio >= notaMinima ? "Aprobado" : "Reprobado";

    
    if(estado == "Aprobado") color = "info"
    else color = "danger"
    
    resultado.innerHTML = `<div class="card border-${color}">
                                <div class="card-header bg-${color} text-white">
                                    Resultado
                                </div>

                                <div class="card-body">
                                      <p>El estudiante ${nombre} tiene un promedio de ${promedio.toFixed(2)}, se encuentra ${estado}.</p>  
                                </div>
                            </div>`;
    
}

//Función del Botón
btnCalcular.addEventListener("click", calcularPromedio);