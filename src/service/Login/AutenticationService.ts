import { IUserRequest } from "../../Interface/IUserInterface";
import { UsersRepositories } from "../../repositories/UsersRepositories";
import { getCustomRepository } from "typeorm";
import { compare, hash } from "bcryptjs";
import { sign } from "jsonwebtoken";


class AutenticationService{
    async execute({email, password}: IUserRequest){

        if(!email){
            throw new Error("E-mail incorreto");
        };
        if(!password){
            throw new Error("Senha incorreto");
        };

        const usersRepository = getCustomRepository(UsersRepositories);
        const user = await usersRepository.findOne({email,});
        if(!user){
            throw new Error("Email incorreto");
        }
        const passwordMatch = await compare(password, user?.password);
        
        if(!passwordMatch){
            throw new Error("Password incorret");
        };

        //Gerar token
        const token = sign(
            { email: email }, // Token payload
            "mobileFatec", // Secret key (should be moved to an environment variable)
            { subject: ("others"), expiresIn: "1d" } // Using user.id as the subject, and expiresIn instead of expressIn
          );
        return token;
    }
}

export {AutenticationService};