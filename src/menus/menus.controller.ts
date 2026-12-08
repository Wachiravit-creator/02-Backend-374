
import {
  Controller,
  Get,
  Query,
  BadRequestException,
} from '@nestjs/common';

import { MenusService } from './menus.service.js';

@Controller('v1/menus')
export class MenusController {
  constructor(
    private readonly menusService: MenusService,
  ) {}

  // ค้นหาอาหาร
  @Get('search')
  search(
    @Query('q') q?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q');
    }

    this.validatePagination(pageNumber, limitNumber);

    return this.menusService.search(
      q,
      pageNumber,
      limitNumber,
    );
  }

  // แสดงรายการอาหารและกรองข้อมูล
  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    let maxPriceNumber: number | undefined;

    if (maxPrice !== undefined) {
      maxPriceNumber = Number(maxPrice);

      if (
        !Number.isInteger(maxPriceNumber) ||
        maxPriceNumber < 0
      ) {
        throw new BadRequestException(
          'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป',
        );
      }
    }

    this.validatePagination(pageNumber, limitNumber);

    return this.menusService.findAll(
      pageNumber,
      limitNumber,
      shop,
      maxPriceNumber,
    );
  }

  // ตรวจสอบ Pagination
  private validatePagination(page: number, limit: number) {
    if (!Number.isInteger(page) || page < 1) {
      throw new BadRequestException(
        'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป',
      );
    }

    if (
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 50
    ) {
      throw new BadRequestException(
        'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50',
      );
    }
  }
}
