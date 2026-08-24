import { CakeBuilder } from "../src/models/builders/cake.builder";
import { ItemCategory } from "../src/models/item.model";
import { describe, expect, test } from "@jest/globals";

describe("CakeBuilder", () => {
    test("should build a Cake correctly", () => {
        const cake = new CakeBuilder()
            .setType("Birthday")
            .setFlavor("Chocolate")
            .setFilling("Vanilla Cream")
            .setSize("Medium")
            .setLayers("2")
            .setFrostingType("Buttercream")
            .setFrostingFlavor("Chocolate")
            .setDecorationType("Sprinkles")
            .setDecorationColor("Rainbow")
            .setCustomMessage("Happy Birthday!")
            .setShape("Round")
            .setAllergies("None")
            .setSpecialIngredients("None")
            .setPackagingType("Box")
            .build();

        expect(cake.getType()).toBe("Birthday");
        expect(cake.getFlavor()).toBe("Chocolate");
        expect(cake.getFilling()).toBe("Vanilla Cream");
        expect(cake.getSize()).toBe("Medium");
        expect(cake.getLayers()).toBe("2");
        expect(cake.getFrostingType()).toBe("Buttercream");
        expect(cake.getFrostingFlavor()).toBe("Chocolate");
        expect(cake.getDecorationType()).toBe("Sprinkles");
        expect(cake.getDecorationColor()).toBe("Rainbow");
        expect(cake.getCustomMessage()).toBe("Happy Birthday!");
        expect(cake.getShape()).toBe("Round");
        expect(cake.getAllergies()).toBe("None");
        expect(cake.getSpecialIngredients()).toBe("None");
        expect(cake.getPackagingType()).toBe("Box");
        expect(cake.getCategory()).toBe(ItemCategory.CAKE);
    });

    test("should throw an error when a required field is missing", () => {
        expect(() => {
            new CakeBuilder()
                .setType("Birthday")
                .setFlavor("Chocolate")
                .build();
        }).toThrow();
    });

    test("should throw an error for an incorrect data type", () => {
        expect(() => {
            new CakeBuilder()
                .setType(123 as any)
                .setFlavor("Chocolate")
                .setFilling("Vanilla Cream")
                .setSize("Medium")
                .setLayers("2")
                .setFrostingType("Buttercream")
                .setFrostingFlavor("Chocolate")
                .setDecorationType("Sprinkles")
                .setDecorationColor("Rainbow")
                .setCustomMessage("Happy Birthday!")
                .setShape("Round")
                .setAllergies("None")
                .setSpecialIngredients("None")
                .setPackagingType("Box")
                .build();
        }).toThrow();
    });
});