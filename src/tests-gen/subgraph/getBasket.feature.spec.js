// Generated from: src\features\subgraph\getBasket.feature
import { test } from "playwright-bdd";

test.describe('Validate Get Basket Subgraph', () => {

  test('Verify basket with valid tenant and basketId', async ({ Given, When, Then, And }) => { 
    await Given('user set the endpoint'); 
    await When('user set the header'); 
    await And('user set the bearer token'); 
    await And('user set the query and variable'); 
    await And('user send the request'); 
    await Then('verify user gets the response as 200'); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\features\\subgraph\\getBasket.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user set the endpoint","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user set the header","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And user set the bearer token","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user set the query and variable","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"And user send the request","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then verify user gets the response as 200","stepMatchArguments":[{"group":{"start":33,"value":"200","children":[]},"parameterTypeName":"int"}]}]},
]; // bdd-data-end