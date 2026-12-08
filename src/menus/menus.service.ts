
import { Injectable } from '@nestjs/common';
import { menus, Menu } from './menus.data.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];

  // แสดงรายการอาหารและกรองข้อมูล
  findAll(
    page: number,
    limit: number,
    shop?: string,
    maxPrice?: number,
  ) {
    let filtered = this.items;

    // กรองตามชื่อร้าน
    if (shop !== undefined) {
      filtered = filtered.filter(
        (item) => item.shop === shop,
      );
    }

    // กรองตามราคาสูงสุด
    if (maxPrice !== undefined) {
      filtered = filtered.filter(
        (item) => item.price <= maxPrice,
      );
    }

    return this.paginate(filtered, page, limit);
  }

  // ค้นหาจากชื่ออาหารและชื่อร้าน
  search(q: string, page: number, limit: number) {
    const keyword = q.toLowerCase();

    const filtered = this.items.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.shop.toLowerCase().includes(keyword),
    );

    return this.paginate(filtered, page, limit);
  }

  // แบ่งหน้า
  private paginate(items: Menu[], page: number, limit: number) {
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
