Cypress.Commands.add("CreateUser", () => {
    cy.get("#sidenav_settings_btn").click(); //change krna ha 
    cy.get('[routerlink="/home/settings/user-management"]').click();
    cy.wait(6000);
    cy.get("#add_user").click(); //

    ///Email And Name generator
    function RandomName() {
        const Values =
            "shdgABCDEFGHIJKLMNOPQRSTUVWXYZabcedjdhzfjsdgsfjshdsdjsfgsjgfsgfjsdfkdkfbzkfjbvcnbvfdzfaswegyfdfcbb556622323387448912212288551454555cnbjhsddfh";
        const length = 7;
        let result = "";
        for (let i = 0; i < length; i++) {
            const Name = Math.floor(Math.random() * Values.length);
            result += Values.charAt(Name);
        }
        return result;
    }
    const randomName = RandomName();
    cy.log(randomName);
    const EmailTemp = "@example.com";
    const Email = randomName + EmailTemp;
    console.log(Email);

    cy.get('[placeholder="First Name"]').click().type(randomName);
    cy.get('[placeholder="Last Name"]').click().type("testing");

    cy.get('[placeholder="Email"]').click().type(Email);
    cy.get("#add_user_dialog").click();
    cy.wait(6000);
});

Cypress.Commands.add("assignRoles",()=>{
    cy.get(".material-icons.arrow-rit.ng-star-inserted").click();
    cy.get('[routerlink="/home/settings/user-management"]').click();
    cy.wait(6000);
    cy.get('#three_dots_user_management').click();
    cy.get('#add_user_roles').click();
    cy.get('#assign_role_0').click();
    cy.wait(2000);
    cy.get('#assign_role_1').click();
    cy.wait(2000);
    cy.get('#assign_role_2').click();
    cy.wait(2000);
    cy.get('#assign_role_3').click();
    cy.wait(2000);
    cy.get('#assign_role_4').click();
    cy.wait(2000);
    cy.get('#assign_role_5').click();
    cy.wait(2000);
    cy.get('#assign_role_6').click();
    cy.wait(2000);
    cy.get('#assign_role_7').click();
    cy.wait(2000);
    cy.get('#assign_role_8').click();
    cy.wait(2000);
    cy.get('#assign_role_9').click();
    cy.wait(2000);

    cy.wait(3000);
    cy.get('#cross_role_dialog_btn').click();
    cy.wait(2000);

})
Cypress.Commands.add("revokeRule",()=>{
    cy.get("#sidenav_settings_btn").click();
    cy.get('[routerlink="/home/settings/user-management"]').click();
    cy.wait(6000);
    cy.get('#three_dots_user_management').click();
    cy.get('#add_user_roles').click();
    cy.wait(2000);
    cy.get('#revoke_role_0').click();
    cy.wait(3000);
    cy.get('#revoke_role_1').click();
    cy.wait(3000);
    cy.get('#revoke_role_2').click();
    cy.wait(3000);
    cy.get('#revoke_role_3').click();
    cy.wait(3000);
    cy.get('#revoke_role_4').click();
    cy.wait(3000);
    cy.get('#revoke_role_5').click();
    cy.wait(3000);
    cy.get('#revoke_role_6').click();
    cy.wait(3000);
    cy.get('#revoke_role_7').click();
    cy.wait(3000);
    cy.get('#revoke_role_8').click();
    cy.wait(3000);
    cy.get('#revoke_role_9').click();
    cy.wait(3000);

    cy.wait(3000);
    cy.get('#cross_role_dialog_btn').click();
    cy.wait(3000);




})

Cypress.Commands.add("updateUser",()=>{
    //pending
    cy.get("#sidenav_settings_btn").click();
    cy.get('[routerlink="/home/settings/user-management"]').click();
    cy.wait(6000);
    
    cy.get('#three_dots_user_management').click();
    cy.get('#edit_user').click();
    cy.wait(1000);
    cy.get('[placeholder="Last Name"]').click().type("Updated Successfully");
    cy.wait(1000);
    cy.get('#edit_user_dialog').click();
    cy.wait(3000);

})
Cypress.Commands.add("deleteUser",()=>{
//pending
cy.get("#sidenav_settings_btn").click();
cy.get('[routerlink="/home/settings/user-management"]').click();
cy.wait(6000);

cy.get('#three_dots_user_management').click();
cy.get('#delete_user').click();
cy.wait(1000);
cy.get('#yes_delete').click();
cy.wait(5000);
})
