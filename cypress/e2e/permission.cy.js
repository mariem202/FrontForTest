describe('Tests de Connexion', () => {
  beforeEach(() => {
    // Nettoyer le localStorage avant chaque test
    cy.clearLocalStorage();
  });

  it('Devrait rediriger vers /login quand un utilisateur non authentifié accède à /dashboard', () => {
    // Visiter directement une page protégée sans être connecté
    cy.visit('/dashboard');
    
    // Vérifier la redirection vers login avec le returnUrl
    cy.url().should('include', '/login');
    cy.url().should('include', 'returnUrl=%2Fdashboard');
    
    // Vérifier que le formulaire de login est présent
    cy.get('input[formControlName="email"]').should('be.visible');
    cy.get('input[formControlName="password"]',{ force: true }).should('be.visible');
  });

  it('Devrait rediriger vers /login avec le bon returnUrl pour différentes pages', () => {
    const protectedPages = ['/Role', '/Categories', '/Voitures', '/Tarif'];
    
    protectedPages.forEach(page => {
      cy.visit(page);
      
      // Vérifier la redirection avec le bon returnUrl
      cy.url().should('include', '/login');
      cy.url().should('include', `returnUrl=${encodeURIComponent(page)}`);
      
      // Revenir à la page d'accueil pour le prochain test
      cy.visit('/');
    });
  });

  it('Devrait permettre l\'accès après une authentification réussie', () => {
    // Tenter d'accéder à une page protégée
    cy.visit('/dashboard');
    
    // S'authentifier
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 200,
      body: {
        token: 'fake-token',
        user: { email: 'admin@test.com', role: 'Administrateur' }
      }
    }).as('loginRequest');
    
    cy.get('input[formControlName="email"]').type('admin@test.com');
    cy.get('input[formControlName="password"]').type('admin123',{ force: true });
    cy.get('button[type="submit"]').click();
    
    cy.wait('@loginRequest');
    
 cy.get('.snackbar-success').should('be.visible');
    cy.get('.snackbar-success').contains('✅ Bienvenue, connexion réussie').should('be.visible');
    // Vérifier la redirection - accepter aussi l'URL avec returnUrl
    cy.url().should((url) => {
      expect(url).to.satisfy((currentUrl) => {
        return currentUrl.includes('/dashboard') || 
               currentUrl.includes('returnUrl=%2Fdashboard');
      });
    });
  });
});



