import logger from "../../util/logger";
import { Book } from "../Book.model";

export class BookBuilder {
    private bookTitle!: string;
    private author!: string;
    private genre!: string;
    private format!: string;
    private language!: string;
    private publisher!: string;
    private specialEdition!: string;
    private packaging!: string;

    public static newBuilder(): BookBuilder {
        return new BookBuilder();
    }

    public setBookTitle(bookTitle: string): BookBuilder {
        this.bookTitle = bookTitle;
        return this;
    }

    public setAuthor(author: string): BookBuilder {
        this.author = author;
        return this;
    }

    public setGenre(genre: string): BookBuilder {
        this.genre = genre;
        return this;
    }

    public setFormat(format: string): BookBuilder {
        this.format = format;
        return this;
    }

    public setLanguage(language: string): BookBuilder {
        this.language = language;
        return this;
    }

    public setPublisher(publisher: string): BookBuilder {
        this.publisher = publisher;
        return this;
    }

    public setSpecialEdition(specialEdition: string): BookBuilder {
        this.specialEdition = specialEdition;
        return this;
    }

    public setPackaging(packaging: string): BookBuilder {
        this.packaging = packaging;
        return this;
    }

    public build(): Book {
    const requiredFields = {
        bookTitle: this.bookTitle,
        author: this.author,
        genre: this.genre,
        format: this.format,
        language: this.language,
        publisher: this.publisher,
        specialEdition: this.specialEdition,
        packaging: this.packaging
    };

    for (const [field, value] of Object.entries(requiredFields)) {
        if (typeof value !== "string" || value.trim() === "") {
            logger.error(
                `BookBuilder: Invalid or missing required field: ${field}`
            );

            throw new Error(`Invalid or missing required field: ${field}`);
        }
    }

    return new Book(
        this.bookTitle,
        this.author,
        this.genre,
        this.format,
        this.language,
        this.publisher,
        this.specialEdition,
        this.packaging
    );
}
}

export default BookBuilder;