// src/products/dto/create-product.dto.ts
import { IsString, IsNotEmpty, IsNumber, Min, IsOptional, IsArray } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  category: string; // Tạm thời dùng tên, sau này sẽ nâng cấp lên ID

  @IsNumber()
  @Min(0)
  price: number;

  @IsNumber()
  @Min(0)
  quantity: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  barcode?: string;
  
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  images?: string[];
}