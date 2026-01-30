import { ClientsRepositories } from "../../repositories/ClientsRepositories";
import { getCustomRepository } from "typeorm";

class DeleteClientService{
    async execute(id: string){
        const clientsRepository = getCustomRepository(ClientsRepositories);
        const clientsAlreadyExists = clientsRepository.findOne(id);

        if(!clientsAlreadyExists){
            throw new Error("Client not exists");
        }
        await clientsRepository.delete(id);
        
        var msg = {
            message:"Client de id: " + id + " excluido com sucesso"
        };
        return msg;
    }
}

export {DeleteClientService}