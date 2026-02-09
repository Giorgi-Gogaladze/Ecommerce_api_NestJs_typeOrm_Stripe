import Joi from "joi";

export const configValidtionSchema = Joi.object({
    DB_PORT: Joi.number().default(5432),
    DB_HOST: Joi.string().default("localhost"),
    POSTGRES_USER: Joi.string().default("dev_user"),
    POSTGRES_PASSWORD: Joi.string().default("dev_password"),
    POSTGRES_DB: Joi.string().default("ecommerce_db"),
})