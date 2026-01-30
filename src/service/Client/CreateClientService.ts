import { IClientRequest } from "../../Interface/IClientInterface";
import { ClientsRepositories } from "../../repositories/ClientsRepositories";
import { getCustomRepository } from "typeorm";

class CreateClientService{
    async execute({name, phone, email, adress, neightboor, city, state}: IClientRequest){
        if(!email){
            throw new Error("Email está invalido.");
        }

        const clientsRepository = getCustomRepository(ClientsRepositories);
        const clientsAlreadyExists = await clientsRepository.findOne(email);

        if(clientsAlreadyExists){
            throw new Error("Client already exists");
        }

        const client = clientsRepository.create({name, phone, email, adress, neightboor, city, state});
        await clientsRepository.save(client);

        return client;
    }
}

export {CreateClientService}