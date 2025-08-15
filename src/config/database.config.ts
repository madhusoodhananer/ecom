import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { getEnvValue } from "./env.utils";

// Base database configuration template
const createBaseConfig = (type: "mysql" | "postgres", defaultPort: number): TypeOrmModuleOptions => ({
    type,
    host: getEnvValue("DB_HOST"),
    port: Number(getEnvValue("DB_PORT")) || defaultPort,
    username: getEnvValue("DB_USERNAME"),
    password: getEnvValue("DB_PASSWORD"),
    database: getEnvValue("DB_NAME"),
    entities: [`${__dirname}/../**/*.entity.{js,ts}`],
    logging: true,
});

// Development configuration
export const developmentConfig = (): TypeOrmModuleOptions => {
    const dbType = process.env.DB_TYPE as "mysql" | "postgres";
    const defaultPort = dbType === "mysql" ? 3306 : 5432;

    return {
        ...createBaseConfig(dbType, defaultPort),
        synchronize: true, // Always true for development
        logging: true,
    };
};

// Production configuration
export const productionConfig = (): TypeOrmModuleOptions => {
    const dbType = process.env.DB_TYPE as "mysql" | "postgres";
    const defaultPort = dbType === "mysql" ? 3306 : 5432;

    return {
        ...createBaseConfig(dbType, defaultPort),
        synchronize: false, // Always false for production
        logging: false, // Disable logging in production
    };
};

// Get configuration based on environment
export const getDatabaseConfig = (): TypeOrmModuleOptions => {
    const environment = process.env.NODE_ENV || "development";

    switch (environment) {
        case "production":
            return productionConfig();
        case "development":
        default:
            return developmentConfig();
    }
}; 