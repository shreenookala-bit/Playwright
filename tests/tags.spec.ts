import{test,Page,chromium,Browser} from '@playwright/test';

test('title test',{ tag: '@home'},async({})=>{
    console.log('title test');
})

test('url test @regression',async({})=>{
    console.log('Url test');
})

test('login test', {tag:'@sanity'},async({})=>{
    console.log('Login test');
})

test('cart open test',{
    tag:['@cart','@regression'],
    annotation : [{type:'issue', description :'https://jira.abc.com/BUG123'},
                 {type:'flaky' ,description :'this test is getting failed 3 times out of 10 times...'},]
                },
 async({})=>{
      console.log('Cart open test with BUG 123');
 });