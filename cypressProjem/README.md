Cypress Test Automation Project

 This project is a Cypress-based test automation framework for both UI and API testing. It is designed to validate user flows, verify API endpoints, and ensure that key functionality works as expected.

Features

 UI Tests

  Interact with UI elements using Page Object Model (POM)

  Verify sorting options

  Check that selected options persist after page refresh

  Automated retries for dynamic content


 API Tests

  Test Swagger Petstore API endpoints

  Create a new user via POST /user

  Verify created user via GET /user/{username}

  Validate username, status codes and response times

 Notes

  Uses Page Object Model (POM) for UI tests

  Uses Cypress custom commands for reusable actions

  Retry mechanism ensures dynamic UI elements are handled

  API tests request and response payloads

 Set Up
  
  npm install

 Running Tests

  Open Cypress Test Runner

   npx cypress open

  Run All Tests Headless

   npx cypress run

  Run All Tests Headed

   npx cypress run --headed