// cria um objeto pra armazenaros dados do usuario
let condicao = true; 
let usuario = {
    nome: "",
    senha: ""
}
while (condicao){
    let resposta = prompt ("Bem vindo !! \n1-Cadastrar \n2-entrar \n3-sair ")
//verificar se a opção escolhida foi 1 
    if(resposta == "cadastrar" || resposta == 1){
        let nome_usuario = prompt ("Digite seu nome:")
//verificar se o nome não esta vazio
        if (nome_usuario != ""){
            let senha_usuario = prompt ("Digite a sua senha:")
//salva nome e senha no objeto usuario
            if (senha_usuario != ""){
                usuario.nome = nome_usuario
                usuario.senha = senha_usuario
                alert("Seja bem vindo ao nosso sistema" + nome_usuario)
//caso se tiver alguma coisa vazia, ele avisa
            } else{
                alert("Digite alguma coisa no prompt !!")
            }
        }
//verificar se a opção escolhida foi o 2
        else if (resposta == "entrada" || resposta ==2) {
            let nome_usuario = prompt("Digite seu nome de usuario:")
//verifica se o nome digitado é igual o nome cadastrado
            if(nome_usuario == usuario.nome){
                let senha_usuario = prompt("Digite a sua senha:")
 //verifica se a senha digitada é igual á senha cadastrada
                if(senha_usuario == usuario.senha){
                    alert("seja bem vido ao meu sistema !!" + usuario.senha)
                }else{
                    alert("senha de usuario não encontrado em nosso banco !!")
                }
            }else{
                alert("Nome de usuario não encontrado em nosso banco!!")
            }
        }
// verificar se a opção escolhida foi a 3 
        else if(resposta == "sair" || resposta == 3){
            alert("ate logo!!")
            condicao = falsa
        }
// caso o usuario digite qualquer valor diferente de 1,2 ou 3
        else{
            alert("digite alguma das opções no sistema")
        }
    }
}