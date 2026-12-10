const request = require('supertest');
const app = require('./app');

test("check hello API", async () => {

    const response = await request(app).get('/hello');

    expect(response.statusCode).toBe(200);

    expect(response.body.message).toBe("hello student");

});