import type {Prisma} from '@prisma/client';

type ProductWithDecimalPrice = {price: Prisma.Decimal};

export type SerializedProduct<T extends ProductWithDecimalPrice> = Omit<T, 'price'> & {
  price: number;
};

export function serializeProduct<T extends ProductWithDecimalPrice>(product: T): SerializedProduct<T> {
  const {price, ...rest} = product;

  return {...rest, price: price.toNumber()} as SerializedProduct<T>;
}

export function serializeProducts<T extends ProductWithDecimalPrice>(products: T[]): SerializedProduct<T>[] {
  return products.map(serializeProduct);
}

type OrderWithDecimalAmounts = {
  total: Prisma.Decimal;
  items: Array<{unitPrice: Prisma.Decimal}>;
};

export type SerializedOrder<T extends OrderWithDecimalAmounts> = Omit<T, 'total' | 'items'> & {
  total: number;
  items: Array<Omit<T['items'][number], 'unitPrice'> & {unitPrice: number}>;
};

export function serializeOrder<T extends OrderWithDecimalAmounts>(order: T): SerializedOrder<T> {
  const {total, items, ...rest} = order;

  return {
    ...rest,
    total: total.toNumber(),
    items: items.map(({unitPrice, ...item}) => ({...item, unitPrice: unitPrice.toNumber()}))
  } as SerializedOrder<T>;
}

export function serializeOrders<T extends OrderWithDecimalAmounts>(orders: T[]): SerializedOrder<T>[] {
  return orders.map(serializeOrder);
}
