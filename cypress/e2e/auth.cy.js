describe('Authentication and Posting', () => {
  it('should allow a user to login and view posts', () => {
    // 1. Visit the home page
    cy.visit('/');

    // 2. Ensure we see the Auth Form if not logged in
    cy.contains('Sign In').should('be.visible');

    // 3. Fill out the login form
    cy.get('input[placeholder="you@example.com"]').type('alice@example.com');
    cy.get('input[placeholder="••••••••"]').type('password123');
    cy.get('button[type="submit"]').contains('Sign In').click();

    // 4. Verify login success and routing
    cy.contains('Alice Kumar').should('be.visible');
    
    // 5. Verify Posts are loading
    cy.contains('Introduction to REST APIs').should('be.visible');
  });

  it('should log the user out successfully', () => {
    cy.visit('/');
    cy.get('input[placeholder="you@example.com"]').type('alice@example.com');
    cy.get('input[placeholder="••••••••"]').type('password123');
    cy.get('button[type="submit"]').contains('Sign In').click();
    
    cy.contains('Logout').click();
    cy.contains('Sign In').should('be.visible');
  });
});
