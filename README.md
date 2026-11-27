# Hello Cucumber

1. npm init --yes
2. npm install --save-dev @cucumber/cucumber
3. Change the scripts to include a test section that runs cucumber-js
4. Prepare file structures (folders)
   - features
     - step_definitions
       - stepdefs.js
   - mkdir features
    mkdir features/step_definitions

5. A file called cucumber.json is created at the root directory
    ```json
        {
            "default": {
                "formatOptions": {
                    "snippetInterface": "synchronous"
                }
            }
        }
    ```

6. npm run test OR npm test
   - Cucumber output is 
     - 0 scenarios
        0 steps
        0m00.000s
    Meaning that it didnt find any test to run

## Writing a scenario
- They are writen in the features directory and defined with `.feature `

1. `touch features/is_it_friday_yet.feature `
2. Scenario illustrates how the software should behave. It is then followed by Gherkins statements (Given, When and Then)
3. ...
4. Scenario outlines is hen multiple 'examples' are used. Example is what 
