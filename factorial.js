function calcularFactorial(n) {
    let resultado = 1;
    for (let i = 2; i <= n; i++) {
      resultado *= i;
    }
    return resultado;
  }
  
  function pedirNumeroValido() {
    while (true) {
      const entrada = prompt("Ingresa un número entero no negativo:");
  
      // Verificar que se ingrese un número válido
      if (entrada === null || entrada.trim() === "") {
        console.error("Error: debes ingresar un número válido.");
        continue;
      }
  
      const numero = Number(entrada);
  
      // Verificar que se ingrese un número entero y no negativo
      if (!Number.isNaN(numero) && Number.isInteger(numero) && numero >= 0) {
        return numero;
      }
  
      console.error("Error: el número ingresado no es un número entero válido mayor o igual a 0");
    }
  }
  
  const numeroUsuario = pedirNumeroValido();
  const factorial = calcularFactorial(numeroUsuario);
  console.log(`El factorial de ${numeroUsuario} es: ${factorial}`);