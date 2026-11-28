/** 
const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');

Given('today is Sunday', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('I ask whether it is Friday yet', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('I should be told {string}', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});
*/
//STEP 2

/** 
const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');

function isItFriday(today) {
    if (today === 'Friday') {
        return 'TGIF'
    } else {
        return 'Nope'
    }
}

Given('today is Sunday', function () {
  this.today = 'Sunday';
});

When('I ask whether it is Friday yet', function () {
  this.actualAnswer = isItFriday(this.today);
});

Then('I should be told {string}', function (expectedAnswer) {
  assert.strictEqual(this.actualAnswer, expectedAnswer);
});

Given('today is Friday', function () {
    this.today = 'Friday'
})

*/

//STE 3 -modyfying the function for scenario outline

const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');

function isItFriday(today) {
  if (today === "Friday") {
    return "TGIF";
  } else {
    return "Nope";
  }
}

Given('today is {string}', function (givenDay) {
  this.today = givenDay;
});

When('I ask whether it is Friday yet', function () {
  this.actualAnswer = isItFriday(this.today);
});

Then('I should be told {string}', function (expectedAnswer) {
  assert.strictEqual(this.actualAnswer, expectedAnswer);
});