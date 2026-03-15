import type { ObjSearch, ObjSearchGlobal } from "../types/typs";
import {departamentos} from '../db/db'
import { displayObjUI, displayError } from '../ui/searchUI';



const objSearch : ObjSearch = {
    ciudad: '',
    year: 0,
    min: 0,
    max: 0,
    habitaciones: 0,
    tipo: '',
    fachada: '',
}

export const getObjSearch = () => {
    return {...objSearch};
}

export const setObjSearch = <K extends keyof ObjSearch>(
  key: K,
  value: ObjSearch[K]
) => {

  if(key === 'year' || key === 'min' || key ==='max' || key === 'habitaciones' ){
    objSearch[key] =  Number(value) as ObjSearch[K];;
    return;
  }

   objSearch[key] = value;

  
};



export const filterObjSearch = () => {
    const result = departamentos.filter(filterCity).filter(filterYear).filter(filterMin).filter(filterMax).filter(filterRoom).filter(filterType).filter(filterFront);

    const HTMLresult = document.querySelector<HTMLDivElement>('#resultado');
    if(result.length){
        displayObjUI(HTMLresult!, result);
    }else{
      displayError(HTMLresult!);
    }
}



const filterCity = (departamentos : ObjSearchGlobal) =>{

  if(objSearch.ciudad){
    return departamentos.ciudad === objSearch.ciudad;
  }

  return departamentos;

}
const filterYear = (departamentos : ObjSearchGlobal) =>{

  if(objSearch.year){
    return departamentos.year === objSearch.year;
  }

  return departamentos;

}
const filterMin = (departamentos : ObjSearchGlobal) =>{

  if(objSearch.min){
    return departamentos.precio >= objSearch.min;
  }

  return departamentos;

}
const filterMax = (departamentos : ObjSearchGlobal) =>{

  if(objSearch.max){
    return departamentos.precio <= objSearch.max;
  }

  return departamentos;

}
const filterRoom = (departamentos : ObjSearchGlobal) =>{

  if(objSearch.habitaciones){
    return departamentos.habitaciones === objSearch.habitaciones;
  }

  return departamentos;

}
const filterType = (departamentos : ObjSearchGlobal) =>{

  if(objSearch.tipo){
    return departamentos.tipo === objSearch.tipo;
  }

  return departamentos;

}
const filterFront = (departamentos : ObjSearchGlobal) =>{

  if(objSearch.fachada){
    return departamentos.fachada === objSearch.fachada;
  }

  return departamentos;

}