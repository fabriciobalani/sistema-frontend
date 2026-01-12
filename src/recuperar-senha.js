window.onload = function (e) {

    var btnRecuperarSenha = document.getElementById("btnRecuperarSenha");

    var txtEmail = document.getElementById("txtEmail");

    btnRecuperarSenha.onclick = function (e) {

        e.preventDefault();

        var email = txtEmail.value;

        if (email == "") {

            exibirMensagem("Informe o E-mail!");

        }
        else {

            recuperarSenha(email);
        }
    };

    function exibirMensagem(mensagem) {

        var spnErro = document.getElementById("spnErro");

        spnErro.innerText = mensagem;

        spnErro.style.display = "block";

        setTimeout(function () {

            spn.style.display = "none";

        },5000);

    };

    function recuperarSenha(email) {

        var data = JSON.stringify({
            "email": email
        });

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                var esqueceuSenhaResult = JSON.parse(this.responseText);

                if (esqueceuSenhaResult.sucesso) {

                    alert("E-mail enviado!");
                }
                else {

                    exibirMensagem(esqueceuSenhaResult.mensagem);
                }

            }
        });

        xhr.open("POST", "https://localhost:44352/api/usuario/esqueceuSenha");
        xhr.setRequestHeader("Content-Type", "application/json");

        xhr.send(data);

    };

}    
