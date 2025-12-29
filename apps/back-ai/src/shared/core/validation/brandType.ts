


export type BrandT<
  T,
  Brand extends string,
  Tag extends string = '',
> = T & { _brand: Brand, _tag: Tag }

