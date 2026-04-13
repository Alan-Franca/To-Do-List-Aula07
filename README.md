# Aplicação To Do List - RH

Esta é uma aplicação de Lista de Tarefas desenvolvida para atender à solicitação do departamento de Recursos Humanos. O sistema foi construído visando simplicidade, performance e facilidade de uso, empregando tecnologias base da web de maneira direta.

## Tecnologias Utilizadas
* **HTML5**: Estruturação semântica e formulários de entrada.
* **CSS3**: Estilização responsiva, baseada em Flexbox para adaptação em dispositivos móveis e desktops, e aplicação de design minimalista.
* **JavaScript (Vanilla)**: Lógica do sistema sem dependências de frameworks externos.

## Funcionamento e Regras de Negócio

O sistema opera em página única (Single Page Application - SPA) de forma reativa. As manipulações ocorrem na memória durante a sessão do usuário. O fluxo de funcionamento inclui:

1. **Adição de Tarefa**: O usuário preenche a descrição no campo de texto e seleciona o grau de urgência (Baixa, Média ou Alta). Ao clicar em "Adicionar" ou pressionar a tecla "Enter", o registro é salvo na memória.
2. **Exibição Dinâmica**: A nova tarefa é injetada na lista imediatamente através de manipulação do DOM. Cada tarefa exibe uma borda colorida à esquerda correspondente à sua prioridade (Verde para baixa, Amarela para média, Vermelha para alta).
3. **Ação de Conclusão**: Um seletor (*checkbox*) acompanha cada item. Ao ser marcado, o objeto da tarefa tem seu estado de conclusão alterado na memória e a tela é atualizada. As tarefas concluídas ganham um efeito visual de baixa opacidade com um traço sobrescrevendo o texto, indicando finalização.

## Padrões de Desenvolvimento (Clean Code)

Este projeto foi arquitetado com padrões de código limpo rigorosos:
* **Nomenclatura**: Absolutamente todas as variáveis, funções e parâmetros foram nomeados na língua Portuguesa utilizando a padronização Camel Case (ex: `adicionarTarefa`, `armazenamentoTarefas`).
* **Abstração Mínima**: O código JavaScript é imperativo e direto, processando as funções primárias do sistema sem camadas excessivas, garantindo velocidade na leitura e manutenção da lógica.
* **Código Limpo Sem Comentários**: O código foi construído para ser autossuficiente e legível. A clareza semântica do nome das variáveis substitui a necessidade de qualquer comentário poluidor no código-fonte.
* **Identidade Visual**: A interface utiliza um tema escuro confortável aos olhos com detalhes em degradê do laranja ao roxo, conforme as diretrizes passadas, empregando apenas transições CSS lineares e suaves sem movimentos bruscos.