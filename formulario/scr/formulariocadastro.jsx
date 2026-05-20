import { useState } from 'react';
import inputField from './scr.components/inputField';
import BotaoEnviar from './scr.components/BotaoEnviar';

function FormularioCadastro() { 
    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        telefone: '',
        senha: '',
        dataNascimento: '',
        genero: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Dados do formulário:', formData);
    };  

    if (formData.nome === '' || formData.email === '' || formData.telefone === '' || formData.senha === '' || formData.dataNascimento === '' || formData.genero === '') {
        setErro(`O campo ${formData.nome ? 'Email' : 'Telefone'} é obrigatório, por favor preencha-o.`);
        return <p>Por favor, preencha todos os campos do formulário.</p>;
    }
    setErro('');    //Limpa erros anteriores
    setsucesso('Formulário enviado com sucesso!'); //Mensagem de sucesso
    console.log('Dados do formulário:', formData); //Exibe os dados do formulário no console

    return (
        <form onSubmit={handleSubmit}>
            <inputField label="Nome" type="text" id="nome" name="nome" placeholder="Digite seu nome" value={formData.nome} onChange={handleInputChange} />
            <inputField label="Email" type="email" id="email" name="email" placeholder="Digite seu email" value={formData.email} onChange={handleInputChange} />
            <inputField label="Telefone" type="tel" id="telefone" name="telefone" placeholder="Digite seu telefone" value={formData.telefone} onChange={handleInputChange} />
            <inputField label="Senha" type="password" id="senha" name="senha" placeholder="Digite sua senha" value={formData.senha} onChange={handleInputChange} />
            <inputField label="data de nascimento" type="date" id="dataNascimento" name="dataNascimento" value={formData.dataNascimento} onChange={handleInputChange} />
            <inputField label="Gênero" type="text" id="genero" name="genero" placeholder="Digite seu gênero" value={formData.genero} onChange={handleInputChange} />
            <BotaoEnviar texto="Cadastrar" />
        </form>
    );
}
export default FormularioCadastro;