const form = document.getElementById('form-inscricao');

const campoNascimento = document.getElementById('nascimento');
const campoCpf = document.getElementById('cpf');
const campoEmail = document.getElementById('email');
const campoTelefone = document.getElementById('telefone');

function mostrarErro(input, idErro, mensagem) {
    document.getElementById(idErro).textContent = mensagem;
    input.classList.add('campo-invalido');
}

function limparErro(input, idErro) {
    document.getElementById(idErro).textContent = '';
    input.classList.remove('campo-invalido');
}

function validarTelefone(valor) {
    if (/[a-zA-Z]/.test(valor)) return false;
    const apenasNumeros = valor.replace(/\D/g, '');
    return apenasNumeros.length === 10 || apenasNumeros.length === 11;
}

function validarEmail(valor) {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return regexEmail.test(valor.trim());
}

function validarCPF(valor) {
    if (/[a-zA-Z]/.test(valor)) return false;

    const cpf = valor.replace(/\D/g, '');
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf.charAt(i), 10) * (10 - i);
    }
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(9), 10)) return false;

    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf.charAt(i), 10) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(10), 10)) return false;

    return true;
}

function validarDataNascimento(valor) {
    if (!valor) {
        return { valido: false, mensagem: 'Insira uma data de nascimento válida.' };
    }

    const partes = valor.split('-');
    if (partes.length !== 3) {
        return { valido: false, mensagem: 'Insira uma data de nascimento válida.' };
    }

    const ano = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10);
    const dia = parseInt(partes[2], 10);

    const dataInformada = new Date(ano, mes - 1, dia);
    const dataExiste =
        dataInformada.getFullYear() === ano &&
        dataInformada.getMonth() === mes - 1 &&
        dataInformada.getDate() === dia;

    if (!dataExiste) {
        return { valido: false, mensagem: 'Essa data não existe. Verifique o dia e o mês.' };
    }

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (dataInformada > hoje) {
        return { valido: false, mensagem: 'A data de nascimento não pode estar no futuro.' };
    }

    return { valido: true, mensagem: '' };
}

form.addEventListener('submit', function (event) {
    let formularioValido = true;

    const resultadoData = validarDataNascimento(campoNascimento.value);
    if (!resultadoData.valido) {
        mostrarErro(campoNascimento, 'erro-nascimento', resultadoData.mensagem);
        formularioValido = false;
    } else {
        limparErro(campoNascimento, 'erro-nascimento');
    }

    if (!validarCPF(campoCpf.value)) {
        mostrarErro(campoCpf, 'erro-cpf', 'Insira um CPF válido com 11 dígitos.');
        formularioValido = false;
    } else {
        limparErro(campoCpf, 'erro-cpf');
    }

    if (!validarEmail(campoEmail.value)) {
        mostrarErro(campoEmail, 'erro-email', 'Insira um e-mail válido (ex: nome@email.com).');
        formularioValido = false;
    } else {
        limparErro(campoEmail, 'erro-email');
    }

    if (!validarTelefone(campoTelefone.value)) {
        mostrarErro(campoTelefone, 'erro-telefone', 'Insira um número de telefone válido');
        formularioValido = false;
    } else {
        limparErro(campoTelefone, 'erro-telefone');
    }

    if (!formularioValido) {
        event.preventDefault();
    }
});

form.addEventListener('reset', function () {
    limparErro(campoNascimento, 'erro-nascimento');
    limparErro(campoCpf, 'erro-cpf');
    limparErro(campoEmail, 'erro-email');
    limparErro(campoTelefone, 'erro-telefone');
});