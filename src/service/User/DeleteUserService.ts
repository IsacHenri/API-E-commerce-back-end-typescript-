import { UsersRepositories } from "../../repositories/UsersRepositories";
import { getCustomRepository } from "typeorm";

class DeleteUserService{
    async execute(id: string){
        const usersRepository = getCustomRepository(UsersRepositories);
        const userAlreadyExists = usersRepository.findOne(id);

        if(!userAlreadyExists){
            throw new Error("User not exists");
        }
        await usersRepository.delete(id);
        var msg = {
            message:"Registro excluido com sucesso"
        }
        return msg;
    }
}

export{DeleteUserService}