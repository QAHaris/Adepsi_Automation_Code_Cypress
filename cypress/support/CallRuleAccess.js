Cypress.Commands.add("CreateCallRule", () => {
  cy.get("#sidenav_settings_btn").click();
  cy.get('[routerlink="/home/settings/calls/rules/all"]').click();
  cy.wait(5000);

  cy.get('[routerlink="/home/settings/calls/rules/add"]').click();
  cy.wait(2000);

  function RandomName() {
    const Name =
      "ABMSDNDsdsfbhdasdsdhkfsquiwafzdxvcbzxhjdfgszdjgwiiyewrtyibvzmhgDYfsdfg668752223999885500004456555544huzsgxrUWFdteayfsrtQEGasafQUIPRXDFSHGEFSRHDGF";
    const Namelength = 10;
    let result = "";
    for (let i = 0; i < Namelength; i++) {
      const RandomRuleName = Math.floor(Math.random() * Name.length);
      result += Name.charAt(RandomRuleName);
    }
    return result;
  }
  const CallRuleName = RandomName();

  cy.get('[placeholder="Rule name.."]').click().type(CallRuleName);

  cy.get('[placeholder="Description..."]')
    .click()
    .type("Description Is Written By Through Automation Code ");

  cy.get(".p-multiselect-trigger").click();

  //////////This value Always Need To Update On Every RUN
  cy.get(":nth-child(3) > .p-ripple").click();

  cy.get("#key_block_1_0").select("agentName");
  cy.wait(2000);
  cy.get('[placeholder="Agentname"]').click().type("haris");

  cy.get(
    "#new_condition_1"
  ).click();

  cy.get("#key_block_1_1").select("Source");
  cy.get("#block_1_subVale_1_1").select("Aircall");

  cy.get("#check_data_rule").click();
  cy.wait(6000);

  cy.get("#save_rule").click();
  cy.wait(3000);
  cy.get('[routerlink="/home/settings/calls/rules/all"]').click();
  cy.wait(3000);
});
Cypress.Commands.add("updateCallRule", () => {
  cy.get("#sidenav_settings_btn").click();
  cy.get('[routerlink="/home/settings/calls/rules/all"]').click();
  cy.wait(5000);
  cy.get(
    "#edit_rule"
  ).click();
  cy.wait(3000);
  cy.get('[placeholder="Rule name.."]')
    .click()
    .type("updated");
  //cy.get(":nth-child(3) > .input-group > .btn").click();
  cy.get("#update_rule").click();
  cy.wait(3000);
});
Cypress.Commands.add("deleteCallRule", () => {
  cy.get("#sidenav_settings_btn").click();
  cy.get('[routerlink="/home/settings/calls/rules/all"]').click();
  cy.wait(5000);
  cy.get(
    "#delete_rule"
  ).click();
 // cy.get(".action-btn-bg").click();  ///ya is liya ha ka Agr Neecha Wala yes_delete na Work kara to
 cy.get("#yes_delete").click();
  cy.wait(5000);
});
