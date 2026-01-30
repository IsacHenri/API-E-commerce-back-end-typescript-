import { getCustomRepository } from "typeorm";
import { SalesRepositories } from "../../repositories/SalesRepositories";

class DeleteSalesService{
    async execute(id: string){
        const salesRepository = getCustomRepository(SalesRepositories);
        const salesAlreadyExists = salesRepository.findOne(id);

        if(!salesAlreadyExists){
            throw new Error("Sales not exists");
        }

        await salesRepository.delete(id);
        
        var msg = {
            message:"Sales excluido com sucesso"
        }
        return msg;
    }
}

export {DeleteSalesService}