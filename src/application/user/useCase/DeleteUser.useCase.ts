import User from "../../../domain/user/entities/user.entity";
import { UserRepository } from "../../../domain/user/repositories/user.repository";

class DeleteUserUseCase{

    constructor(
        private userRepository: UserRepository
    ){}

    async execute(id: number): Promise<void>{
        return this.userRepository.delete(id);
    }

}

export default DeleteUserUseCase;