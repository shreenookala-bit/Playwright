import{test} from '@playwright/test';

test('url test',async({})=>{
    console.log('Url page test');
})

test.skip('login test', {tag:'@sanity'},async({})=>{
    console.log('Login test');
})

test('Homepage test',async({})=>{
    console.log('Home page test');
})

test('search page test', {tag:'@sanity'},async({})=>{
    console.log('Search page test');
});

test.describe('Search scenario test',() =>{
test('search page ',async({})=>{
    console.log('Search page test');
});

test('search cart test', {tag:'@sanity'},async({})=>{
    console.log('Search Cart test');
})
});