// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * See https://playwright.dev/docs/test-configuration.
 */
module.exports = defineConfig({
  testDir: './tests',
 // retries: 2,//maximum number of retries
  //workers: 3,// parallel testing
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: [
    ['html'],
    ['allure-playwright']
  ],
  
  projects: [
    
      /*{
        name: 'firefox',
      use: {
        browserName: 'firefox',
        headless: false,
        screenshot: 'on',
        trace: 'on',

      }
    },*/
      {
        name: 'chrome',
        use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        trace: 'on',
        video: 'retain-on-failure', //Record video on each test, and retain failed testcases only
        //viewport:{width:720,height:720},//Decide width and height based on our need
        //...devices['Galaxy Tab S4']//Automatically configure the UI based on given phone
        ignoreHTTPSErrors:true,//To resolve SSL certificate error in browser
        permissions:['geolocation']//To allow the location access popups automatically
      }
    }
  ],

  // Optional: start local server before tests
  /*
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
  */
});
