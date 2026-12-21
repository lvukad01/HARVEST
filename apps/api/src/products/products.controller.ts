import { Controller, Get, Query } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator';
import { ListProductsDto } from './list-products.dto';
import { ProductsService } from './products.service';

@Controller('proizvodi')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Public()
  @Get()
  list(@Query() query: ListProductsDto) {
    return this.products.list(query);
  }

  @Public()
  @Get('filteri')
  filters() {
    return this.products.filters();
  }
}
