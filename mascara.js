function aplicarMascara(valor) {
    valor = valor.replace(/\D/g, ''); // Remove tudo que não é número

    if (valor.length <= 11) {
      // Máscara para CPF
      valor = valor.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/g, "$1.$2.$3-$4");
    } else {
      // Máscara para CNPJ
      valor = valor.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/g, "$1.$2.$3/$4-$5");
    }

    return valor;
  }

  // Função que é chamada quando a página é carregada
  function init() {
    var input = document.getElementById('cpf_cnpj');
    input.addEventListener('input', function() {
      this.value = aplicarMascara(this.value);
    });
  }

  // Chama a função init quando a página é carregada
  document.addEventListener('DOMContentLoaded', init);