const ALLOWED_ROOM_TYPES = ['Entire home/apt', 'Shared room', 'Hotel room', 'Private room'];

export function buildListingFilters(query) {
  const { minPrice, maxPrice, roomType } = query;

  const min = minPrice === undefined || minPrice === '' ? undefined : Number(minPrice);
  const max = maxPrice === undefined || maxPrice === '' ? undefined : Number(maxPrice);

  if (
    (min !== undefined && (!Number.isFinite(min) || min < 0)) ||
    (max !== undefined && (!Number.isFinite(max) || max < 0))
  ) {
    throw new Error('INVALID_PRICE');
  }

  if (min !== undefined && max !== undefined && min > max) {
    throw new Error('INVALID_PRICE_RANGE');
  }

  const where = {};

  if (min !== undefined || max !== undefined) {
    where.price = {};

    if (min !== undefined) where.price.gte = min;
    if (max !== undefined) where.price.lte = max;
  }

  if (roomType !== undefined && roomType !== '') {
    if (!ALLOWED_ROOM_TYPES.includes(roomType)) {
      throw new Error('INVALID_ROOM_TYPE');
    }

    where.roomType = roomType;
  }

  return where;
}
