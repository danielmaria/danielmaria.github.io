describe('PDF modal tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('check modal open', () => {
    cy.get('.file-pdf-icon').first().click();
    cy.get('#modal-basic-title').first().should('contain', 'Certification');
    cy.get('app-pdf-viewer pdf-viewer canvas', { timeout: 10000 }).should('be.visible');
    cy.get('.btn-close').click();
    cy.get('#modal-basic-title').should('not.exist');
  })
})