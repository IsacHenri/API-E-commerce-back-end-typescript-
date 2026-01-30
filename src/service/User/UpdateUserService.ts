import { IUserRequest } from "../../Interface/IUserInterface";
import { UsersRepositories } from "../../repositories/UsersRepositories";
import { getCustomRepository } from "typeorm";
import { hash } from "bcryptjs";

class UpdateUserService {
    async execute({ id, name,email,admin = false, password}: IUserRequest){ // Esta dizendo q vai seguir o padrão do IUserRequest sobre os tipos recebidos
        if (!email){
            throw new Error("Email incorreto");
        }
        const usersRepository = getCustomRepository(UsersRepositories);
        const userAlreadyExists = await usersRepository.findOne({
            id,
        });

        if(!userAlreadyExists){
            throw new Error("User not exists")
        }

        const passwordHash = await hash(password, 8);
        userAlreadyExists.name=name;
        userAlreadyExists.admin=admin;
        userAlreadyExists.updated_at=new Date();
        userAlreadyExists.password=passwordHash;
        return await usersRepository.update(id,userAlreadyExists);
    }
}

export{ UpdateUserService }