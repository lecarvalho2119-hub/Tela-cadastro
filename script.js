
function validaCPF(cpf) {
    var Soma = 0
    var Resto

    var strCPF = String(cpf).replace(/[^\d]/g, '')

    if (strCPF.length !== 11)
        return false

    if ([
        '00000000000',
        '11111111111',
        '22222222222',
        '33333333333',
        '44444444444',
        '55555555555',
        '66666666666',
        '77777777777',
        '88888888888',
        '99999999999',
    ].indexOf(strCPF) !== -1)
        return false

    for (i = 1; i <= 9; i++)
        Soma = Soma + parseInt(strCPF.substring(i - 1, i)) * (11 - i);

    Resto = (Soma * 10) % 11

    if ((Resto == 10) || (Resto == 11))
        Resto = 0

    if (Resto != parseInt(strCPF.substring(9, 10)))
        return false

    Soma = 0

    for (i = 1; i <= 10; i++)
        Soma = Soma + parseInt(strCPF.substring(i - 1, i)) * (12 - i)

    Resto = (Soma * 10) % 11

    if ((Resto == 10) || (Resto == 11))
        Resto = 0

    if (Resto != parseInt(strCPF.substring(10, 11)))
        return false

    return true
}

//FUNÇÃO PARA VERIFICAR CAMPOS
function verificarcampos(eventrec) {
    event.preventDefault(eventrec)
    console.log("Entrei na função")

    const msg = document.getElementById("erro-name")
    const valorinput = document.getElementById("nome")
    const cpfvalido = document.getElementById("erro-cpf")
    const valorinputcpf = document.getElementById("cpf")
    const mail = document.getElementById("erro-email")
    const valorinputE = document.getElementById("email")


    const valornome = document.getElementById("nome").value;
    const valorcpf = document.getElementById("cpf").value;
    const valoremail2 = document.getElementById("email").value;
    const valorsexo = document.getElementById("sexo").value;
    const valorendereco = document.getElementById("endereco").value;
    const valorsenha2 = document.getElementById("senha").value;

    console.log(valornome)
    console.log(valorcpf)
    console.log(valoremail2)
    console.log(valorsexo)
    console.log(valorendereco)
    console.log(valorsenha2)

    if (!valornome || valornome.length < 3) {
        msg.style.display = "block"
        valorinput.style.border = "1px solid red"
    }
    else {
        msg.style.display = "none"
        valorinput.style.border = "1px solid black"
    }

    if (!validaCPF(valorcpf)) {
        cpfvalido.style.display = "block"
        valorinputcpf.style.display = "1px solid red"
    }
    else {
        cpfvalido.style.display = "none"
        valorinputcpf.style.border = "1px solid black"
    }

    if
        (!valoremail2 || valoremail2.length < 6) {
        mail.style.border = "block"
        valorinputE.style.display = "1px solid red"
    }
    else {
        mail.style.display = "none"
        valorinputE.style.border = "1px solid black"
    }

    if (!valorsexo) {
        alert("Sexo invalido!")
    }
    if (!valorendereco || valorendereco.length < 10) {
        alert("Endereço Invalido!")
    }

}
