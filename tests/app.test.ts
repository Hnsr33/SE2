/*
import {FinanceCalculator, Order, OrderManagement, Validator} from "../src/app";
import { describe, it, expect, afterEach, beforeAll, beforeEach, jest } from '@jest/globals';

describe("OrderManagement", () => {
    // before all, new validator and new calculator
    // before each, new order managemer
    let validator: Validator;
    let calc: FinanceCalculator;
    let orderManager: OrderManagement;
    let baseValidator: (order: Order) => void; 
 
    beforeAll(() => {
        validator = new Validator([]);
        calc = new FinanceCalculator();
    });

    beforeEach(() => {
        baseValidator = validator.validate;
        validator.validate = jest.fn();
        orderManager = new OrderManagement(validator, calc);
    });

    afterEach(() => {
        validator.validate = baseValidator;
    });

    it("should add an order", () => {
        // Arrange
        const item = "Sponge"
        const price = 15;

        // Act
        orderManager.addOrder(item, price);

        // Assert
        expect(orderManager.getOrders()).toEqual([{id: 1, item, price}]);
    });

    it("should get an order", () => {
        // Arrange
        const item = "Sponge"
        const price = 15;

        // Act
        orderManager.addOrder(item, price);

        // Assert
        expect(orderManager.getOrder(1)).toEqual({id: 1, item, price});
    });

    it("should call finance calculator getRevenue method", () => {            // Arrange           const item = "Sponge"
        const item = "Sponge"
        const price = 15;
        orderManager.addOrder(item, price);
        const spy = jest.spyOn(calc, 'getRevenue');
        
        // Act
        orderManager.getRevenue();
        // Assert
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith([{id: 1, item, price}]);
        expect(spy).toHaveReturnedWith(price);
    });

    it("should throw addition exception if validator does not pass", () => {
        // Arrange
        const item = "Sponge"
        const price = 15;
        (validator.validate as jest.Mock).mockImplementation(() => { 
            throw new Error("Validation failed"); 
        });

        // Act & Assert
        orderManager.addOrder(item, price);
        expect(() => orderManager.addOrder(item, price)).toThrow("[OrderManagement] Error adding order: Validation failed");
    });
});

describe("FinanceCalculator", () => {
    it("should calculate revenue", () => {
        // Arrange
        const calc = new FinanceCalculator();
        const orders = [
            { id: 1, item: "Sponge", price: 15 },
            { id: 2, item: "Soap", price: 5 }
        ];

        // Act
        const revenue = calc.getRevenue(orders);

        // Assert
        expect(revenue).toBe(20);
    });

    it("should get the average buy power", () => {
        // Arrange
        const calc = new FinanceCalculator();
        const orders = [
            { id: 1, item: "Sponge", price: 15 },
            { id: 2, item: "Soap", price: 5 }
        ];

        // Act
        const averageBuyPower = calc.getAverageBuyPower(orders);

        // Assert
        expect(averageBuyPower).toBeCloseTo(10, 5); // Allowing a small margin of error
    });
});
*/