import { getCustomRepository } from "typeorm";
import { ISalesRequest } from "../../Interface/ISalesInterface";
import { SalesRepositories } from "../../repositories/SalesRepositories";

class UpdateSalesService{
    async execute({ id, date, description, product, quantity, total, client}: ISalesRequest){
        if (!description){
            throw new Error("Descricao incorreto");
        }

        const salesRepository = getCustomRepository(SalesRepositories);
        const salesAlreadyExists = await salesRepository.findOne(id);

        if(!salesAlreadyExists){
            throw new Error("Sales not exists");
        }

        salesAlreadyExists.date = new Date(date);
        

        var vsales = {
            id: id,
            date: date,
            description: description,
            product: product,
            quantity: quantity,
            total: total,
            client: client
        }

        return vsales;
    }
}

export {UpdateSalesService}