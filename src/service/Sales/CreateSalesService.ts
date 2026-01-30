import { getCustomRepository } from "typeorm";
import { ISalesRequest } from "../../Interface/ISalesInterface";
import { SalesRepositories } from "../../repositories/SalesRepositories";

class CreateSalesService{
    async execute({ date, description, product, quantity, total, client}: ISalesRequest){
        if (!description){
            throw new Error("Descricao incorreta");
        }

        const salesRepository = getCustomRepository(SalesRepositories);
        const salesAlreadyExists = salesRepository.findOne(product);

        const sales = salesRepository.create({ date, description, product, quantity, total, client });
        await salesRepository.save(sales);

        var vsales = {
            date: date,
            description: description,
            product: product,
            quantity: quantity,
            total: total,
            client: client
        }

        return sales;
    }
}

export {CreateSalesService}