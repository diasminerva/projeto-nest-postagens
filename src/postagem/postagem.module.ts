import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Postagem } from './entities/postagem.entity';
import { PostagemService } from './postagem.service';
import { PostagemController } from './postagem.controller';
import { Tema } from '../tema/entities/tema.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Postagem, Tema])],
  controllers: [PostagemController],
  providers: [PostagemService],
})
export class PostagemModule {}