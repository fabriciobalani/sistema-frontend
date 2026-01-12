window.onload = function (e) {

    var btnCadastrar = document.getElementById("btnCadastrar");

    var txtNome = document.getElementById("txtNome");

    var txtSobrenome = document.getElementById("txtSobrenome");

    var txtEmail = document.getElementById("txtEmail");

    var txtTelefone = document.getElementById("txtTelefone");

    var slctGenero = document.getElementById("slctGenero");

    var txtSenha = document.getElementById("txtSenha");

    txtNome.focus();

    btnCadastrar.onclick = function (e) {

        e.preventDefault();

        var nome = txtNome.value;

        var sobrenome = txtSobrenome.value;

        var email = txtEmail.value;

        var telefone = txtTelefone.value;

        var genero = slctGenero.value;

        var senha = txtSenha.value;

        if (nome == "") {

            exibirMensagemErro("Nome é um campo obrigatório");
        }
        else if (sobrenome == "") {

            exibirMensagemErro("Sobrenome é um campo obrigatório");

        }
        else if (email == "") {

            exibirMensagemErro("E-mail é um campo obrigatório");

        }
        else if (telefone == "") {

            exibirMensagemErro("Telefone é um campo obrigatório");

        }
        else if (senha == "") {

            exibirMensagemErro("Senha é um campo obrigatório");

        }
        else {

            cadastrar(nome, sobrenome, email, telefone, genero, senha);
        }       

    };

    function exibirMensagemErro(mensagem) {

        var spnErro = document.getElementById("spnErro");

        spnErro.innerText = mensagem;

        spnErro.style.display = "block";

        setTimeout(function () {
            spnErro.style.display = "none";
        }, 5000);

    };

    function cadastrar(nome, sobrenome, email, telefone, genero, senha) {

        var data = JSON.stringify({
            "nome": nome,
            "sobrenome": sobrenome,
            "email": email,
            "telefone": telefone,
            "senha": senha,
            "genero": genero
        });

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {


                var CadastroResult = JSON.parse(this.responseText);

                if (CadastroResult.sucesso) {

                    localStorage.setItem("usuarioGuid", CadastroResult.usuarioGuid);

                    window.location.href = "home.html";
                }
                else {

                    exibirMensagemErro(CadastroResult.mensagem);
                }
            }
        });

        xhr.open("POST", "https://localhost:44352/api/usuario/cadastro");
        xhr.setRequestHeader("Content-Type", "application/json");

        xhr.send(data);

    };

}    
