export type EntityId = string | number;

export type TimeStamped = {
    createdAt: Date,
    updatedAt: Date
}

export type HasId = {
    id: EntityId
}

export type IsbnParts = [number, string, string];

export type BookFields = {
    title: string,
    author: string, //todo: author type
    isbn: IsbnParts,
    isAvailable: boolean
}

export type Book = HasId & TimeStamped & BookFields;

export type BookCreatePayload = Omit<Book, "id" | "createdAt" | "updatedAt">;

export type BookUpdatePayload = Partial<BookCreatePayload>;

export type BookPreview = Pick<Book, "id" | "title" | "author">;

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

