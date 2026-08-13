import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { Document } from "mongoose";
@Schema({id: false})
export class Topping
{
    @Prop({require: true})
    name!: string;
    @Prop({require: true})
    quantity!: number;
    @Prop({require: true})
    unit!: string;
}
export const ToppingSchema = SchemaFactory.createForClass(Topping)

@Schema({
    toJSON: {
        virtuals: true,
        transform: (doc, ret: Record<string, any>) =>
        {
            ret.id = ret.id.toString();
            delete ret._id;
            delete ret.__v;
        },
    },
})

export class Drink{
    @Prop({require: true})
    name!: string;
    @Prop({require: true})
    description!: string;
    @Prop({require: true})
    giaCoBan!: number;
    @Prop()
    imgUrl?:string;
    @Prop({default: false})
    isPopular!: boolean;
    @Prop({ type: [ToppingSchema], default: []})
    toppings!: Topping[];
    @Prop({require: true})
    authorEmail!: string;
}

export type DrinkDocument = Drink & Document;
export const DrinkSchema = SchemaFactory.createForClass(Drink);
