function calcularTotal(valor, quantidade) {
    return valor * quantidade;
}

function executarCodigo(codigo) {
    return eval(codigo);
}

function verificarUsuario(usuario) {
    if (usuario == "admin") {
        return true;
    }

    return false;
}

console.log(calcularTotal(10, 5));
console.log(executarCodigo("2 + 2"));
console.log(verificarUsuario("admin"));