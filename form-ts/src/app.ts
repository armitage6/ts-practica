import layout from './templates/contact.html?raw'
import { addEventListener } from './events/eventForm';


export function app(root: HTMLElement) {
   root.innerHTML = layout
   
window.addEventListener('load', () => {
  addEventListener()
})

}