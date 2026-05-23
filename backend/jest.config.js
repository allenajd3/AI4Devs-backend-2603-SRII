module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    testEnvironmentOptions: {
        env: { NODE_ENV: 'test' },
    },
};