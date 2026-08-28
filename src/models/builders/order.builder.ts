import { IItem } from "../IItem";
import { Order } from "../Order.model";

export class OrderBuilder{
    private item!: IItem;
    private price!: number;
    private quantity!: number;
    private id!: string;

    public static newBuilder(): OrderBuilder{
        return new OrderBuilder();
    }

    public setItem(item: IItem): OrderBuilder {
        this.item = item;
        return this;
    }

    public setPrice(price: number): OrderBuilder {
        this.price = price;
        return this;
    }

    public setQuantity(quantity: number): OrderBuilder {
        this.quantity = quantity;
        return this;
    }

    public setId(id: string): OrderBuilder {
        this.id = id;
        return this;
    }

    public build(): Order {
    if (
        this.item == null ||
        this.price == null ||
        !Number.isFinite(this.price) ||
        this.quantity == null ||
        !Number.isFinite(this.quantity) ||
        this.id == null ||
        this.id.trim() === ""
    ) {
        throw new Error("Invalid or missing order fields");
    }

    return new Order(
        this.item,
        this.price,
        this.quantity,
        this.id
    );
}
}