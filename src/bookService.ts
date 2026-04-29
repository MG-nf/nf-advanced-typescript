import type { Book, BookPreview, EntityId, BookCreatePayload, BookUpdatePayload, ApiResponse, IsbnParts } from "./types/book";

// import books from "./books.json" with { type: "json" };


async function fetchBooks(): Promise<ApiResponse<BookPreview[]>> {
    const response: ApiResponse<BookPreview[]> = {
        status: 200,
        message: "ok",
        data: [{
            id: 0,
            title: "Moby Dick",
            author: "Herman Melville"
        },
        {
            id: 1,
            title: "Ulysses",
            author: "James Joyce"
        }]
    };

    return Promise.resolve(response);
}
console.log("fetchBooks:");
console.log(fetchBooks());


function fetchBook(id: EntityId): Promise<ApiResponse<Book>> {
    const response: ApiResponse<Book> = {
        status: 200,
        message: "ok",
        data: {
            id: id, // todo: actually look for book with given id
            createdAt: new Date(),
            updatedAt: new Date(),
            isbn: [978, "0132", "350884"],
            isAvailable: true,
            title: "Moby Dick",
            author: "Herman Melville"
        }
    };

    return Promise.resolve(response);
}
console.log("fetchBook:");
console.log(fetchBook(0));


function createBook(payload: BookCreatePayload): Promise<ApiResponse<Book>> {

    console.log(payload); // todo: actually use the payload

    const response: ApiResponse<Book> = { 
        status: 200,
        message: "ok",
        data: {
            id: 2,
            createdAt: new Date(),
            updatedAt: new Date(),
            isbn: [978, "0132", "350884"],
            isAvailable: true,
            title: "The Light Fantastic",
            author: "Terry Pratchett"
        }
    };

    return Promise.resolve(response);
}

const newBook: BookCreatePayload = {
    title: "The Light Fantastic",
    author: "Terry Pratchett",
    isbn: [978, "0132", "350884"],
    isAvailable: true

}
console.log("newBook:");
console.log(createBook(newBook));


function updateBook(id: EntityId, changes: BookUpdatePayload): Promise<ApiResponse<Book>> {

    console.log(changes); // todo: actually use the changeset

    const response: ApiResponse<Book> = { // todo: something should be done here
        status: 200,
        message: "ok",
        data: {
            id: id, // todo
            createdAt: new Date(),
            updatedAt: new Date(),
            isbn: [978, "0132", "350884"],
            isAvailable: true,
            title: "The Light Fantastic",
            author: "Pterry Pratchett"
        }
    };

    return Promise.resolve(response);
}

const updatedBook: BookUpdatePayload = {
    author: "Pterry Pratchett"
}
console.log("updateBook:");
console.log(updateBook(2, updatedBook));


function parseIsbn(isbn: string): IsbnParts {

    //do something that actually makes sense
    
    const isbnArray = isbn.split("-");
    const isbnPart1 = parseInt(isbnArray[0]);
    const isbnPart2 = isbnArray[1] .slice(0, 4);
    const isbnPart3 = isbnArray[1] .slice(5);


    return [
        isbnPart1,
        isbnPart2,
        isbnPart3
    ] as IsbnParts;
}
console.log("parseIsbn:");
console.log(parseIsbn("978-0132350884"));