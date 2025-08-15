
export const getEnvValue = (key: string) => {
    const value = process.env[key];
    if (value === undefined || value === null || value === '') {
        throw new Error(`Environment variable ${key} is not set`);
    }
    return value;
};