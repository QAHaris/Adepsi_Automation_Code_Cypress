//call Explorer Range Set
Cypress.Commands.add("Call_Explorer_RangeSet", () => {
    cy.get(".activeBtn").click();
    cy.wait(2000);
    cy.get('input[placeholder="start date"]').clear();
    function randomvalue() {
      const year = Math.floor(Math.random() * 11) + 2013;
    const day =Math.floor(Math.random() * 29) + 1;
    const month =Math.floor(Math.random() * 13) + 1;
    const date = `${day}/${month}/${year} 00:00`;
    return date;
    }
   const randominput=randomvalue();
    cy.get('input[placeholder="start date"]').wait(1000).type(randominput)
     cy.get(".search-btn").click();
    cy.wait(5000);
  });
  
  //add filters
  Cypress.Commands.add("Add_Filter_Test", () => {
    cy.get(".activeBtn").click();
    cy.get('[placeholder="Agent Name"]').type("ars").type("{enter}");
    cy.wait(1000);
    cy.get('[placeholder="Call Direction"]').click();
    cy.wait(1000);
    cy.get('[placeholder="Search"]').click().type("out");

    cy.get(".mat-checkbox-inner-container").click();
    cy.wait(1000);
    cy.get('[placeholder="Number"]')
      .click()
      .type("+442070316332")
      .type("{enter}");
    cy.wait(1000);
  
    cy.get('[placeholder="Tag"]').click();
    cy.wait(1000);
  
    cy.get('#Tag_0').click();
    cy.wait(1000);
    cy.get('[placeholder="All Metadata"]').click().type("7722").type("{enter}");
  cy.wait(2000);
    //Save Filter
    cy.get('[mattooltip="Save filter"]').click();
  
    //Rendom Name Generator For Save Filter
    function generateRandomAlphabets(length) {
        const alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let result = '';
        for (let i = 0; i < length; i++) {
          result += alphabets.charAt(Math.floor(Math.random() * alphabets.length));
        }
        return result;
      }
    
    const randomName = generateRandomAlphabets(7);
    console.log(randomName); // Print the generated random name
    
     
    cy.get('[placeholder="Filter Name"]').click().wait(1000).type(randomName);
    cy.log()
    
    cy.wait(1000);
    cy.get(".mat-ripple.save-btn").click({ force: true }); //change
  
  
  
    cy.wait(3000);
    cy.get('[mattooltip="Load FIlters"]').click();
    cy.get("#delete_filter_0").click();
    //cy.wait(1000);
    //cy.get(".mat-ripple.delete-btn").click();
    cy.get(".mat-ripple.d-flex.action-btn.action-btn-bg").click(); //change 
    cy.wait(3000);
    cy.get("#close_dialog").click();
    
//Call Explorer Quick Filter Test

  
    
    
  });
  Cypress.Commands.add("Quick_Filter_test", () => {
    cy.get(".activeBtn").click();
    cy.get("#quick_Search").click();
    cy.get("#quickSearch_3").click();
    cy.wait(5000);
  });
  
  