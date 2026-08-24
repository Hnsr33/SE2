import { Toy } from "../Toy.model";
import logger from "../../util/logger";

export class ToyBuilder {
    private type!: string;
    private ageGroup!: string;
    private brand!: string;
    private material!: string;
    private batteryRequired!: string;
    private educational!: string;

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
        const fields = {
            type: this.type,
            ageGroup: this.ageGroup,
            brand: this.brand,
            material: this.material,
            batteryRequired: this.batteryRequired,
            educational: this.educational
        };

        for (const [field, value] of Object.entries(fields)) {
            if (typeof value !== "string" || value.trim() === "") {
                logger.error(`ToyBuilder: Missing required field when building Toy object: ${field}`);
                throw new Error(`Missing required field: ${field}`);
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