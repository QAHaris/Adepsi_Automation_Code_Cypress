Cypress.Commands.add("callTagsCreate", () => {
  cy.get("#sidenav_settings_btn").click();
  cy.get('[routerlink="/home/settings/tags"]').click();
  cy.wait(3000);


  //add Tag button
  cy.get("#add_tag").click();

  //Unique Tag Name Logic
  function randomTagName() {
    const tagname =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZbfdadzjfbhSNDZ5+36232656885330085328869885888588888557777lkjdghfiUAhsdavsgdfcbjdzgsidzfgbMklghajsaKDsfhfsd";
    let TagLength = 9;
    let result = "";
    for (let i = 0; i < TagLength; i++) {
      const RandomTag = Math.floor(Math.random() * tagname.length);
      result += tagname.charAt(RandomTag);

    }
    return result;
 //checking git Commands
   
    
  }
  const RandomTagName = randomTagName();
  cy.get('[placeholder="Tag Name"]').click().type(RandomTagName);
  cy.get('[placeholder="Description"]').click().type("Code Through Automation In Cypress");
    cy.wait(1000);
    cy.get('#save_Tag').click();
    cy.wait(3000);
    
    //cy.get(':nth-child(2) > :nth-child(7) > div.ng-tns-c122-8 > .mat-menu-trigger > .mat-icon').click();

    //Update Check
    


    //Delete Check 

});
Cypress.Commands.add("updatetag",()=>{
  cy.get("#sidenav_settings_btn").click();
  cy.get('[routerlink="/home/settings/tags"]').click();
  cy.wait(3000);
  cy.get('#three_dots').click();
  cy.get('#edit_tag').click();
    cy.get('[placeholder="Tag Name"]').click().type("Updated");
    cy.get('#save_Tag').click();
    cy.wait(5000);



})
Cypress.Commands.add("deleteTag",()=>{
  cy.get("#sidenav_settings_btn").click(); //Abhi Update krna ha 
  cy.get('[routerlink="/home/settings/tags"]').click();
  cy.wait(3000);

  cy.get('#three_dots').click();
    cy.get('#delete_tag').click();
    cy.get('[data-placeholder="Reason for deletion"]').click().type("Deleting With Automation Code");
    cy.get('#yes_delete').click();
    cy.wait(5000);

})
