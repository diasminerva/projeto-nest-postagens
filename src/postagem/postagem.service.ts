import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePostagemDto } from './dto/create-postagem.dto';
import { UpdatePostagemDto } from './dto/update-postagem.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Postagem } from './entities/postagem.entity';

@Injectable()
export class PostagemService {
  constructor(
    @InjectRepository(Postagem)
    private postagemRepository: Repository<Postagem>,
  ) {}

  async findAll(): Promise<Postagem[]> {
    return await this.postagemRepository.find();
  }

  async findById(id: number): Promise<Postagem> {
    const postagem = await this.postagemRepository.findOne({
      where: { id },
    });

    if (!postagem) {
      throw new HttpException('Postagem não encontrada!', HttpStatus.NOT_FOUND);
    }

    return postagem;
  }

  async findByTitulo(titulo: string): Promise<Postagem[]> {
    return await this.postagemRepository.find({
      where: {
        titulo: ILike(`%${titulo}%`),
      },
    });
  }

  async create(postagem: CreatePostagemDto): Promise<Postagem> {
    const novaPostagem = this.postagemRepository.create(postagem);
    return await this.postagemRepository.save(novaPostagem);
  }

  async update(postagem: UpdatePostagemDto): Promise<Postagem> {
    await this.findById(postagem.id);

    const postagemAtualizada = this.postagemRepository.create(postagem);
    return await this.postagemRepository.save(postagemAtualizada);
  }

  async delete(id: number) {
    await this.findById(id);
    await this.postagemRepository.delete(id);
  }
}