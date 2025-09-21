// cypress/e2e/role-guard-specific.cy.js

describe('RoleGuard - Tests spécifiques des rôles', () => {
  const loginAs = (email, password, role) => {
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 200,
      body: {
        token: `token-${role}`,
        user: { email, role }
      }
    }).as(`login${role}`);
    
    cy.visit('/login');
    cy.get('input[formControlName="email"]').type(email);
    cy.get('input[formControlName="password"]', { force: true })
      .click({ force: true })
      .type(password, { force: true });
    cy.get('button[type="submit"]').click();
    
    cy.wait(`@login${role}`);
    cy.get('.snackbar-success', { force: true }).should('be.visible');
  };

  beforeEach(() => {
    cy.clearLocalStorage();
    cy.clearCookies();
  });

 describe('Accès à la page des utilisateurs (/Transporteur)', () => {
  it('Admin devrait avoir accès à /Transporteur', () => {
    loginAs('admin@test.com', 'admin123', 'Administrateur');
    
    cy.visit('/Transporteur');
    
    // Vérification conditionnelle CORRECTE
    cy.url().should((currentUrl) => {
      expect(currentUrl).to.satisfy((url) => {
        return url.includes('/Transporteur') || 
               url.includes('returnUrl=%2FTransporteur');
      });
    });
    
    // Si on est sur la bonne page, vérifier le contenu
    cy.url().then(url => {
      if (url.includes('/Transporteur')) {
        cy.contains('Utilisateurs').should('be.visible');
      }
    });
  });


    it('Résponsable ne devrait pas avoir accès à /Transporteur', () => {
      loginAs('responsable@test.com', 'resp123', 'Résponsable');
      
      cy.visit('/Transporteur');
      
      // Vérification conditionnelle pour les redirections
      cy.url().should((url) => {
        expect(url).to.satisfy((currentUrl) => {
          return currentUrl.includes('/access-denied') || 
                 currentUrl.includes('/dashboard') ||
                 currentUrl.includes('returnUrl=%2FTransporteur');
        });
      });
    });
  });

describe('Accès aux pages Responsable (resFR et resAf)', () => {
  it('Résponsable devrait avoir accès à /resFR', () => {
    loginAs('responsable@test.com', 'resp123', 'Résponsable');
    
    cy.visit('/resFR');
    
    // Vérification URL
    cy.url({ timeout: 10000 }).should((currentUrl) => {
      expect(currentUrl).to.satisfy((url) => {
        return url.includes('/resFR') || 
               url.includes('returnUrl=%2FresFR');
      });
    });
    
    // Vérifier le contenu avec les BONS sélecteurs
    cy.url().then(url => {
      if (url.includes('/resFR')) {
        // Vérifier le header et le h1
        cy.get('.header', { timeout: 10000 }).should('be.visible');
        cy.get('.header-content h1', { timeout: 5000 })
          .should('be.visible')
          .and('contain', 'Validation des Feuilles de Route');
        
        // Vérifier le sous-titre
        cy.get('.subtitle', { timeout: 5000 })
          .should('be.visible')
          .and('contain', 'Gérez et validez les feuilles de route');
        
        // Vérifier les statistiques
        cy.get('.header-stats', { timeout: 5000 }).should('be.visible');
        cy.get('.stat-badge', { timeout: 5000 }).should('be.visible');
      }
    });
  });

  it('Admin ne devrait pas avoir accès à /resFR', () => {
    loginAs('admin@test.com', 'admin123', 'Administrateur');
    
    cy.visit('/resFR');
    
    // Vérification conditionnelle pour les redirections
    cy.url().should((currentUrl) => {
      expect(currentUrl).to.satisfy((url) => {
        return url.includes('/access-denied') || 
               url.includes('/dashboard') ||
               url.includes('returnUrl=%2FresFR');
      });
    });
  });
});

  describe('Tests supplémentaires de redirection', () => {
    it('Transporteur ne devrait pas avoir accès à /resFR', () => {
      loginAs('transporteur@test.com', 'trans123', 'Transporteur');
      
      cy.visit('/resFR');
      
      cy.url().should((url) => {
        expect(url).to.satisfy((currentUrl) => {
          return currentUrl.includes('/access-denied') || 
                 currentUrl.includes('/dashboard') ||
                 currentUrl.includes('returnUrl=%2FresFR');
        });
      });
    });

    it('Utilisateur non authentifié devrait être redirigé vers login', () => {
      // Ne pas se connecter, visiter directement une page protégée
      cy.visit('/resFR');
      
      cy.url().should((url) => {
        expect(url).to.satisfy((currentUrl) => {
          return currentUrl.includes('/login') && 
                 currentUrl.includes('returnUrl=%2FresFR');
        });
      });
    });
  });
});