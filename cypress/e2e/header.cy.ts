describe('Header tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('check right number of languages', () => {
    cy.get('.language:visible').should('have.length', 2);
  })

  it('check right patch of photo', () => {
    cy.get('.perfil-photo').should('be.visible');
  })

  it('check toggle between br and en', () => {
    cy.get('#firstDegree').should('contain', 'Information Systems')
    cy.get('.language').contains('PT').click();
    cy.get('#firstDegree').should('contain', 'Sistema de informação')
    cy.get('.language').contains('EN').click();
    cy.get('#firstDegree').should('contain', 'Information Systems')
  })

  it('check social media buttons', () => {
    cy.get('.social-media-button').should('have.length', 3);
  })

})
