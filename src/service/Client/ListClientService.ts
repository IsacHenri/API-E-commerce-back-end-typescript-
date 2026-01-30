import { getCustomRepository } from "typeorm";
import { ClientsRepositories } from "../../repositories/ClientsRepositories";

class ListClientService{
    async execute(){

        const clientsRepository = getCustomRepository(ClientsRepositories);

        const clients = await clientsRepository.find();
        var vclients = [
            {
                name: "jose",
                phone: "11993444",
                email: "jose@gmail.com",
                adress: "Ruinha",
                neightboor: "Nao sei",
                city: "Mogi",
                state: "SP"
            },{
                name: "jose",
                phone: "11993444",
                email: "jose@gmail.com",
                adress: "Ruinha",
                neightboor: "Nao sei",
                city: "Mogi",
                state: "SP"
            }
        ];

        return clients;
    }
}

export {ListClientService}