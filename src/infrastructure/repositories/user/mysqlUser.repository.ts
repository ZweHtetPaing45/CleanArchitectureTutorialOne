import { UserRepository } from "../../../domain/user/repositories/user.repository";
import User from "../../../domain/user/entities/user.entity";
import { pool } from "../../database/mysql";

export class MySQLUserRepository implements UserRepository{

    async create(user: User): Promise<User>{
        const [result]: any = await pool.query('insert into user(name,email,password) values (?,?,?)',[user.name,user.email,user.password]);

        return new User(
            result.insertId,
            user.name,
            user.email,
            user.password
        );
    }

    async findById(id: number): Promise<User | null>{
        const [result]: any = await pool.query('select * from user where id = ?',[id]);

        if(result.length === 0) return null;

        const user = result[0];

        return new User(
            user.id,
            user.name,
            user.email,
            user.password
        )
    }

    async findAll(): Promise<User | null> {
        const [result]: any = await pool.query('select * from user');

        if(result.length === 0) return null;

        return result.map((user: any)=>{
            return new User(
                user.id,
                user.name,
                user.email,
                user.password
            )
        })
    }

    async update(id: number,user: User): Promise<User>{
        await pool.query('update user set name = ?,email = ? where id = ?',[user.name,user.email,id]);

        return user;
    }

    async delete(id: number): Promise<void>{
        await pool.query('delete from user where id = ?',[id]);
    }
}