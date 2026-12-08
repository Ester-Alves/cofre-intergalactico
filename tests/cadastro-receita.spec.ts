import { Asserts, CadastroReceita, HomePage, LoginPage, test, YamlReader } from './fixtures';

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.realizarLogin(YamlReader.get('data', 'usuario-valido.email'), YamlReader.get('data', 'usuario-valido.senha'));
    await Asserts.validarElementoVisivel(page.getByText('SEJA BEM-VINDO AO COFRE INTERGALÁCTICO'));

    const homePage = new HomePage(page);
    await homePage.abrirCadastroReceita();
    await Asserts.validarElementoVisivel(page.getByText('NOVA RECEITA'));
})

test('cadastrar nova receita com pagamento a vista com sucesso', { tag: '@smoke' }, async ({ page }) => {
    const cadastroReceita = new CadastroReceita(page);
    await cadastroReceita.registrarReceita('Aluguel', 'Recebimento à vista');
    await Asserts.validarElementoVisivel(page.getByText('COFRE ABASTECIDO!'));
});

test('cadastrar nova receita com pagamento parcelado com sucesso', async ({ page }) => {
    const cadastroReceita = new CadastroReceita(page);
    await cadastroReceita.registrarReceita('Aluguel', 'Recebimento parcelado');
    await Asserts.validarElementoVisivel(page.getByText('COFRE ABASTECIDO!'));
});

test('não deve cadastrar nova receita sem valor recebido', async ({ page }) => {
    const cadastroReceita = new CadastroReceita(page);
    await cadastroReceita.registrarReceita('Aluguel', 'Recebimento à vista');
    await Asserts.validarElementoVisivel(page.getByText('O valor deve ser maior que zero.'));
})
