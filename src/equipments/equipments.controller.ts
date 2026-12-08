
import {
  Controller,
  Get,
  Query,
  BadRequestException,
} from '@nestjs/common';

import { EquipmentsService } from './equipments.service.js';

@Controller('v1/equipments')
export class EquipmentsController {
  constructor(
    private readonly equipmentsService: EquipmentsService,
  ) {}

  // ค้นหาอุปกรณ์
  @Get('search')
  search(
    @Query('q') q: string = '',
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNumber = page === undefined ? 1 : Number(page);
    const limitNumber = limit === undefined ? 10 : Number(limit);

    if (
      !Number.isInteger(pageNumber) ||
      pageNumber < 1 ||
      !Number.isInteger(limitNumber) ||
      limitNumber < 1
    ) {
      throw new BadRequestException('Invalid page or limit');
    }

    return this.equipmentsService.search(
      q,
      pageNumber,
      Math.min(limitNumber, 50),
    );
  }

  // แสดงรายการทั้งหมดและกรองข้อมูล
  @Get()
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('type') type?: string,
    @Query('status') status?: string,
  ) {
    const pageNumber = page === undefined ? 1 : Number(page);
    const limitNumber = limit === undefined ? 10 : Number(limit);

    const validTypes = [
      'camera',
      'laptop',
      'sensor',
      'projector',
    ];

    const validStatuses = [
      'available',
      'borrowed',
      'repair',
    ];

    // ตรวจสอบประเภท
    if (type !== undefined && !validTypes.includes(type)) {
      throw new BadRequestException('Invalid equipment type');
    }

    // ตรวจสอบสถานะ
    if (
      status !== undefined &&
      !validStatuses.includes(status)
    ) {
      throw new BadRequestException('Invalid equipment status');
    }

    // ตรวจสอบ Pagination
    if (
      !Number.isInteger(pageNumber) ||
      pageNumber < 1 ||
      !Number.isInteger(limitNumber) ||
      limitNumber < 1
    ) {
      throw new BadRequestException('Invalid page or limit');
    }

    return this.equipmentsService.findAll(
      pageNumber,
      Math.min(limitNumber, 50),
      type,
      status,
    );
  }
}
