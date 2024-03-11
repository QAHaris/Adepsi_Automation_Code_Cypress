Cypress.Commands.add("profileView",()=>{
    cy.get('#route_to_profile').click();
    cy.wait(2000);
})
Cypress.Commands.add("profileLogout",()=>{
    cy.get('#logout_user').click();
    cy.wait(3000);

})