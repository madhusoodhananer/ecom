import { DataSource } from 'typeorm';
import { getEnvValue } from '../config/env.utils';
import mysqlConfig from './mysql.config';

export const createTypeOrmConfig = () => {
    return {
        type: 'mysql',
        host: getEnvValue('DB_HOST'),
        port: Number(getEnvValue('DB_PORT')) || 3306,
        username: getEnvValue('DB_USERNAME'),
        password: getEnvValue('DB_PASSWORD'),
        database: getEnvValue('DB_NAME'),
        entities: mysqlConfig.entities,
        migrations: [`${__dirname}/../migrations/*.{js,ts}`],
        migrationsRun: false,
        synchronize: getEnvValue('DB_SYNCHRONIZE') === 'true',
        logging: getEnvValue('DB_LOGGING') === 'true' || true,
        ssl: getEnvValue('DB_SSL') === 'true' ? { rejectUnauthorized: false } : false,
        extra: {
            connectionLimit: Number(getEnvValue('DB_CONNECTION_LIMIT')) || 10,
            acquireTimeout: Number(getEnvValue('DB_ACQUIRE_TIMEOUT')) || 60000,
            timeout: Number(getEnvValue('DB_TIMEOUT')) || 60000,
        },
    };
};

export const dataSource = new DataSource({
    type: 'mysql',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '3306'),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities: [`${__dirname}/../**/*.entity.{js,ts}`],
    migrations: [`${__dirname}/../migrations/*.{js,ts}`],
    migrationsRun: false,
    synchronize: process.env.NODE_ENV === 'development',
    logging: process.env.NODE_ENV === 'development',
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
    extra: {
        connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT || '10'),
        acquireTimeout: parseInt(process.env.DB_ACQUIRE_TIMEOUT || '60000'),
        timeout: parseInt(process.env.DB_TIMEOUT || '60000'),
    },
});

export default createTypeOrmConfig;
