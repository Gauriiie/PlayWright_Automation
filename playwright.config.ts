import { defineConfig, devices } from '@playwright/test';


/**
 * See https://playwright.dev/docs/test-configuration.
 */
const config=({
  testDir: './tests',
   timeout: 40 * 1000 ,
   reporter :'html',  //you will get report in html

  use: {

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    browserName: 'chromium',
    headless: true
    
  },

});
module.exports =config