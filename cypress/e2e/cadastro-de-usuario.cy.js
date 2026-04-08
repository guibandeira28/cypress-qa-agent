describe('Cadastro de Usuários - Front Serverest', () => {
  const url = 'https://front.serverest.dev/cadastrarusuarios';

  it('1 - Cadastro com sucesso', () => {
    cy.visit(url);
    cy.get('input[name="nome"]').type('Guilherme Bandeira');

    const random = Math.floor(Math.random() * 10000);
    cy.get('input[name="email"]').type(`guibandeira28${random}@gmail.com`);

    cy.get('input[name="password"]').type('@Admin123');
    cy.get('button[type="submit"], button:contains("Cadastrar")').click();

    // Verifica mensagem de sucesso
    cy.contains('Cadastro realizado com sucesso').should('be.visible');

    // Evidência
    cy.screenshot('cadastro-sucesso');
  });

  it('2 - Campos obrigatórios', () => {
    cy.visit(url);
    // Tenta submeter sem preencher nenhum campo
    cy.get('button[type="submit"], button:contains("Cadastrar")').click();

    // Verifica mensagens de erro para cada campo obrigatório
    cy.get('input[name="nome"]')
      .then($el => {
        expect($el[0].validationMessage).to.exist;
      });

    cy.get('input[name="email"]')
      .then($el => {
        expect($el[0].validationMessage).to.exist;
      });

    cy.get('input[name="password"]')
      .then($el => {
        expect($el[0].validationMessage).to.exist;
      });

    // Evidência
    cy.screenshot('campos-obrigatorios');
  });
});