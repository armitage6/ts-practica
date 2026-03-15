
import { productos } from "../db/db";


export const curseUI = (listProducts : HTMLDivElement) => {
    

  listProducts.innerHTML = '';

    productos.forEach((item) => {

        const {  id, nombre, descripcion, precio, img} = item;

        const div = document.createElement('DIV');
        div.classList.add("products")

        div.innerHTML = `
                <div class="img-product">
                    <img src="./img/${img}.jpg" alt="img">
                </div>

                <div class="text-product">
                    <h3>${nombre}</h3>
                    <p>${descripcion}</p>

                    <p class="price">$<span>${precio}</span></p>
                    <a  data-id="${id}" class="btn agregar-carrito" href="#">Agregar Al Carrito</a>
                </div>

        `
        listProducts?.appendChild(div);

    })

}