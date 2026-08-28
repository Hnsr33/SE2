import { Toy } from "../Toy.model";
import logger from "../../util/logger";

export class ToyBuilder {
    private type!: string;
    private ageGroup!: string;
    private brand!: string;
    private material!: string;
    private batteryRequired!: string;
    private educational!: string;

    public static newBuilder(): ToyBuilder {
        return new ToyBuilder();
    }

    public setType(type: string): ToyBuilder {
        this.type = type;
        return this;
    }

    public setAgeGroup(ageGroup: string): ToyBuilder {
        this.ageGroup = ageGroup;
        return this;
    }

    public setBrand(brand: string): ToyBuilder {
        this.brand = brand;
        return this;
    }

    public setMaterial(material: string): ToyBuilder {
        this.material = material;
        return this;
    }

    public setBatteryRequired(batteryRequired: string): ToyBuilder {
        this.batteryRequired = batteryRequired;
        return this;
    }

    public setEducational(educational: string): ToyBuilder {
        this.educational = educational;
        return this;
    }

    public build(): Toy {
        const requiredFields = {
            type: this.type,
            ageGroup: this.ageGroup,
            brand: this.brand,
            material: this.material,
            batteryRequired: this.batteryRequired,
            educational: this.educational
        };

        for (const [field, value] of Object.entries(requiredFields)) {
            if (typeof value !== "string" || value.trim() === "") {
                logger.error(
                    `ToyBuilder: Invalid or missing required field: ${field}`
                );

                throw new Error(`Invalid or missing required field: ${field}`);
            }
        }

        return new Toy(
            this.type,
            this.ageGroup,
            this.brand,
            this.material,
            this.batteryRequired,
            this.educational
        );
    }
}

export default ToyBuilder;