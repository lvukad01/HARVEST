import { Controller, Get, Query } from '@nestjs/common';
import { ListProductsDto } from './list-products.dto';
import { ProductsService } from './products.service';

@Controller('proizvodi')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  list(@Query() query: ListProductsDto) {
    return this.products.list(query);
  }
}
