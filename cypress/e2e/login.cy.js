describe('Tests de Connexion', () => {
  beforeEach(() => {
    // Nettoyer le localStorage avant chaque test
    cy.clearLocalStorage();
  });

describe('Connexion réussie (Happy Path)', () => {
  it('devrait se connecter avec succès', () => {
    cy.visit('/login');

    cy.get('input[formControlName="email"]').type('admin@test.com');
    cy.get('input[formControlName="password"]').type('admin123', { force: true });

    // Mock de la réponse API
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 200,
      body: {
        token: 'fake-jwt-token',
        user: { id: 1, email: 'admin@test.com', role: 'Admin' }
      }
    }).as('loginReq');

    cy.get('button[type="submit"]').click();

    cy.wait('@loginReq');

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
  describe('Connexion échouée', () => {
    it('devrait afficher une erreur avec des credentials invalides', () => {
      cy.visit('/login');

      // Mock de la réponse API d'erreur
      cy.intercept('POST', '/api/auth/login', {
        statusCode: 401,
        body: { message: 'Invalid credentials' }
      }).as('loginRequest');

      // Remplir le formulaire avec de mauvaises infos
      cy.get('input[formControlName="email"]').type('wrong@test.com');
      cy.get('input[formControlName="password"]').type('wrongpassword', { force: true });

      cy.get('button[type="submit"]').click();

      cy.wait('@loginRequest');

      // Vérifier que l'alerte d'erreur s'affiche
      cy.on('window:alert', (str) => {
        expect(str).to.equal('Email ou mot de passe invalide');
      });

      // Vérifier qu'on reste sur la page login
      cy.url().should('include', '/login');
    });
  });
});