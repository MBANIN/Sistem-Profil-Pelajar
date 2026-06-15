describe('Ujian Sistem Profil Pelajar', () => {

    it('Memastikan borang maklumat pelajar berfungsi dengan betul', () => {

        cy.visit('http://127.0.0.1:5500');

        cy.get('#nama')
        .type('Muhammad Banin');

        cy.get('#program')
        .select('Perisian');

        cy.get('#email')
        .type('banin@gmail.com');

        cy.get('#paparBtn')
        .click();

        cy.get('#paparNama')
        .should(
            'contain',
            'Muhammad Banin'
        );

        cy.get('#paparProgram')
        .should(
            'contain',
            'Perisian'
        );

        cy.get('#paparEmail')
        .should(
            'contain',
            'banin@gmail.com'
        );

    });

});