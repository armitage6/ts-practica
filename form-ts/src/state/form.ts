import type { ObjFormId, ObjForm, OjbId } from "../types/typs"


let objForm : ObjForm  = {
  
  name: '',
  lastname: '',
  tel: '',
  email: '',
  password: '',
  pais: '',
  client: false,
  provider: false,
}
let objFormId : ObjFormId  = {
  id: 0,
  name: '',
  lastname: '',
  tel: '',
  email: '',
  password: '',
  pais: '',
  client: false,
  provider: false,
}


export const getObjForm = () : ObjForm => {
    return {...objForm};
}

export const setObjForm = (key: string, value: string | boolean) => {
    if (objForm.hasOwnProperty(key)) {
        (objForm as any)[key] = value;
    }
}

export const getObjFormID = () => {
    
    return {...objFormId}
    
}
export const setObjFormID = (obj : ObjForm, id : OjbId) => {
    
     const newBbjFormId: ObjFormId = {
    ...obj,
    id
  }
  objFormId = newBbjFormId;
    
}

export const voidFormid = () : void => {
    let objFormVoid : ObjFormId  = {
        id: 0,
        name: '',
        lastname: '',
        tel: '',
        email: '',
        password: '',
        pais: '',
        client: false,
        provider: false,
    }

    objFormId = objFormVoid

}
export const voidForm = () : void => {
    let objFormVoid : ObjForm  = {
        
        name: '',
        lastname: '',
        tel: '',
        email: '',
        password: '',
        pais: '',
        client: false,
        provider: false,
    }

    objForm = objFormVoid

}
