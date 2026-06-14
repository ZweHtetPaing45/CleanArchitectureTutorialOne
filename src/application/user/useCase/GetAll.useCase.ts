import User from "../../../domain/user/entities/user.entity";
import { UserRepository } from "../../../domain/user/repositories/user.repository";

class GetAllUserUseCase{

    constructor(
        private userRepository: UserRepository
    ){}

    async execute(): Promise<User | null>{
        return await this.userRepository.findAll();
    }

}

export default GetAllUserUseCase;