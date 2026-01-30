import { Request, Response} from "express";
import { AutenticationService } from "../../service/Login/AutenticationService";

class LoginController{
    async handle(request: Request , response: Response ){
        const { name, email, admin, password} = request.body;
        const autenticationService = new AutenticationService()
        const user = await autenticationService.execute({
            email,
            password
        });

        response.json(user);
    }
}
export {LoginController}