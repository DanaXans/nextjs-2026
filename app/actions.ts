'use server';

import { createCar, Car } from '@/services/cars';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createCarAction(formData: FormData) {
    const brand = (formData.get('brand') as string)?.trim();
    const year = Number(formData.get('year'));
    const price = Number(formData.get('price'));

    if (!brand || brand.length > 20) {
        return { error: 'Марка обовʼязкова (макс. 20 символів)' };
    }

    if (isNaN(year) || year < 1990 || year > 2026) {
        return { error: 'Рік повинен бути в діапазоні від 1990 до 2026' };
    }

    if (isNaN(price) || price < 0 || price > 1000000) {
        return { error: 'Ціна повинна бути від 0 до 1 000 000' };
    }

    const newCar: Omit<Car, 'id'> = { brand, year, price };

    const success = await createCar(newCar);

    if (success) {
        revalidatePath('/cars');
        redirect('/cars');
    } else {
        return { error: 'Не вдалося створити автомобіль через API. Перевірте формат даних.' };
    }
}