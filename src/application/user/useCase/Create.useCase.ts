import User from "../../../domain/user/entities/user.entity";
import { UserRepository } from "../../../domain/user/repositories/user.repository";
import bcrypt from 'bcrypt';


class CreateUserUseCase{

    constructor(
        private userRepository: UserRepository
    ){}

    async execute(user: User): Promise<User>{

        const hashPassword = await bcrypt.hash(user.password,10);

        user.password = hashPassword;

        return await this.userRepository.create(user);
    }
}

export default CreateUserUseCase;