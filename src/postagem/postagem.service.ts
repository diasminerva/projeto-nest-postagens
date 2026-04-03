import { Injectable } from '@nestjs/common';
import { CreatePostagemDto } from './dto/create-postagem.dto';
import { UpdatePostagemDto } from './dto/update-postagem.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Postagem } from './entities/postagem.entity';

@Injectable()
export class PostagemService {
  constructor(
  @InjectRepository(Postagem)
  private postagemRepository: Repository<Postagem>,
) {}
  create(createPostagemDto: CreatePostagemDto) {
  const novaPostagem = this.postagemRepository.create(createPostagemDto);
return this.postagemRepository.save(novaPostagem);
  }

  async findAll() {
  return this.postagemRepository.find();
}

  findOne(id: number) {
    return `This action returns a #${id} postagem`;
  }

  update(id: number, updatePostagemDto: UpdatePostagemDto) {
    return `This action updates a #${id} postagem`;
  }

  remove(id: number) {
    return `This action removes a #${id} postagem`;
  }
}
