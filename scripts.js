// Classe Parquímetro - Implementação POO
class Parquimetro {
	constructor() {
		// Tabela de preços e tempos (em minutos)
		this.tabelaPrecos = [
			{ valor: 3.0, tempo: 120 },
			{ valor: 1.75, tempo: 60 },
			{ valor: 1.0, tempo: 30 },
		];
		this.valorMinimo = 1.0;
	}

	/**
	 * Calcula o tempo de permanência e troco com base no valor inserido
	 * @param {number} valorInserido - Valor em reais inserido pelo usuário
	 * @returns {Object} Objeto com tempo, troco e mensagem
	 */
	calcularTempo(valorInserido) {
		// Validação do valor
		if (isNaN(valorInserido) || valorInserido < 0) {
			return {
				sucesso: false,
				mensagem: "❌ Por favor, insira um valor válido!",
			};
		}

		if (valorInserido < this.valorMinimo) {
			return {
				sucesso: false,
				mensagem: "❌ Valor insuficiente! O valor mínimo é R$ 1,00.",
			};
		}

		let tempoTotal = 0;
		let valorRestante = valorInserido;
		let detalhes = [];

		// Calcula o tempo baseado na tabela de preços
		for (let i = 0; i < this.tabelaPrecos.length; i++) {
			const { valor, tempo } = this.tabelaPrecos[i];
			const quantidade = Math.floor(valorRestante / valor);

			if (quantidade > 0) {
				tempoTotal += quantidade * tempo;
				valorRestante = valorRestante - quantidade * valor;
				detalhes.push(
					`${quantidade}x R$ ${valor.toFixed(2)} = ${quantidade * tempo} min`
				);
			}
		}

		const troco = valorRestante;

		return {
			sucesso: true,
			tempo: tempoTotal,
			troco: troco,
			valorInserido: valorInserido,
			detalhes: detalhes,
		};
	}

	/**
	 * Formata o tempo em horas e minutos
	 * @param {number} minutos - Tempo em minutos
	 * @returns {string} Tempo formatado
	 */
	formatarTempo(minutos) {
		const horas = Math.floor(minutos / 60);
		const minutosRestantes = minutos % 60;

		if (horas > 0 && minutosRestantes > 0) {
			return `${horas}h ${minutosRestantes}min`;
		} else if (horas > 0) {
			return `${horas}h`;
		} else {
			return `${minutosRestantes}min`;
		}
	}

	/**
	 * Gera HTML com o resultado do cálculo
	 * @param {Object} resultado - Objeto com resultado do cálculo
	 * @returns {string} HTML formatado
	 */
	gerarResultadoHTML(resultado) {
		if (!resultado.sucesso) {
			return `<div class="erro">${resultado.mensagem}</div>`;
		}

		let html = '<div class="sucesso">';
		html += "<h3>✅ Cálculo realizado com sucesso!</h3>";
		html += `<div class="resultado-info">`;
		html += `<p><strong>Valor inserido:</strong> R$ ${resultado.valorInserido.toFixed(
			2
		)}</p>`;
		html += `<p><strong>Tempo de permanência:</strong> ${this.formatarTempo(
			resultado.tempo
		)}</p>`;

		if (resultado.detalhes.length > 0) {
			html += `<p><strong>Detalhamento:</strong></p>`;
			html += `<ul class="detalhes">`;
			resultado.detalhes.forEach((detalhe) => {
				html += `<li>${detalhe}</li>`;
			});
			html += `</ul>`;
		}

		if (resultado.troco > 0) {
			html += `<p class="troco"><strong>Troco:</strong> R$ ${resultado.troco.toFixed(
				2
			)}</p>`;
		} else {
			html += `<p><strong>Troco:</strong> Sem troco</p>`;
		}

		html += `</div></div>`;
		return html;
	}
}

// Inicialização da aplicação
document.addEventListener("DOMContentLoaded", function () {
	const parquimetro = new Parquimetro();
	const btnCalcular = document.getElementById("btnCalcular");
	const inputValor = document.getElementById("valorInserido");
	const divResultado = document.getElementById("resultado");

	// Event listener para o botão calcular
	btnCalcular.addEventListener("click", function () {
		const valorInserido = parseFloat(inputValor.value);
		const resultado = parquimetro.calcularTempo(valorInserido);
		const htmlResultado = parquimetro.gerarResultadoHTML(resultado);

		divResultado.innerHTML = htmlResultado;
		divResultado.style.display = "block";
	});

	// Permite calcular pressionando Enter
	inputValor.addEventListener("keypress", function (event) {
		if (event.key === "Enter") {
			btnCalcular.click();
		}
	});

	// Limpa o resultado ao alterar o valor
	inputValor.addEventListener("input", function () {
		if (divResultado.style.display === "block") {
			divResultado.style.display = "none";
		}
	});
});
