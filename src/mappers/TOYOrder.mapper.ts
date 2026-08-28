import { IItem } from "../models/IItem";
import { IOrder } from "../models/IOrder";
import { OrderBuilder } from "../models/builders/order.builder";
import { IMapper } from "./IMapper";

export class XMLOrderMapper implements IMapper<any, IOrder> {

    constructor(
        private itemMapper: IMapper<any, IItem>
    ) {}

    map(data: any): IOrder {
        const item = this.itemMapper.map(data);

        return OrderBuilder.newBuilder()
            .setId(String(data.OrderID))
            .setPrice(Number(data.Price))
            .setQuantity(Number(data.Quantity))
            .setItem(item)
            .build();
    }
}