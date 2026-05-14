import InputField from "./scr.components/inputField";
import

function FormularioCadastro() { 
    return (
        <form>
            <InputField label="Nome" type="text" id="nome" name="nome" placeholder="Digite seu nome" />
            <InputField label="Email" type="email" id="email" name="email" placeholder="Digite seu email" />
            <InputField label="Telefone" type="tel" id="telefone" name="telefone" placeholder="Digite seu telefone" />
            <InputField label="Senha" type="password" id="senha" name="senha" placeholder="Digite sua senha" />
            <BotaoEnviar texto="Cadastrar" />
        </form>
    );
}
export default FormularioCadastro;