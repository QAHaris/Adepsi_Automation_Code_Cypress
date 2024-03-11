
  Cypress.Commands.add("LoginPage", () => {
    cy.visit("https://qa2.adepsi.cloud/");
    cy.viewport(2150, 1075);
  });

Cypress.Commands.add("Input" ,()=>{
  cy.get('.p-button-label').click();
  cy.wait(6000);
  cy.origin("https://login.microsoftonline.com/",()=>{
    cy.get("#i0116").type("hkhan@adepsi.com");
    cy.get("#idSIButton9").click();
    cy.wait(4000);
    cy.get("#i0118").type("Nura@123");
    cy.get("#idSIButton9").click();
    cy.wait(4000);
    if (cy.get("#lightbox")){
      cy.get("#idSIButton9").click();
    }
    else{
      //code ki zaroort ni idhr 
    }
    cy.wait(10000);
})
    
  //}

});