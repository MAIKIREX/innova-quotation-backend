// src/application/products/products.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, DeepPartial } from 'typeorm';

import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  /**
   * Mapea el DTO (numbers) a un objeto parcial de Product (strings en numeric)
   */
  private mapDtoToProductPartial(
    dto: CreateProductDto | UpdateProductDto,
  ): DeepPartial<Product> {
    return {
      name: dto.name,
      description: dto.description ?? null,
      unit: dto.unit ?? null,
      costReference:
        dto.costReference !== undefined && dto.costReference !== null
          ? dto.costReference.toString()
          : null,
      priceReference:
        dto.priceReference !== undefined && dto.priceReference !== null
          ? dto.priceReference.toString()
          : null,
      active:
        typeof dto.active === 'boolean'
          ? dto.active
          : undefined, // no pisar si viene undefined
    };
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const partial = this.mapDtoToProductPartial(createProductDto);

    // Si no mandaste active, por defecto true
    if (partial.active === undefined) {
      partial.active = true;
    }

    const product = this.productRepository.create(partial);
    return this.productRepository.save(product);
  }

  async findAll(): Promise<Product[]> {
    return this.productRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException(`Product with id "${id}" not found`);
    }

    return product;
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.findOne(id);

    const partial = this.mapDtoToProductPartial(updateProductDto);
    const updated = this.productRepository.merge(product, partial);

    return this.productRepository.save(updated);
  }

  async remove(id: string): Promise<void> {
    const product = await this.findOne(id);
    await this.productRepository.remove(product);
  }

  // 🔎 Buscador opcional
  async search(term: string): Promise<Product[]> {
    const like = `%${term}%`;
    return this.productRepository.find({
      where: [
        { name: ILike(like) },
        { description: ILike(like) },
        { unit: ILike(like) },
      ],
      order: { name: 'ASC' },
    });
  }
}
