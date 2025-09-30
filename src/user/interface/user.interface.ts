export interface IUser{
    id: number;
    surname: string;
    name: string;
    patronymic?: string;
    login: string;
    password: string;
}