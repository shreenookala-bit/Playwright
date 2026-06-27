import{test}from '@playwright/test';

test.beforeAll(async()=>{
    console.log('Before All -- Connect to DB');
});
test.beforeEach(async()=>{
    console.log('BeforeEach -- Login to App');
});

test.afterEach(async()=>{
 console.log('BeforeEach -- Logout the App');
});

test.afterAll(async()=>{
    console.log('AfterAll -- Disconnect from DB');
});

test('Title page test',async({})=>{
    console.log(' Title page test')
});

test('Login  page test',async({})=>{
    console.log('Login Page test')
});