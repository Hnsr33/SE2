/*
// SOLID Principles:

import logger from "./util/logger";

// Single Responsibility Principle (SRP)
// Open /Closed Principle (OCP)
// Liskov Substitution Principle (LSP)
// Interface Segregation Principle (ISP)
// Dependency Inversion Principle (DIP)
export interface Order{
    id: number;
    item: string;
    price: number;
}

export class OrderManagement{
    // get orders, store orders, add orders
    private orders: Order[] = [];
    constructor(private validator: IValidator, private calculator: ICalculator) {
        logger.debug("OrderManagement instance created");
    }
    getOrders(){
        return this.orders;
    }
    addOrder(item: string, price: number){
        try{
            const order: Order = { id: this.orders.length + 1, item, price };
            this.validator.validate(order);
            this.orders.push(order);
        }
        catch (error: any) {
            throw new Error("[OrderManagement] Error adding order: " + error.message);
        }
    }
    getOrder(id: number){
        const order = this.getOrders().find(order => order.id === id);
        if (!order) {
            logger.warn(`Order with ID ${id} not found.`);
        }
        return order;
    }
    getRevenue(){
        return this.calculator.getRevenue(this.getOrders());
    }
    getAverageBuyPower(){
        return this.calculator.getAverageBuyPower(this.getOrders());
    }
}

export class PremiumOrderManagement extends OrderManagement{
    getOrder(id: number): Order | undefined {
        console.log("Alert: Premium order management is being used.");
        return super.getOrder(id);
    }
}

interface IValidator{
    validate(order : Order): void;
}

interface IPossibleItems{
    getPossibleItems(): string[];
}

export class Validator implements IValidator{

    constructor(private rules : IValidator[]) {

    }

    validate(order: Order): void {
        this.rules.forEach(rule => rule.validate(order));
    }
}

export class ItemValidator implements IValidator, IPossibleItems{
    getPossibleItems(): string[] {
        return ItemValidator.possibleItems;
    }
    private static possibleItems = [
        "Sponge",
        "Chocolate",
        "Fruit",
        "Red Velvet",
        "Birthday",
        "Carrot",
        "Marble",
        "Coffee",
    ];
    validate(order: Order) {
        if (!ItemValidator.possibleItems.includes(order.item)) {
            throw new Error(`Invalid item. Must be one of: ${ItemValidator.possibleItems.join(", ")}`);
        } 
    }
}

export class MaxPriceValidator implements IValidator{
    validate(order: Order) {
        if (order.price > 100) {
            logger.error(`Invalid price for item ${order.item}`);
            throw new Error("Invalid price. Must not exceed 100.");
        }
    }
}

export class PriceValidator implements IValidator{
    validate(order: Order) {
        if (order.price <= 0) {
            throw new Error("Invalid price. Must be a positive number.");
        }
    }
}

interface ICalculator{
    getRevenue(orders: Order[]): number;
    getAverageBuyPower(orders: Order[]): number;
}

export class FinanceCalculator implements ICalculator{
    // Calculate Total Revenue directly and average Buy Power
    public getRevenue(orders: Order[]){
        return orders.reduce((total, order) => total + order.price, 0);
    }

    public getAverageBuyPower(orders: Order[]){
        return orders.length === 0 ? 0 : this.getRevenue(orders) / orders.length;
    }
}
*/