import { Request, Response } from "express";
import { UpdateUserService } from "../../service/User/UpdateUserService";

class UpdateUserController {
    async handle(request: Request, response: Response) {
        const { name, email, admin, password } = request.body;
        const id = request.params.id;
        const updateUserService = new UpdateUserService;
        const user = await updateUserService.execute({ // esse await é uma função async de espera
          id,
          name,
          email,
          admin,
          password,
        });
    
        response.json({message:"Usuario "+ user +" atualizado com sucesso"});
      }
    }
export { UpdateUserController };