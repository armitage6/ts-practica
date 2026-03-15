import layout from './templates/component.html?raw'
import { loadBudgat, eventListeners } from './events/billsEvents';


export function app(root: HTMLElement) {
   root.innerHTML = layout
  
   loadBudgat();
  
   eventListeners();

}
