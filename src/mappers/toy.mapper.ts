import { Toy } from "../models/Toy.model";
import { ToyBuilder } from "../models/builders/toy.builder";
import { IMapper } from "./IMapper";

export class XMLToyMapper implements IMapper<any, Toy> {

    map(data: any): Toy {
        return ToyBuilder.newBuilder()
            .setType(String(data.Type))
            .setAgeGroup(String(data.AgeGroup))
            .setBrand(String(data.Brand))
            .setMaterial(String(data.Material))
            .setBatteryRequired(String(data.BatteryRequired))
            .setEducational(String(data.Educational))
            .build();
    }
}