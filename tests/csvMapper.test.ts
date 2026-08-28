import { CSVCakeMapper } from "../src/mappers/cake.mapper";
import { CSVOrderMapper } from "../src/mappers/CSVOrder.mapper";
import { Cake } from "../src/models/Cake.model";
import { describe, expect, test } from "@jest/globals";

describe("CSV Mappers", () => {
    const validRow = [
        "1001",
        "Birthday",
        "Chocolate",
        "Vanilla Cream",
        "Medium",
        "2",
        "Buttercream",
        "Chocolate",
        "Sprinkles",
        "Rainbow",
        "Happy Birthday!",
        "Round",
        "None",
        "None",
        "Box",
        "25",
        "3"
    ];

    test("should map CSV data to a Cake", () => {
        const mapper = new CSVCakeMapper();

        const cake = mapper.map(validRow);

        expect(cake).toBeInstanceOf(Cake);
        expect(cake.getType()).toBe("Birthday");
        expect(cake.getFlavor()).toBe("Chocolate");
        expect(cake.getFilling()).toBe("Vanilla Cream");
        expect(cake.getCustomMessage()).toBe("Happy Birthday!");
        expect(cake.getPackagingType()).toBe("Box");
    });

    test("should map CSV data to an Order containing a Cake", () => {
        const cakeMapper = new CSVCakeMapper();
        const orderMapper = new CSVOrderMapper(cakeMapper);

        const order = orderMapper.map(validRow);

        expect(order.getId()).toBe("1001");
        expect(order.getPrice()).toBe(25);
        expect(order.getQuantity()).toBe(3);

        expect(order.getItem()).toBeInstanceOf(Cake);

        const cake = order.getItem() as Cake;

        expect(cake.getType()).toBe("Birthday");
        expect(cake.getFlavor()).toBe("Chocolate");
    });

    test("should throw when a required Cake field is missing", () => {
        const mapper = new CSVCakeMapper();

        const invalidRow = [...validRow];
        invalidRow[1] = "";

        expect(() => mapper.map(invalidRow)).toThrow();
    });

    test("should throw when price is invalid", () => {
        const cakeMapper = new CSVCakeMapper();
        const orderMapper = new CSVOrderMapper(cakeMapper);

        const invalidRow = [...validRow];
        invalidRow[15] = "abc";

        expect(() => orderMapper.map(invalidRow)).toThrow();
    });
});