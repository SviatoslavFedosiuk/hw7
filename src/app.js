import {products} from "./data.js";
import  productsTemplate  from "./products-template.hbs";


const listRef = document.querySelector(".list");
listRef.innerHTML = productsTemplate({products});