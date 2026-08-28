import { JSONBookMapper } from "../src/mappers/book.mapper";
import { JSONOrderMapper } from "../src/mappers/JSONOrder.mapper";
import { Book } from "../src/models/Book.model";
import { describe, expect, test } from "@jest/globals";

describe("JSON Mappers", () => {
    const validData = {
        "Order ID": "2001",
        "Book Title": "Edge of Eternity",
        "Author": "Dan Brown",
        "Genre": "Science Fiction",
        "Format": "Paperback",
        "Language": "French",
        "Publisher": "Oxford Press",
        "Special Edition": "Signed Copy",
        "Packaging": "Eco-Friendly Packaging",
        "Price": "12",
        "Quantity": "5"
    };

    test("should map JSON data to a Book", () => {
        const mapper = new JSONBookMapper();

        const book = mapper.map(validData);

        expect(book).toBeInstanceOf(Book);
        expect(book.getBookTitle()).toBe("Edge of Eternity");
        expect(book.getAuthor()).toBe("Dan Brown");
        expect(book.getGenre()).toBe("Science Fiction");
        expect(book.getFormat()).toBe("Paperback");
        expect(book.getLanguage()).toBe("French");
        expect(book.getPublisher()).toBe("Oxford Press");
        expect(book.getSpecialEdition()).toBe("Signed Copy");
        expect(book.getPackaging()).toBe("Eco-Friendly Packaging");
    });

    test("should map JSON data to an Order containing a Book", () => {
        const bookMapper = new JSONBookMapper();
        const orderMapper = new JSONOrderMapper(bookMapper);

        const order = orderMapper.map(validData);

        expect(order.getId()).toBe("2001");
        expect(order.getPrice()).toBe(12);
        expect(order.getQuantity()).toBe(5);

        expect(order.getItem()).toBeInstanceOf(Book);

        const book = order.getItem() as Book;

        expect(book.getBookTitle()).toBe("Edge of Eternity");
        expect(book.getAuthor()).toBe("Dan Brown");
    });

    test("should throw when a required Book field is missing", () => {
        const mapper = new JSONBookMapper();

        const invalidData = {
            ...validData,
            "Book Title": ""
        };

        expect(() => mapper.map(invalidData)).toThrow();
    });

    test("should throw when quantity is invalid", () => {
        const bookMapper = new JSONBookMapper();
        const orderMapper = new JSONOrderMapper(bookMapper);

        const invalidData = {
            ...validData,
            "Quantity": "abc"
        };

        expect(() => orderMapper.map(invalidData)).toThrow();
    });
});