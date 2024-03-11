const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: true,
  pageLoadTimeout: 60000,
  experimentalModifyObstructiveThirdPartyCode: true,

  

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      //config.chromeWebSecurity= false
      
    },
    //Telling the path where Our Files are Located
    specPattern: "cypress/fixtures/Adepsi/*.js",
  },

  
});
