export interface Car {
    id: number;
    brand: string;
    price: number;
    year: number;
}

const API_BASE_URL = 'http://bigbird.space/carsAPI/v1';

export async function getAllCars(): Promise<Car[]> {
    try {
        const res = await fetch(`${API_BASE_URL}/cars`, {
            cache: 'no-store',
        });
        if (!res.ok) {
            new Error('Не вдалося завантажити автомобілі');
        }
        return res.json();
    }
    catch (error) {
        console.error('Помилка при отриманні авто:', error);
        return [];
    }
}

export async function createCar(carData: Omit<Car, 'id'>): Promise<boolean> {
    try {
        const res = await fetch(`${API_BASE_URL}/cars`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(carData),
        });
        return res.ok;

    }
    catch (error) {
        console.error('Помилка при створенні авто:', error);
        return false;
    }
}