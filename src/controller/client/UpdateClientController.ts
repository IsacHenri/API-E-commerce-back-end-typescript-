import { Request, Response} from "express";
import { UpdateClientService } from "../../service/Client/UpdateClientService";

class UpdateClientController{
    async handle(request: Request, response: Response){
        const {name, phone, email,adress,neightboor,city, state} = request.body;
        const id = request.params.id;
        const updateClientService = new UpdateClientService;
        const client = await updateClientService.execute({
            id,
            name,
            phone,
            email,
            adress,
            neightboor,
            city,
            state
        });
        
        response.json({message: "Cliente atualizado com sucesso"});
    }
}
export { UpdateClientController};