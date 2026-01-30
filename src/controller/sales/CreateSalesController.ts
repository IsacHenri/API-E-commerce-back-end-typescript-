import { Request,Response } from "express";
import { CreateSalesService } from "../../service/Sales/CreateSalesService";

class CreateSalesController{
    async handle(response:Response,request:Request){
        const {date, description, product,quantity,total, client} = request.body;
        const createSalesService = new CreateSalesService;

        const sales = await createSalesService.execute({
            date,
            description,
            product,
            quantity,
            total,
            client,
        });

        response.json(sales);
    }
}
export {CreateSalesController};