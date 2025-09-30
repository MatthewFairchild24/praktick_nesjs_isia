import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity('users')
export class User { 
    @PrimaryGeneratedColumn()
    id: number;

    @Column({length: 100})
    surname: string;

    @Column({length: 100})
    name: string;

    @Column({length: 100, nullable: true})
    patronymic: string;

    @Column({length: 60})
    login: string;

    @Column({length: 80})
    password: string;


}