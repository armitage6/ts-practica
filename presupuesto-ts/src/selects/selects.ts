






export const selects = () => {

    const form = document.querySelector<HTMLFormElement>('#form')!;
    const listSpent = document.querySelector<HTMLDivElement>('#list-spent')!;
     


    return {
        form,
        listSpent,
        
    }

}