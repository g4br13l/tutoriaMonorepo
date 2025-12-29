

// immutable function
export const imt = <T>(obj: T): Readonly<T> => Object.freeze(obj)
