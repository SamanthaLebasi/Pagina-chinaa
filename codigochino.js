let temporizador;

function ocultarTodo() {
    document.getElementById('menuPrincipal').style.display = 'none';
    document.getElementById('maquillaje').style.display = 'none';
    document.getElementById('juguetes').style.display = 'none';
    document.getElementById('comida').style.display = 'none';

    document.getElementById('labiales').style.display = 'none';
    document.getElementById('paletas').style.display = 'none';
    document.getElementById('mascaras').style.display = 'none';

    document.getElementById('squishy').style.display = 'none';
    document.getElementById('peluchesChafas').style.display = 'none';
    document.getElementById('llaveros').style.display = 'none';

    document.getElementById('fideos').style.display = 'none';
    document.getElementById('dulces').style.display = 'none';
    document.getElementById('tes').style.display = 'none';

    document.getElementById('formularioPedido').style.display = 'none';
}

function mostrarSeccion(id) {
    ocultarTodo();
    document.getElementById(id).style.display = 'block';
}

function irAlMenu() {
    ocultarTodo();
    document.getElementById('menuPrincipal').style.display = 'flex';
}

function regresar() {
    irAlMenu();
}

const botonesComprar = document.querySelectorAll('.boton-comprar');

botonesComprar.forEach(boton => {
    boton.addEventListener('click', function(){
        const cantidadSpan = this.parentElement.querySelector('.cantidad');
        let stock = parseInt(cantidadSpan.textContent);

        if(stock > 0){
            stock = stock - 1;
            cantidadSpan.textContent = stock;

            if(stock === 0){
                this.textContent = "AGOTADO";
                this.disabled = true;
            }

            ocultarTodo();
            document.getElementById('formularioPedido').style.display = 'block';
        }
    })
})

function confirmarPedido(){
    const nombre = document.getElementById('nombreUsuario').value;
    const direccion = document.getElementById('direccionUsuario').value;
    const telefono = document.getElementById('telefonoUsuario').value;

    if(nombre === "" || direccion === "" || telefono === ""){
        alert("Llena todos tus datos");
        return;
    }


    document.getElementById('formularioPedido').style.display = 'none';

    
    document.getElementById('cuentaRegresivaCaja').style.display = 'block';

    let tiempo = 10;
    const elemento = document.getElementById('tiempoRestante');

    clearInterval(temporizador);
    temporizador = setInterval(() => {
        tiempo--;
        elemento.textContent = tiempo + " segundos";

        if(tiempo <= 0){
            clearInterval(temporizador);
            elemento.textContent = "¡Tu pedido ya fue entregadol!";
        }
    }, 1000)
}