import { describe, expect, test } from "@jest/globals";
import { BookBuilder } from "../src/models/builders/book.builder";
import { ItemCategory } from "../src/models/item.model";

describe("BookBuilder", () => {
    test("should build a Book correctly", () => {
        const book = new BookBuilder()
            .setBookTitle("Edge of Eternity")
            .setAuthor("Dan Brown")
            .setGenre("Science Fiction")
            .setFormat("Paperback")
            .setLanguage("French")
            .setPublisher("Oxford Press")
            .setSpecialEdition("Signed Copy")
            .setPackaging("Eco-Friendly Packaging")
            .build();

        expect(book.getBookTitle()).toBe("Edge of Eternity");
        expect(book.getAuthor()).toBe("Dan Brown");
        expect(book.getGenre()).toBe("Science Fiction");
        expect(book.getFormat()).toBe("Paperback");
        expect(book.getLanguage()).toBe("French");
        expect(book.getPublisher()).toBe("Oxford Press");
        expect(book.getSpecialEdition()).toBe("Signed Copy");
        expect(book.getPackaging()).toBe("Eco-Friendly Packaging");
        expect(book.getCategory()).toBe(ItemCategory.BOOK);
    });

    test("should throw an error when a required field is missing", () => {
        expect(() => {
            new BookBuilder()
                .setBookTitle("Edge of Eternity")
                .setAuthor("Dan Brown")
                .build();
        }).toThrow();
    });

    test("should throw an error for an incorrect data type", () => {
        expect(() => {
            new BookBuilder()
                .setBookTitle(123 as any)
                .setAuthor("Dan Brown")
                .setGenre("Science Fiction")
                .setFormat("Paperback")
                .setLanguage("French")
                .setPublisher("Oxford Press")
                .setSpecialEdition("Signed Copy")
                .setPackaging("Eco-Friendly Packaging")
                .build();
        }).toThrow();
    });
});