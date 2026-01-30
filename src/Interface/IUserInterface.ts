interface IUserRequest{
    id?: string;
    name?: string;
    email: string;
    admin?: boolean;  //(Representa q não é obrigatorio qnd for criado)
    password: string;
}

export{IUserRequest}