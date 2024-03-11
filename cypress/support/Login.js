//Login Page URL
Cypress.Commands.add("LoginPage", () => {
    cy.visit("https://qa2.adepsi.cloud/");
    cy.viewport(2150, 1075);
  });
  
  //login page Input with Dashboard Verification
  Cypress.Commands.add("LoginInput", () => {
    cy.wait(4000);
    cy.get('[style="cursor: pointer; font-size: 11px; position: absolute; position: absolute; left: 89px; bottom: -16px;"]').click();
    cy.wait(2000);
    cy.get('[label="Continue"]').click();
    //cy.get(':nth-child(1) > .form-control').type('dev');
 cy.wait(4000);
    cy.get("#mat-input-0").type("qa2.admin@adepsi.cloud");
    cy.get("#mat-input-1").type("QAZwsx123@");
    cy.get(".mat-ripple.app-button.font-bold").click();   
    cy.wait(15000);
    cy.url().should("include", "/home");
  });