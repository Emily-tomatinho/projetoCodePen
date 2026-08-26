document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // BOTÕES DE ACESSIBILIDADE
  // ==========================================

  const btnTema = document.getElementById('btnTema');

  const btnAumentar =
    document.getElementById('btnAumentarFonte');

  const btnDiminuir =
    document.getElementById('btnDiminuirFonte');


  // ==========================================
  // ELEMENTOS DA CALCULADORA
  // ==========================================

  const btnCalcular =
    document.getElementById('btnCalcular');

  const inputAdultos =
    document.getElementById('quantidadeAdultos');

  const inputCriancas =
    document.getElementById('quantidadeCriancas');

  const divResultado =
    document.getElementById('resultado');

  const textoResultado =
    document.getElementById('textoResultado');


  // ==========================================
  // TAMANHO DA FONTE
  // ==========================================

  let tamanhoFonte = 16;


  // ==========================================
  // AUMENTAR FONTE
  // ==========================================

  if (btnAumentar) {

    btnAumentar.addEventListener('click', () => {

      if (tamanhoFonte < 26) {

        tamanhoFonte += 2;

        document.documentElement.style.fontSize =
          tamanhoFonte + 'px';

      }

    });

  }


  // ==========================================
  // DIMINUIR FONTE
  // ==========================================

  if (btnDiminuir) {

    btnDiminuir.addEventListener('click', () => {

      if (tamanhoFonte > 12) {

        tamanhoFonte -= 2;

        document.documentElement.style.fontSize =
          tamanhoFonte + 'px';

      }

    });

  }


  // ==========================================
  // MODO CLARO / ESCURO
  // ==========================================

  if (btnTema) {

    btnTema.addEventListener('click', () => {

      document.body.classList.toggle('light-mode');

      if (
        document.body.classList.contains('light-mode')
      ) {

        btnTema.textContent = '☀️ Modo Claro';

      } else {

        btnTema.textContent = '🌙 Modo Escuro';

      }

    });

  }


  // ==========================================
  // CALCULADORA DE DOCES E BOLO
  // ==========================================

  if (btnCalcular) {

    btnCalcular.addEventListener('click', () => {

      // Quantidade de adultos

      const adultos =
        parseInt(inputAdultos.value);


      // Quantidade de crianças

      const criancas =
        parseInt(inputCriancas.value);


      // ========================================
      // VERIFICAÇÃO
      // ========================================

      if (
        isNaN(adultos) ||
        isNaN(criancas)
      ) {

        alert(
          '🍰 Por favor, informe a quantidade de adultos e crianças.'
        );

        return;

      }


      if (adultos < 0 || criancas < 0) {

        alert(
          '⚠️ A quantidade não pode ser negativa.'
        );

        return;

      }


      if (adultos === 0 && criancas === 0) {

        alert(
          '👥 Informe pelo menos uma pessoa.'
        );

        return;

      }


      // ========================================
      // CÁLCULO DOS BRIGADEIROS
      // ========================================

      // Cada adulto: 3 brigadeiros
      const brigadeirosAdultos =
        adultos * 3;


      // Cada criança: 1 brigadeiro
      const brigadeirosCriancas =
        criancas * 1;


      // Total de brigadeiros
      const totalBrigadeiros =
        brigadeirosAdultos + brigadeirosCriancas;


      // Cada brigadeiro possui 20g
      const pesoBrigadeiros =
        totalBrigadeiros * 20;


      // Converte o peso para kg
      const kgBrigadeiros =
        pesoBrigadeiros / 1000;


      // ========================================
      // CÁLCULO DO BOLO
      // ========================================

      // Total de pessoas
      const totalPessoas =
        adultos + criancas;


      // Cada fatia possui aproximadamente 200g
      const pesoBolo =
        totalPessoas * 200;


      // Converte para kg
      const kgBolo =
        pesoBolo / 1000;


      // ========================================
      // RESULTADO
      // ========================================

      textoResultado.innerHTML = `

        👥 <strong>${totalPessoas} pessoas</strong>
        participarão da festa.

        <br><br>

        🍫 Recomendamos aproximadamente
        <strong>${totalBrigadeiros} brigadeiros</strong>
        de 20g.

        <br>

        Isso corresponde a aproximadamente
        <strong>${kgBrigadeiros.toFixed(1)} kg</strong>
        de brigadeiros.

        <br><br>

        🍰 Para o bolo, considerando uma fatia
        de 200g por pessoa, recomendamos:

        <br>

        <strong>${kgBolo.toFixed(1)} kg de bolo</strong>.

        <br><br>

        ✨ Essa é uma estimativa para ajudar você
        a planejar sua comemoração com tranquilidade.

      `;


      // Mostra o resultado

      divResultado.classList.remove('hidden');

    });

  }

});