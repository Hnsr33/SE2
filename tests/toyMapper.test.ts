import { XMLToyMapper } from "../src/mappers/toy.mapper";
import { XMLOrderMapper } from "../src/mappers/TOYOrder.mapper";
import { Toy } from "../src/models/Toy.model";
import { describe, expect, test } from "@jest/globals";

describe("XML Mappers", () => {
    const validData = {
        OrderID: 5001,
        Type: "Plush Toy",
        AgeGroup: "13+",
        Brand: "FunTime",
        Material: "Fabric",
        BatteryRequired: "Yes",
        Educational: "Yes",
        Price: 247,
        Quantity: 7
    };

    test("should map XML data to a Toy", () => {
        const mapper = new XMLToyMapper();

        const toy = mapper.map(validData);

        expect(toy).toBeInstanceOf(Toy);
        expect(toy.getType()).toBe("Plush Toy");
        expect(toy.getAgeGroup()).toBe("13+");
        expect(toy.getBrand()).toBe("FunTime");
        expect(toy.getMaterial()).toBe("Fabric");
        expect(toy.getBatteryRequired()).toBe("Yes");
        expect(toy.getEducational()).toBe("Yes");
    });

    test("should map XML data to an Order containing a Toy", () => {
        const toyMapper = new XMLToyMapper();
        const orderMapper = new XMLOrderMapper(toyMapper);

        const order = orderMapper.map(validData);

        expect(order.getId()).toBe("5001");
        expect(order.getPrice()).toBe(247);
        expect(order.getQuantity()).toBe(7);

        expect(order.getItem()).toBeInstanceOf(Toy);

        const toy = order.getItem() as Toy;

        expect(toy.getType()).toBe("Plush Toy");
        expect(toy.getBrand()).toBe("FunTime");
    });

    test("should throw when a required Toy field is missing", () => {
        const mapper = new XMLToyMapper();

        const invalidData = {
            ...validData,
            Type: ""
        };

        expect(() => mapper.map(invalidData)).toThrow();
    });

    test("should throw when price is invalid", () => {
        const toyMapper = new XMLToyMapper();
        const orderMapper = new XMLOrderMapper(toyMapper);

        const invalidData = {
            ...validData,
            Price: "abc"
        };

        expect(() => orderMapper.map(invalidData)).toThrow();
    });
});