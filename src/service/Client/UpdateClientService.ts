import { getCustomRepository } from "typeorm";
import { IClientRequest } from "../../Interface/IClientInterface";
import { ClientsRepositories } from "../../repositories/ClientsRepositories";

class UpdateClientService{
    async execute({id, name, phone, email, adress, neightboor, city, state}: IClientRequest){
        if(!email){
            throw new Error("Email está invalido.");
        }

        const clientsRepository = getCustomRepository(ClientsRepositories);

        const clientsAlreadyExists = await clientsRepository.findOne({id});

        if(!clientsAlreadyExists){
            throw new Error("Client not exists");
        }

        clientsAlreadyExists.name = name;
        clientsAlreadyExists.phone = phone;
        clientsAlreadyExists.email = email;
        clientsAlreadyExists.adress = adress;
        clientsAlreadyExists.neightboor = neightboor;
        clientsAlreadyExists.city = city;
        clientsAlreadyExists.state = state;
        clientsAlreadyExists.updated_at = new Date();
        var vclient = {
            id: id,
            name: name,
            phone: phone,
            email: email,
            adress: adress,
            neightboor: neightboor,
            city: city,
            state: state
        };

        return await clientsRepository.update(id, clientsAlreadyExists);
    }
}
export {UpdateClientService}