# 🚗 Parquímetro - Sistema de Estacionamento

Aplicação interativa que simula um parquímetro utilizando Programação Orientada a Objetos (POO) em JavaScript.

## 📋 Descrição

Este projeto implementa um sistema de parquímetro onde o usuário insere um valor em reais e a aplicação calcula automaticamente:

- O tempo de permanência no estacionamento
- O troco (caso haja)
- Validação de valor mínimo

## 🎯 Funcionalidades

- ✅ Cálculo automático do tempo de estacionamento
- ✅ Sistema de troco inteligente
- ✅ Validação de valores inseridos
- ✅ Interface responsiva e intuitiva
- ✅ Implementação completa em POO

## 💰 Tabela de Valores

| Valor   | Tempo                 |
| ------- | --------------------- |
| R$ 1,00 | 30 minutos            |
| R$ 2,00 | 60 minutos (1 hora)   |
| R$ 5,00 | 120 minutos (2 horas) |

## 🚀 Como Usar

1. Clone este repositório:

```bash
git clone https://github.com/DevSpacek/02_Programacao_com_JavaScript.git
```

2. Navegue até a pasta do projeto:

```bash
cd 02_Programacao_com_JavaScript/POO
```

3. Abra o arquivo `index.html` no seu navegador

Ou simplesmente abra o arquivo `index.html` diretamente no navegador.

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura da aplicação
- **CSS3** - Estilização e responsividade
- **JavaScript (ES6+)** - Lógica e POO

## 📂 Estrutura do Projeto

```
POO/
│
├── index.html      # Interface da aplicação
├── scripts.js      # Lógica POO em JavaScript
├── styles.css      # Estilos da aplicação
└── README.md       # Documentação
```

## 🎓 Conceitos de POO Aplicados

### Classe Parquimetro

A aplicação utiliza uma classe `Parquimetro` que implementa:

- **Encapsulamento**: Dados e métodos organizados dentro da classe
- **Métodos**:
  - `calcularTempo()`: Calcula o tempo baseado no valor inserido
  - `formatarTempo()`: Formata minutos em horas e minutos
  - `gerarResultadoHTML()`: Gera a interface de resultado

```javascript
class Parquimetro {
	constructor() {
		this.tabelaPrecos = [
			{ valor: 5.0, tempo: 120 },
			{ valor: 2.0, tempo: 60 },
			{ valor: 1.0, tempo: 30 },
		];
		this.valorMinimo = 1.0;
	}

	calcularTempo(valorInserido) {
		// Lógica de cálculo
	}
}
```

## 📝 Exemplos de Uso

### Exemplo 1: Valor Exato

- **Entrada**: R$ 5,00
- **Resultado**: 2 horas (120 minutos)
- **Troco**: R$ 0,00

### Exemplo 2: Valor com Troco

- **Entrada**: R$ 7,00
- **Resultado**: 3 horas (180 minutos)
- **Troco**: R$ 0,00

### Exemplo 3: Valor Insuficiente

- **Entrada**: R$ 0,50
- **Resultado**: Mensagem de "Valor insuficiente"

## 🎨 Interface

A aplicação conta com:

- Design moderno e responsivo
- Gradientes e animações suaves
- Feedback visual claro para o usuário
- Compatibilidade mobile

## 👨‍💻 Autor

**João** - [DevSpacek](https://github.com/DevSpacek)

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais como parte do curso da EBAC.

---

Desenvolvido com ❤️ e JavaScript
