let condicao = true;
let usuario = {
    nome: "",
    senha: ""
}
while (condicao){
    let resposta = prompt ("Bem vindo !! \n1-Cadastrar \n2-entrar \n3-sair ")
    if(resposta == "cadastrar" || resposta == 1){
        let nome_usuario = prompt ("Digite seu nome:")
        if (nome_usuario != ""){
            let senha_usuario = prompt ("Digite a sua senha:")
            if (senha_usuario != ""){
                usuario.nome = nome_usuario
                usuario.senha = senha_usuario
                alert("Seja bem vindo ao nosso sistema" + nome_usuario)
            } else{
                alert("Digite alguma coisa no prompt !!")
            }
        }
        else if (resposta == "entrada" || resposta ==2) {
            let nome_usuario = prompt("Digite seu nome de usuario:")
            if(nome_usuario == usuario.nome){
                let senha_usuario = prompt("Digite a sua senha:")
                if(senha_usuario == usuario.senha){
                    alert("seja bem vido ao meu sistema !!" + usuario.senha)
                }else{
                    alert("senha de usuario não encontrado em nosso banco !!")
                }
            }else{
                alert("Nome de usuario não encontrado em nosso banco!!")
            }
        }
        else if(resposta == "sair" || resposta == 3){
            alert("ate logo!!")
            condicao = falsa
        }
        else{
            alert("digite alguma das opções no sistema")
        }
    }
}