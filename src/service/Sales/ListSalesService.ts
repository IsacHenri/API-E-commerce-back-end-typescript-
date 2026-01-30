import { getCustomRepository } from "typeorm";
import { ISalesRequest } from "../../Interface/ISalesInterface";
import { SalesRepositories } from "../../repositories/SalesRepositories";

class ListSalesService{
    async execute(){
        const salesRepository = getCustomRepository(SalesRepositories);
        const salesAlreadyExists = salesRepository.find();


        const sales = [
            {
                "date":"date",
                "description":"description",
                "product":"product",
                "quantity":"quantity",
                "total":"total",
                "client":"client"
            },
        ];

        return salesAlreadyExists;
    }
}

export {ListSalesService}