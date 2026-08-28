import { IItem } from "../models/IItem";
import { IOrder } from "../models/IOrder";
import { OrderBuilder } from "../models/builders/order.builder";
import { IMapper } from "./IMapper";

export class JSONOrderMapper implements IMapper<any, IOrder> {
    constructor(
        private itemMapper: IMapper<any, IItem>
    ) {}

    map(data: any): IOrder {
        const item: IItem = this.itemMapper.map(data);

        return OrderBuilder.newBuilder()
            .setId(data["Order ID"])
            .setPrice(parseInt(data["Price"]))
            .setQuantity(parseInt(data["Quantity"]))
            .setItem(item)
            .build();
    }
}