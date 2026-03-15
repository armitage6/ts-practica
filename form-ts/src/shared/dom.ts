
export const getFormElements = () => {
  const form = document.querySelector<HTMLFormElement>('#form')
  const nameInput = document.querySelector<HTMLInputElement>('#name')
  const lastnameInput = document.querySelector<HTMLInputElement>('#lastname')
  const telInput = document.querySelector<HTMLInputElement>('#tel')
  const emailInput = document.querySelector<HTMLInputElement>('#email')
  const passwordInput = document.querySelector<HTMLInputElement>('#password')
  const paisInput = document.querySelector<HTMLInputElement>('#pais')
  const clientInput = document.querySelector<HTMLInputElement>('#client')
  const providerInput = document.querySelector<HTMLInputElement>('#provider')

  return {
    form,
    nameInput,
    lastnameInput,
    telInput,
    emailInput,
    passwordInput,
    paisInput,
    clientInput,
    providerInput,
  }
}