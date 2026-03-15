import layout from './templates/select.html?raw'
import { eventListeners } from './events/eventSearch';
import { displayObjUI , displayDates} from './ui/searchUI';
import { selectFunc } from './select/select';
import { departamentos } from './db/db';


export function app(root: HTMLElement) {
   root.innerHTML = layout
   const {result} =selectFunc()
   displayObjUI(result!, departamentos);
   displayDates();


   eventListeners();
}