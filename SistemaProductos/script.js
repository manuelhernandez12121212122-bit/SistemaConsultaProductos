// FECHA Y HORA

function actualizarFechaHora() {

    const ahora = new Date();

    const fecha = ahora.toLocaleDateString("es-MX", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const hora = ahora.toLocaleTimeString("es-MX");

    document.getElementById("fecha").innerHTML = fecha;
    document.getElementById("hora").innerHTML = hora;
}

actualizarFechaHora();

setInterval(actualizarFechaHora, 1000);


// BASE DE DATOS DE PRODUCTOS

const productos = {

    "75026196": {
        nombre: "Gelatina Dany bote Uva 125gr",
        imagen: "img/75026196.jpg"
    },

    "75009076": {
        nombre: "Gelatina Dany bote Fresa 125gr",
        imagen: "img/75009076.jpg"
    },

    "75009090": {
        nombre: "Gelatina Dany bote Limon 125gr",
        imagen: "img/75009090.jpeg"
    },

    "7503009664301": {
        nombre: "Gelatina Tia Sara bote Bandera 180gr",
        imagen: "img/7503009664301.png"
    },

    "7503009664028": {
        nombre: "Gelatina Tia Sara bote Mosaico 180gr",
        imagen: "img/7503009664028.jpg"
    },

    "7501954909201": {
        nombre: "Pay Delixia Individual Queso Philadelphia 235g",
        imagen: "img/7501954909201.jpeg"
    },

    "75030896": {
        nombre: "Natilla Danette Bote Chocolate 100g",
        imagen: "img/75030896.jpg"
    },

    "75079741": {
        nombre: "Natilla Danette Bote Milky Way 100g",
        imagen: "img/75079741.jpg"
    },

    "75074814": {
        nombre: "Natilla Danette Bote Snickers 100g",
        imagen: "img/75074814.jpg"
    },

    "75034009": {
        nombre: "Natilla Danette Bote Vainilla 100g",
        imagen: "img/75034009.jpg"
    },

    "7506443107588": {
        nombre: "Flan Danette Twopack Milky Way 200g",
        imagen: "img/7506443107588.jpg"
    },

    "7506443105843": {
        nombre: "Flan Danette Twopack Snickers 200g",
        imagen: "img/7506443105843.jpeg"
    },

    "75012533": {
        nombre: "Flan Danette Twopack Vainilla 200g",
        imagen: "img/75012533.jpg"
    },

    "7503009664059": {
        nombre: "Arroz con leche Tia Sara Bote 200g",
        imagen: "img/7503009664059.jpg"
    },

    "7501030420835": {
        nombre: "Sandwich Lonchibon Doble Fibra 187g",
        imagen: "img/7501030420835.jpg"
    },

    "7501147562664": {
        nombre: "Sandwich Kirlunch Blanco Jamon y 2 Quesos 165g",
        imagen: "img/7501147562664.jpeg"
    },

    "7503012055066": {
        nombre: "Sandwich Kirlunch Triple Blanco Jamon Pavo 180g",
        imagen: "img/7503012055066.jpg"
    },

    "7503012055073": {
        nombre: "Sandwich Kirlunch Triple Integral Jamon Pavo 180g",
        imagen: "img/7503012055073.jpeg"
    },

    "7501147562688": {
        nombre: "Sandwich Kirlunch Triple Integral Pepperoni",
        imagen: "img/7501147562688.jpeg"
    },

    "7501954907610": {
        nombre: "Sandwich Delixia Clasico Integral",
        imagen: "img/7501954907610.jpg"
    },

    "7502271150734": {
        nombre: "Sandwich Delixia It Carnes Frias",
        imagen: "img/7502271150734.jpg"
    },

    "7501030420866": {
        nombre: "Sandwich Lonchibon Linaza 179g",
        imagen: "img/7501030420866.jpg"
    },

    "7501147560530": {
        nombre: "Cuernito Kirlunch Jamon y Queso 144g",
        imagen: "img/7501147560530.jpg"
    },

    "7501147586585": {
        nombre: "Cuernito Kirlunch Melts Jamon y Queso 166g",
        imagen: "img/7501147586585.jpg"
    },

    "7501147586592": {
        nombre: "Cuernito Kirlunch Melts Roll Pavo y Queso 170g",
        imagen: "img/7501147586592.jpeg"
    },

    "7501030496335": {
        nombre: "Cuernito Lonchibon Jalapeño 82g",
        imagen: "img/7501030496335.jpg"
    },

    "7501000166671": {
        nombre: "Cuernito Lonchibon Jamon y Queso 135g",
        imagen: "img/7501000166671.jpeg"
    },

    "7501030476931": {
        nombre: "Cuernito Lonchibon Philadelphia 150g",
        imagen: "img/7501030476931.jpg"
    },

    "7502271150765": {
        nombre: "Hamburguesa Delixia Carne y Tocino",
        imagen: "img/7502271150765.jpg"
    },

    "7501147578276": {
        nombre: "Panini Kirlunch Pierna 249g",
        imagen: "img/7501147578276.jpg"
    },

    "7503006183225": {
        nombre: "Baguette Kirlunch 3 Carnes y 1 Queso 231g",
        imagen: "img/7503006183225.jpg"
    },

     "7506443109377": {
        nombre: "Snack DANMIX Bote Hersheys 110g",
        imagen: "img/7506443109377.jpg"
    },


     "7506443101698": {
        nombre: "Snack DANMIX Bote MM 110g",
        imagen: "img/7506443101698.jpg"
    },


    "7501023542209": {
        nombre: "Burrito Chata Duo Chiliro 140g",
        imagen: "img/7501023542209.jpg"
    },

    "7501023542186": {
        nombre: "Burrito Chata Duo Deshebrada 140g",
        imagen: "img/7501023542186.jpg"
    },

    "7501023511106": {
        nombre: "Burrito Chata Duo Machaca Mexicana 140g",
        imagen: "img/7501023511106.jpg"
    },

    "7501023504238": {
        nombre: "Burrito Chata Mega Deshebrada 200g",
        imagen: "img/7501023504238.jpeg"
    },

    "7501040031090": {
        nombre: "Burrito El Cazo 1 Pz Barbacoa con Frijoles 110g",
        imagen: "img/7501040031090.jpg"
    },

    "7501040031083": {
        nombre: "Burrito El Cazo 1 Pz Carne Deshebrada con Frijoles 110g",
        imagen: "img/7501040031083.jpg"
    },

    "7501040035340": {
        nombre: "Burrito El Cazo 1 Pz Deshebrada con Frijoles en Salsa Morita 110g",
        imagen: "img/7501040035340.jpg"
    }

};


// BUSCAR PRODUCTO

function buscarProducto() {

    let codigo = document.getElementById("codigo").value.trim();

    let resultado = document.getElementById("resultado");

    if (productos[codigo]) {

        resultado.innerHTML = `
            <div class="producto">
                <h2>✅ Producto encontrado</h2>
                <h3>Código: ${codigo}</h3>
                <h2>${productos[codigo].nombre}</h2>
                <img src="${productos[codigo].imagen}" alt="Producto">
            </div>
        `;

    } else {

        resultado.innerHTML = `
            <div class="producto">
                <h2>❌ Código no encontrado</h2>
                <p>Verifique el código e intente nuevamente.</p>
            </div>
        `;
    }
}


// BUSCAR AL PRESIONAR ENTER

document.getElementById("codigo").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        buscarProducto();
    }

});