import { IItem } from "../models/IItem";
import { IOrder } from "models/IOrder";
import { OrderBuilder } from "../models/builders/order.builder";
import { IMapper } from "./IMapper";

export class CSVOrderMapper implements IMapper<string[], IOrder>{
    constructor(private itemMapper: IMapper<string[], IItem>) {
    }
    map(data: string[]): IOrder {
        const item: IItem = this.itemMapper.map(data);
        return OrderBuilder.newBuilder()
                            .setId(data[0])
                            .setQuantity(parseInt(data[data.length - 1]))
                            .setPrice(parseInt(data[data.length - 2]))
                            .setItem(item)
                            .build();
    }
}