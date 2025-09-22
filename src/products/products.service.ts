// src/products/products.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  // CREATE
  async create(createProductDto: CreateProductDto) {
    // Logic tạo SKU sẽ được thêm sau
    const { category, ...productData } = createProductDto;

    // Tìm category để lấy ID
    const categoryRecord = await this.prisma.category.findUnique({
      where: { name: category },
    });

    if (!categoryRecord) {
      throw new NotFoundException(`Category with name "${category}" not found.`);
    }

    return this.prisma.product.create({
      data: {
        ...productData,
        sku: 'TEMP-SKU', // Sẽ cập nhật logic này sau
        categoryId: categoryRecord.id,
      },
    });
  }

  // READ ALL (đã có)
  findAll() {
    return this.prisma.product.findMany({
      include: {
        category: true,
      },
    });
  }

  // READ ONE
  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!product) {
      throw new NotFoundException(`Product with ID "${id}" not found.`);
    }
    return product;
  }

  // UPDATE
  async update(id: string, updateProductDto: CreateProductDto) {
     const { category, ...productData } = updateProductDto;
     const categoryRecord = await this.prisma.category.findUnique({ where: { name: category } });

     if (!categoryRecord) {
        throw new NotFoundException(`Category with name "${category}" not found.`);
     }

    return this.prisma.product.update({
      where: { id },
      data: {
        ...productData,
        categoryId: categoryRecord.id
      },
    });
  }

  // DELETE
  remove(id: string) {
    return this.prisma.product.delete({
      where: { id },
    });
  }
}