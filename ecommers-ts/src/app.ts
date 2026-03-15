import layout from './template/ecommers.html?raw'
import { curseUI } from './ui/curseUI'
import { handledClickEventsSelect } from './events/addCurse';


export function App(root: HTMLElement) {
   root.innerHTML =layout

   const listProducts = root.querySelector<HTMLDivElement>('.list-products');
     if (!listProducts) return

   curseUI(listProducts);

    handledClickEventsSelect(listProducts);

}