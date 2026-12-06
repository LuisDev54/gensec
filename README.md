GenSec — Segurança Global
Sobre o projeto
A GenSec é um site fictício de uma organização internacional voltada à segurança, defesa e monitoramento global. O projeto utiliza HTML5, CSS3 e JavaScript puro para oferecer três funcionalidades interativas, preservando a identidade visual do site.
Funcionalidades implementadas
1. Central de Monitoramento de Crises Globais
Foi escolhida a API NASA EONET (Earth Observatory Natural Event Tracker) por disponibilizar informações sobre eventos naturais em diferentes regiões do mundo, como incêndios, tempestades e atividade vulcânica. A funcionalidade combina com a proposta de monitoramento global da GenSec.

Ao abrir a página, o JavaScript realiza uma requisição à API utilizando fetch() e async/await. Os dados recebidos em JSON são utilizados para criar cards dinamicamente, contendo:
- Título e categoria do evento;
- Data e horário do último registro;
- Latitude e longitude, quando disponíveis como coordenadas pontuais.
O usuário pode pesquisar eventos pelo título ou categoria, selecionar uma categoria específica e atualizar os dados manualmente. O painel também apresenta contadores de eventos, incêndios e tempestades referentes aos dados retornados pela consulta.

A última consulta bem-sucedida é armazenada no navegador por meio do localStorage. Caso a API fique indisponível, o sistema tenta recuperar esses dados e informa a data da consulta anterior. Se ainda não houver cache, apresenta uma mensagem de erro. A requisição possui um limite de espera de 20 segundos.

API utilizada: NASA EONET v3.

Endpoint: https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=50

A consulta solicita até 50 eventos abertos e não utiliza chave de autenticação. Os dados são registros ambientais reais fornecidos pela NASA, não alertas militares.


2. Simulador de Nível de Alerta Global
Foi desenvolvido um simulador para representar diferentes situações fictícias de segurança. O objetivo é demonstrar a alteração dinâmica do conteúdo HTML e dos estilos CSS por meio do JavaScript.
Nível	Situação	Indicador
Verde	Situação estável	25%
Amarelo	Estado de atenção	50%
Laranja	Alerta elevado	75%
Vermelho	Estado crítico	100%


Ao clicar em um dos botões, o JavaScript modifica o título, a descrição, a cor do painel e a largura da barra de progresso, sem recarregar a página. A seleção também é indicada pelo atributo aria-pressed.

Os níveis são exclusivamente demonstrativos e não são calculados a partir dos dados da NASA nem representam ameaças reais.

3. Formulário de Recrutamento
A seção de recrutamento permite simular uma candidatura à organização. Foi escolhida para demonstrar o uso de eventos JavaScript e a validação de formulários em tempo real.
Campo:	Regra de validação
Nome completo:	Pelo menos dois nomes e três caracteres
E-mail:	Formato de e-mail válido
Idade:	Número inteiro entre 18 e 120 anos
Nacionalidade:	Pelo menos três caracteres
Área de interesse:	Seleção obrigatória
Motivação:	Entre 20 e 1000 caracteres


Enquanto o usuário preenche os campos, o JavaScript verifica os valores e modifica as classes CSS para indicar erros ou preenchimento válido. Ao enviar o formulário, o evento submit é interceptado com preventDefault(), impedindo o recarregamento da página e o envio dos dados.

Se todos os campos forem válidos, uma mensagem personalizada apresenta o nome e a área escolhida, e o formulário é limpo. Caso contrário, o primeiro campo inválido recebe o foco.

O recrutamento é fictício: os dados do formulário não são enviados a servidores nem armazenados pelo JavaScript.

Tecnologias e requisitos atendidos
- HTML5: estrutura das seções e dos formulários.
- CSS3: identidade visual, estilos dos cards, indicadores e validação.
- JavaScript: manipulação do DOM com createElement(), textContent e replaceChildren(); alteração de estilos com style.setProperty(), style.width e classList.
- Eventos: DOMContentLoaded, click, input, change e submit, registrados com addEventListener().
- API externa: requisições com fetch(), tratamento de respostas JSON e erros com try/catch/finally.
- Armazenamento local: cache dos eventos ambientais com localStorage.


Observações
O projeto possui finalidade educacional. A organização e os alertas militares são fictícios. A disponibilidade dos dados ambientais depende do serviço externo, e o cache somente estará disponível após uma primeira consulta bem-sucedida.

Documentação da API: https://eonet.gsfc.nasa.gov/docs/v3
