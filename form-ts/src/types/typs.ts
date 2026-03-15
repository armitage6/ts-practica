

export type ObjForm = {
    name: string
    lastname: string
    tel: string
    email: string
    password: string
    pais: string
    client: boolean
    provider: boolean
}

export type ObjFormId = ObjForm &{
    id: number
}

export type OjbId = ObjFormId['id'];