import { Injectable, OnModuleInit } from "@nestjs/common";
import { DrinkRepository } from "./drink.repository.interface";
import { InjectModel } from "@nestjs/mongoose";
import { Drink, DrinkDocument } from "./entities/drink.entity";
import { Model, Types } from "mongoose";
import { CreateDrinkDto } from "./dto/create-drink.dto";
import { UpdateDrinkDto } from "./dto/update-drink.dto";
import {DRINKS} from './data/seed-drinks';


@Injectable()
export class MongooseDrinkRepository implements DrinkRepository, OnModuleInit{
    constructor(
        @InjectModel(Drink.name) private readonly drinkModel: Model<DrinkDocument>,

    ){}
    findOne(id: string): Promise<Drink | null> {
        return Types.ObjectId.isValid(id)? this.drinkModel.findById(id).exec(): Promise.resolve(null);
    }

    async onModuleInit(): Promise<void> {
        const count = await this.drinkModel.countDocuments();
        if(count === 0)
        {
            await this.drinkModel.insertMany(DRINKS);
        }
    }
    create(dto: CreateDrinkDto): Promise<Drink> {
        return this.drinkModel.create(dto);
    }
    findAll(keyword?: string): Promise<Drink[]> {
        const key = keyword?.trim();
        if(!key) return this.drinkModel.find().exec();
        return this.drinkModel.find({ name: {$regex: key, $options: 'i'}}).exec();
    }

    update(id: string, dto: UpdateDrinkDto): Promise<Drink | null> {
        if(!Types.ObjectId.isValid(id))
            {return Promise.resolve(null);}
        return this.drinkModel.findByIdAndUpdate(id, dto, {new: true}).exec();

    }

    remove(id: string): Promise<Drink | null> {
        if(!Types.ObjectId.isValid(id))
            {return Promise.resolve(null);}
        return this.drinkModel.findByIdAndDelete(id).exec();
    }
}