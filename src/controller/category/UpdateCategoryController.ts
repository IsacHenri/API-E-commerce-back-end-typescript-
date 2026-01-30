import { Request, Response } from "express";
import { UpdateCategoryService } from "../../service/Category/UpdateCategoryService";

class UpdateCategoryController{
    async handle(request: Request, response: Response){
        const { name, description } = request.body;
        const id = request.params.id;
        const updateCategoryService = new UpdateCategoryService;

        const user = await updateCategoryService.execute({
            id,
            name,
            description
        });

        response.json({message:"Categoria atualizado com sucesso"});
    }
}
export {UpdateCategoryController};