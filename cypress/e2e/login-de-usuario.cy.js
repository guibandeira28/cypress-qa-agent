describe('Login Tests - The Internet', () => {
  const baseUrl = 'https://the-internet.herokuapp.com/login';

  beforeEach(() => {
    cy.visit(baseUrl);
  });

  it('1 - Login de usuário com sucesso', () => {
    cy.get('#username').type('tomsmith');
    cy.get('#password').type('SuperSecretPassword!');
    cy.get('button.radius').click();

    // Verifica redirecionamento para a página segura
    cy.url().should('include', '/secure');

    // Verifica mensagem de sucesso
    cy.get('#flash')
      .should('be.visible')
      .and('contain', 'You logged into a secure area!');

    // Evidência
    cy.screenshot('login-success');
  });

  it('2 - Login com senha inválida', () => {
    cy.get('#username').type('tomsmith');
    cy.get('#password').type('wrongPassword');
    cy.get('button.radius').click();

    // Verifica que ainda está na página de login
    cy.url().should('eq', baseUrl);

    // Verifica mensagem de erro
    cy.get('#flash')
      .should('be.visible')
      .and('contain', 'Your password is invalid!');

    // Evidência
    cy.screenshot('login-invalid-password');
  });

  it('3 - Campos obrigatórios', () => {
    // Submete o formulário sem preencher nada
    cy.get('button.radius').click();

    // Verifica mensagem de erro para usuário vazio
    cy.get('#flash')
      .should('be.visible')
      .and('contain', 'Your username is invalid!');

    // Preenche apenas o usuário e tenta novamente
    cy.get('#username').type('tomsmith');
    cy.get('button.radius').click();

    // Verifica mensagem de erro para senha vazia
    cy.get('#flash')
      .should('be.visible')
      .and('contain', 'Your password is invalid!');

    // Evidência
    cy.screenshot('login-required-fields');
  });
});