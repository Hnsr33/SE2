import { describe, expect, test } from "@jest/globals";
import { ToyBuilder } from "../src/models/builders/toy.builder";
import { ItemCategory } from "../src/models/item.model";

describe("ToyBuilder", () => {
    test("should build a Toy correctly", () => {
        const toy = new ToyBuilder()
            .setType("Plush Toy")
            .setAgeGroup("13+")
            .setBrand("FunTime")
            .setMaterial("Fabric")
            .setBatteryRequired("Yes")
            .setEducational("Yes")
            .build();

        expect(toy.getType()).toBe("Plush Toy");
        expect(toy.getAgeGroup()).toBe("13+");
        expect(toy.getBrand()).toBe("FunTime");
        expect(toy.getMaterial()).toBe("Fabric");
        expect(toy.getBatteryRequired()).toBe("Yes");
        expect(toy.getEducational()).toBe("Yes");
        expect(toy.getCategory()).toBe(ItemCategory.TOY);
    });

    test("should throw an error when a required field is missing", () => {
        expect(() => {
            new ToyBuilder()
                .setType("Plush Toy")
                .setAgeGroup("13+")
                .build();
        }).toThrow();
    });

    test("should throw an error for an incorrect data type", () => {
        expect(() => {
            new ToyBuilder()
                .setType(123 as any)
                .setAgeGroup("13+")
                .setBrand("FunTime")
                .setMaterial("Fabric")
                .setBatteryRequired("Yes")
                .setEducational("Yes")
                .build();
        }).toThrow();
    });
});