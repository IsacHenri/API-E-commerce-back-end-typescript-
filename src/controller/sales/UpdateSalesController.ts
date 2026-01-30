import { Request,Response } from "express";
import { UpdateSalesService } from "../../service/Sales/UpdateSalesService";

class UpdateSalesController{
    async handle(response:Response,request:Request){
        const {date, description, product,quantity,total, client} = request.body;
        const id = request.params.id;
        const updateSalesService = new UpdateSalesService;


        const sales = await updateSalesService.execute({
            id,
            date,
            description,
            product,
            quantity,
            total,
            client
        });

        response.json({message:"Venda atualizada com sucesso"});
    }
}
export {UpdateSalesController};