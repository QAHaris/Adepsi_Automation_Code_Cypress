Cypress.Commands.add("AuditTrail", () => {
    cy.get('[routerlink="/home/auditlogs"]').click();
    cy.wait(3000);
    cy.get('input[placeholder="start date"]').clear({multiple:true});
    function randomvalue() {
      const year = Math.floor(Math.random() * 5) + 2018;
    const day =Math.floor(Math.random() * 29) + 1;
    const month =Math.floor(Math.random() * 13) + 1;
    const date = `${day}/${month}/${year} 00:00`;
    return date;
    }
   const randominput=randomvalue();
    cy.get('input[placeholder="start date"]').wait(1000).type(randominput)
     cy.get(".search-btn").click();
    cy.wait(5000);

  
    cy.get('.search-btn').click();
    cy.wait(3000);

    
  });
  Cypress.Commands.add("AddFiltersInLogs",()=>{
    cy.get('[placeholder="Category"]').click();
    cy.get('[placeholder="Search"]').click().type('fil');
    cy.get('#Category_0').click();
    cy.wait(1000);
    cy.get('[placeholder="Actions"]').click();
    cy.get('[placeholder="Search"]').click().type('cre');
    cy.get('#Actions_0').click();-
    cy.wait(5000);

  })
 