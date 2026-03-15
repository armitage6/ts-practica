import { getFormElements } from "../shared/dom";
import { errorUI, deleteAlert, validationObjForm } from "../ui/erroUI";
import { getObjForm, setObjForm, voidForm , getObjFormID, setObjFormID, voidFormid} from "../state/form";

const dateForm = (e: Event) => {
    const target = e.target
    
    if (!(target instanceof HTMLInputElement) && !(target instanceof HTMLSelectElement)) return
  


    if ( target.type !== 'checkbox' && target.value.trim() === '') {
        errorUI(`El ${target.name} no valido`, target.parentElement!);
        setObjForm(target.name, '');
        validationObjForm(getObjForm());
        return;
   }


   if(target.name === 'email' && !validationemail(target.name)){
        errorUI(`Email mal escrito`, target.parentElement!);
        setObjForm(target.name, '');
        validationObjForm(getObjForm());
   }

    deleteAlert(target.parentElement!);

    const valueType = target.type === 'checkbox' ? target.checked : target.value;

    setObjForm(target.name, valueType);

    validationObjForm(getObjForm());
  
}





const formSubmit = (e : Event) =>{
    e.preventDefault();
    const target = e.target;

    if(!(target instanceof HTMLFormElement)) return;

    const id = Date.now();
    setObjFormID(getObjForm(), id);

    console.log(getObjFormID());
    console.log(getObjForm());

    voidFormid();
    voidForm();
    target.reset();
    validationObjForm(getObjFormID());

    

}

 const validationemail = (email : string) => {

    const regex = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/;
    const result = regex.test(email);
    return result;

}



export const addEventListener = () => {
  const {
    nameInput,
    lastnameInput,
    telInput,
    emailInput,
    passwordInput,
    paisInput,
    clientInput,
    providerInput,
    form,
  } = getFormElements()

 

  nameInput?.addEventListener('blur', dateForm)
  lastnameInput?.addEventListener('blur', dateForm)
  telInput?.addEventListener('blur', dateForm)
  emailInput?.addEventListener('blur', dateForm)
  passwordInput?.addEventListener('blur', dateForm)
  paisInput?.addEventListener('blur', dateForm)
  clientInput?.addEventListener('blur', dateForm)
  providerInput?.addEventListener('blur', dateForm);

  form?.addEventListener('submit', formSubmit)
}
