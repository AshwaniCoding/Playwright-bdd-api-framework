import {Given, When, Then} from '../support/helper';

Given("user set the endpoint", async function(){
    console.log("hello");
})

When("user set the header",async function(){
    console.log("I");
})

When("user set the bearer token",async function(){
    console.log("Am");
})

When("user set the query and variable",async function(){
    console.log("Ashwani");
})

When("user send the request",async function(){
    console.log("Kumar");
})

Then("verify user gets the response as {int}",async function({}, statusCode:number){
    console.log(statusCode);
})