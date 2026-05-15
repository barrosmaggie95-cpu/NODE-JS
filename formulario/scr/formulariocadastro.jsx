import inputField from './scr.components/inputField';
import BotaoEnviar from './scr.components/BotaoEnviar';

function FormularioCadastro() { 
    return (
        <form>
            <inputField label="Nome" type="text" id="nome" name="nome" placeholder="Digite seu nome" />
            <inputField label="Email" type="email" id="email" name="email" placeholder="Digite seu email" />
            <inputField label="Telefone" type="tel" id="telefone" name="telefone" placeholder="Digite seu telefone" />
            <inputField label="Senha" type="password" id="senha" name="senha" placeholder="Digite sua senha" />
            <inputField label="data de nascimento" type="date" id="dataNascimento" name="dataNascimento" />
            <inputField label="Gênero" type="text" id="genero" name="genero" placeholder="Digite seu gênero" />
            <BotaoEnviar texto="Cadastrar" />
        </form>
    );
}
export default FormularioCadastro;