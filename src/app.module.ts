import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { AppController } from './app.controller';


const typeOrmConfig:TypeOrmModuleOptions = {
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: '111',
  database: 'isia_db',
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: true,
  logging:true,
};
 

@Module({
  imports: [
    TypeOrmModule.forRoot(typeOrmConfig),
    UserModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
