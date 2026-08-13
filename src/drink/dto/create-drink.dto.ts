export class ToppingDto
{
    name!: string;
    quantity!: number;
    unit!: string;
}

export class CreateDrinkDto
{
    name!: string;
    description! : string;
    giaCoBan! : number;
    imgUrl?: string;
    isPopular?: boolean;
    topping?: ToppingDto[];
    authorEmail!: string;
}