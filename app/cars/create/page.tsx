"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import Joi from "joi";
import styles from "./createCar.module.css"

const carSchema = Joi.object({
    brand: Joi.string().max(20).required().messages({
            "string.empty": "Марка авто є обов'язковою",
            "string.max": "Максимальна довжина — {#limit} символів",
        }),
    year: Joi.number().integer().min(1990).max(2026).required().messages({
            "number.base": "Рік випуску повинен бути числом",
            "number.min": "Рік випуску повинен бути не раніше {#limit} року",
            "number.max": "Рік випуску не може перевищувати {#limit} рік",
            "any.required": "Рік випуску є обов'язковим",
        }),
    price: Joi.number().integer().min(0).max(1000000).required().messages({
            "number.base": "Ціна повинна бути числом",
            "number.min": "Ціна не може бути меншою за {#limit}",
            "number.max": "Ціна не може перевищувати {#limit} $",
            "any.required": "Ціна є обов'язковою",
        }),
});
type CarFormData = {
    brand: string;
    year: number;
    price: number;
};

export default function CreateCarForm() {
    const {register, handleSubmit, formState: { errors, isSubmitting },} = useForm<CarFormData>({resolver: joiResolver(carSchema), mode: "onChange",});

    const onSubmit = async (data: CarFormData) => {
        try {
            console.log("Валідація успішна, відправляемо данні:", data);
        } catch (err) {
            console.error(err);
        }
    };
    return (
        <div className={styles.container}>
            <Link href="/cars" className={styles.backLink}> ← Назад до списку</Link>
            <h2 className={styles.title}>Створення об'єкта car</h2>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Марка авто:</label>
                    <input type="text" className={styles.input}{...register("brand")}/>

                    {errors.brand && <p className={styles.errorText}>{errors.brand.message}</p>}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>Рік випуску (1990 - 2026):</label>
                    <input type="number" className={styles.input} {...register("year")}/>

                    {errors.year && <p className={styles.errorText}>{errors.year.message}</p>}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>Ціна ($):</label>
                    <input type="number" className={styles.input} {...register("price")}/>

                    {errors.price && <p className={styles.errorText}>{errors.price.message}</p>}
                </div>

                <button type="submit" disabled={isSubmitting} className={styles.submitButton}>
                    {isSubmitting ? "Збереження..." : "Зберегти"}
                </button>
            </form>
        </div>
    );
}