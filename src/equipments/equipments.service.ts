
import { Injectable } from '@nestjs/common';
import { equipments } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  private items = [...equipments];

  // แสดงรายการอุปกรณ์และกรองข้อมูล
  findAll(
    page: number,
    limit: number,
    type?: string,
    status?: string,
  ) {
    let filtered = this.items;

    // กรองตามประเภทอุปกรณ์
    if (type !== undefined) {
      filtered = filtered.filter(
        (item) => item.type === type,
      );
    }

    // กรองตามสถานะอุปกรณ์
    if (status !== undefined) {
      filtered = filtered.filter(
        (item) => item.status === status,
      );
    }

    return this.paginate(filtered, page, limit);
  }

  // ค้นหาจากชื่ออุปกรณ์
  search(q: string, page: number, limit: number) {
    const keyword = q.toLowerCase();

    const filtered = this.items.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );

    return this.paginate(filtered, page, limit);
  }

  // แบ่งหน้าและจัดรูปแบบผลลัพธ์
  private paginate(
    items: typeof this.items,
    page: number,
    limit: number,
  ) {
    const start = (page - 1) * limit;

    return {
      data: items.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: items.length,
        totalPages: Math.ceil(items.length / limit),
      },
    };
  }
}
