import { selectFunc } from '../select/select';
import { getObjSearch, setObjSearch, filterObjSearch } from '../state/searchSate';
import type { ObjSearch, ObjSearchGlobal } from '../types/typs';





const hanldClick = (e: Event) => {
  if (!(e.target instanceof HTMLSelectElement)) return;
  
  const name = e.target.name as keyof ObjSearch;
  setObjSearch(name, e.target.value);


  filterObjSearch();
}










export const eventListeners = () => {
    const { ciudad, year, min, max, habitaciones, tipo, fachada, result } = selectFunc();

    ciudad?.addEventListener('change', hanldClick);
    year?.addEventListener('change', hanldClick);
    min?.addEventListener('change', hanldClick);
    max?.addEventListener('change', hanldClick);
    habitaciones?.addEventListener('change', hanldClick);
    tipo?.addEventListener('change', hanldClick);
    fachada?.addEventListener('change', hanldClick);


}