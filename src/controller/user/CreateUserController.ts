import { Request, Response } from "express";
import { CreateUserService } from "../../service/User/CreateUserService"; // ../ é usado pra sair da pasta

class CreateUserController {
  async handle(request: Request, response: Response) {
    const { name, email, admin, password } = request.body;
    const createUserService = new CreateUserService;
    const user = await createUserService.execute({ // esse await é uma função async de espera
      name,
      email,
      admin,
      password,
    });

    response.json(user);
  }
}
export { CreateUserController };