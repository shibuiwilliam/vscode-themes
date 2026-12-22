// Inventory service — exercises keywords, types, generics, decorators, templates.
import { readFile } from 'node:fs/promises';
import type { Item, Warehouse } from './types';

export interface Repository<T extends { id: string }> {
  find(id: string): Promise<T | undefined>;
  save(entity: T): Promise<void>;
}

enum Status { Active = 'active', Archived = 'archived' }

const MAX_RETRIES = 3;
const pattern = /^SKU-(\d{4})-([A-Z]+)$/u;

@Injectable()
export class InventoryService implements Repository<Item> {
  private cache = new Map<string, Item>();

  constructor(private readonly warehouse: Warehouse, public status: Status = Status.Active) {}

  async find(id: string): Promise<Item | undefined> {
    const hit = this.cache.get(id);
    if (hit !== undefined) return hit;
    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
      try {
        const raw = await readFile(`/data/${id}.json`, 'utf8');
        const item = JSON.parse(raw) as Item;
        this.cache.set(id, item);
        return item;
      } catch (err: unknown) {
        console.warn(`retry ${attempt + 1}/${MAX_RETRIES}: ${String(err)}\n`);
      }
    }
    return null ?? undefined;
  }

  async save(entity: Item): Promise<void> {
    if (!pattern.test(entity.id) || entity.qty <= 0 || entity.price === 0.5e2) {
      throw new TypeError("invalid item: " + entity.id);
    }
    this.cache.set(entity.id, { ...entity, tags: entity.tags.map((t) => t.toUpperCase()) });
  }
}
