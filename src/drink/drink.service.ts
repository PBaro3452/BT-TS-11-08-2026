import { Injectable, NotFoundException,Inject } from '@nestjs/common';
import { Drink, } from './entities/drink.entity';
import { CreateDrinkDto } from './dto/create-drink.dto';
import { UpdateDrinkDto } from './dto/update-drink.dto';
import { DRINK_REPOSITORY, type DrinkRepository } from './drink.repository.interface';


@Injectable()
export class DrinkService  {
constructor(
    @Inject(DRINK_REPOSITORY) private readonly repo: DrinkRepository,
) {}
   
    create(dto: CreateDrinkDto): Promise<Drink>
    {
        return this.repo.create(dto);
    }

    findAll(keyword?: string): Promise<Drink[]>
    {
        const key = keyword?.trim();
        return this.repo.findAll(keyword);
    }
    async findOne(id: string): Promise<Drink>
    {
        const drink = await this.repo.findOne(id);
        if(!drink) throw new NotFoundException(`Drink with id ${id} not found `);
        return drink;
    }
    async update(id: string, dto: UpdateDrinkDto): Promise<Drink>
    {
        const drink = await this.repo.update(id, dto);
        if(!drink) throw new NotFoundException(`Drink with id ${id} not found `);
        return drink;
    }
    async remove(id: string): Promise<Drink>
    {
        const drink = await this.repo.remove(id);
        if(!drink) throw new NotFoundException(`Drink with id ${id} not found `);
        return drink;

}
}