# Model Studio em português

[Início](../README.md) · [Guia completo em inglês](how-to-use.md) · [Modelos disponíveis](models.md)

O Model Studio ajuda a planejar um modelo financeiro antes de abrir a planilha. Você escolhe os blocos, define como quer construir o modelo e baixa um arquivo `READ.md` com as tarefas e verificações que se aplicam àquela combinação. Uma pessoa ou um agente com acesso autorizado executa o plano.

## Como instalar

1. Baixe o [ModelStudio.html](https://github.com/joaogcamargoo/model-studio/releases/latest/download/ModelStudio.html) e guarde o arquivo em uma pasta permanente.
2. Abra o arquivo em um navegador no computador. Ele funciona offline e dispensa cadastro.
3. Para baixar também os exemplos e modelos reutilizáveis, abra o [repositório](https://github.com/joaogcamargoo/model-studio), clique em **Code → Download ZIP** e descompacte o arquivo.

### Instalar como artefato do Claude

Você também pode usar o Model Studio dentro do Claude e instalá-lo como app no computador. O app instalado salva os projetos direto em uma pasta local. Para isso, você precisa de uma conta Claude e do app Claude para desktop.

1. Baixe o [ModelStudio.html](https://github.com/joaogcamargoo/model-studio/releases/latest/download/ModelStudio.html).
2. Em uma conversa com o Claude, anexe o arquivo e peça: *Publique este arquivo como artefato sem alterá-lo e declare as capacidades desktop e downloads.* O Claude responde com o link do artefato, que fica privado até você compartilhá-lo.
3. Abra o artefato no app Claude para desktop. No menu do artefato, escolha **Install as app** e confirme. O Model Studio abre em uma janela própria.
4. No app instalado, clique em **Link Projects folder**. O campo sugere `~/Documents/Model Studio`. Mantenha ou digite outro caminho e clique em **Link folder**.
5. O Claude pergunta se o app pode ter acesso total. O Model Studio usa esse acesso para ler e gravar a pasta escolhida. Leia o aviso antes de permitir.

Cada projeto fica em `Projects/<projeto>/READ.md` dentro da pasta. Conecte a pasta de novo sempre que reabrir o app. No navegador ou na conversa, o artefato salva os projetos dentro da própria página e não conecta pastas. Para atualizar, faça uma cópia de segurança e peça ao Claude que publique o novo HTML no mesmo artefato. O Claude pede o acesso total de novo a cada versão nova. [Veja mais detalhes e soluções em inglês](install.md#install-as-a-claude-artifact).

## Primeiro projeto

Os nomes dos botões abaixo seguem a interface em inglês.

1. Na tela inicial, escolha **Three-statement model**. Se já houver um projeto aberto, use **New project → Blank canvas** para começar outro.
2. Em **Preview READ.md**, veja as nove tarefas da DRE, da demonstração dos fluxos de caixa e do balanço patrimonial. Com a configuração padrão, a combinação gera mais quatro verificações.
3. Desmarque **Balance Sheet**. Resta uma verificação adicional, que confere se o lucro líquido da DRE foi levado corretamente para o fluxo de caixa pelo método indireto.
4. Marque **Balance Sheet** novamente e clique em **Apply selection**. Abra **Model setup** para definir a planilha de partida, a disposição dos períodos, o método de projeção e a ordem de construção.
5. Em **Agent calculations**, escolha **Planning only** para planejar, **Verify only** para conferir os números ou **Calculate and build** para autorizar o cálculo e a construção no ambiente do agente. O HTML gera instruções. Você decide quais arquivos e permissões disponibilizar ao agente.
6. Use **Agent brief → Download READ.md** para salvar o projeto. [Veja um exemplo](../Examples/Three-statement%20model/READ.md).

![Três demonstrações conectadas na tela do Model Studio](images/three-statements.png)

Em **Models & blocks**, clique novamente em um modelo marcado para removê-lo. Se o modelo estiver parcialmente selecionado, o clique adiciona os blocos que faltam. Confira o resultado em **Preview READ.md** antes de clicar em **Apply selection**.

## Como coordenar especialistas com o Maestro

Em **Model setup**, escolha **Agent calculations → Calculate and build**, marque **Um especialista por bloco** e salve. Abra **Agent brief → Sequência do Maestro** para conferir a ordem prevista. Envie o `READ.md` e o texto de **Copy agent prompt** para uma sessão autorizada que possa iniciar agentes, executar código e recalcular a planilha. O HTML apenas prepara as instruções.

A sessão principal assume o papel de Maestro. Blocos independentes podem avançar em paralelo. O especialista em fluxo de caixa, por exemplo, só começa quando o responsável pela DRE termina e o Maestro confere o lucro líquido, mesmo que precise apenas do endereço da célula. Blocos compartilhados têm um único responsável.

Cada especialista devolve código e evidências. O Maestro integra a planilha, atualiza a lista de tarefas e testa as correções e os resultados afetados. Após duas tentativas de correção sem sucesso, o Maestro tenta resolver o problema e consulta o usuário se a falha persistir. Decisões financeiras exigem consulta imediata. Sem acesso aos especialistas, o Maestro pede autorização antes de continuar sozinho.

A opção começa desmarcada. Manter o progresso de um projeto importado pode restaurá-la. Iniciar um projeto a partir de um modelo reutilizável ou selecionar **Planning only** ou **Verify only** desativa a opção.

## Como escolher um modelo de FP&A

O indicador **Incluído** significa que os blocos já estão na seleção. Clique no modelo para mantê-lo de forma independente. Por exemplo, selecione o modelo de três demonstrações junto com o DCF para conservar as demonstrações ao remover o DCF. Use **Manter** para conservar um bloco individual. Em projetos antigos sem registro das escolhas, os blocos existentes são tratados como escolhas individuais.

Ao combinar orçamento e projeções com as demonstrações, o realizado até o fechamento e a projeção dos períodos em aberto formam a estimativa atual. O orçamento aprovado permanece separado para comparação. No DCF, o agente deve conciliar o fluxo de caixa livre da firma (FCFF) antes de descontá-lo pelo WACC. Se faltar uma entrada, revise o alerta na tela e mantenha a verificação em aberto até confirmar a ligação e os dados de origem.

Em **New project → Blank canvas → FP&A**, abra **FP&A model or project** ou mantenha a tela em branco. Para combinar opções em um projeto aberto, use **Models & blocks → FP&A**. Em telas pequenas, use as setas para alternar entre os dois grupos.

- **Modelos principais** incluem três demonstrações, orçamento e projeções, fluxo de caixa descontado (DCF), análise de cenários e sensibilidade e orçamento base zero.
- **Projetos** incluem plano operacional anual, preços e margens, equipe e capacidade, alocação de capital e ROI, automação de FP&A e fluxo de caixa e capital de giro.

O DCF usa os mesmos blocos em FP&A e Valuation. O projeto de automação descreve o mapeamento, os controles de atualização e a conciliação em paralelo. O HTML não conecta sistemas nem publica relatórios. Projetos antigos preservam as seleções e o progresso. Os [modelos anteriores](models.md#earlier-fpa-templates) continuam disponíveis para importação.

## Como escolher os métodos de valuation

Em **New project → Blank canvas → Valuation**, escolha uma das [quatro abordagens](models.md#valuation) de renda, de mercado, patrimonial ou de transações e opções. Cada abordagem começa com seis blocos e 13 verificações adicionais. Marque os métodos que deseja incluir no `READ.md`. Nenhum vem selecionado.

Em **Add blocks → Valuation**, você pode combinar abordagens. Abra **Methods** para incluir ou remover métodos. A opção **Football field comparison** pede um gráfico de faixas de valor. Se houver menos de dois resultados vinculados, o aplicativo avisa na tela e no `READ.md`. Uma conexão interrompida ou uma etapa ausente no cálculo do DCF ou do LBO exclui o resultado afetado da contagem. Cabe ao agente conferir se as faixas são comparáveis.

Os atalhos de **DCF**, **LBO**, **Credit analysis** e **M&A** continuam em **Standalone models**. Em telas menores, use a seta acima das abordagens para chegar aos atalhos.

## Como pedir uma revisão independente

1. Guarde o `READ.md` original. Peça ao agente que montou o modelo para entregar a planilha final, os registros de testes, o `READ - For Reviewer.md` e o `Reviewer Prompt.md` na pasta de saída autorizada ou como anexos. O primeiro arquivo Markdown registra as verificações declaradas pelo agente. O segundo orienta a revisão.
2. Abra uma conversa nova com outro agente que possa acessar as fontes e inspecionar a planilha no aplicativo original. Cole o conteúdo de `Reviewer Prompt.md`. O `READ.md` original também contém as instruções de revisão. Confira os caminhos e identifique a versão final da planilha e os registros corretos.
3. Forneça as instruções originais, a lista devolvida, as fontes autorizadas, a referência de apresentação, o modelo e os registros. Um caminho não concede acesso ao arquivo. Retire informações confidenciais desnecessárias.
4. Leia o relatório separado `Independent Review.md`. Confira as evidências por ID, os cálculos independentes, as diferenças, os testes visuais e as limitações de acesso. Valores salvos, por si só, não comprovam as fórmulas nem o recálculo.

**Compare READ.md** aceita o arquivo `READ - For Reviewer.md` devolvido pelo agente. **Check workbook** compara valores salvos no Excel. Esses controles não iniciam outro agente nem aprovam a revisão.

### Como continuar a revisão

Guarde o documento original. Depois de aplicar o progresso, você pode comparar novas entregas da mesma revisão, mesmo após reabrir o projeto. Um novo download usa as instruções atuais. Se alterar os requisitos, envie a nova revisão ao agente.

Em um projeto vinculado, uma verificação de integridade com estrela continua aberta quando o agente propõe N/A. Leia a anotação em **Checklist** e selecione **N/A** se concordar. O Model Studio guarda localmente os IDs aprovados para aquele projeto e revisão. Ao trocar de navegador ou apagar os dados locais, talvez seja necessário aprovar de novo. A leitura de uma atualização não altera o arquivo vinculado.

## Como revisar um DCF

O [DCF padrão](../Examples/DCF/READ.md) reúne 25 blocos e 231 tarefas, incluindo 162 verificações. O roteiro liga as três demonstrações aos cálculos de imobilizado, depreciação, dívida, juros, patrimônio líquido, impostos e fluxo de caixa livre. As fontes e configurações podem alterar a contagem.

1. Ao abrir um projeto antigo, os blocos originais são mantidos. Em **Add blocks → Valuation**, clique em **DCF** se aparecer uma seleção parcial, como **17/25**. Confira **Preview READ.md** e clique em **Apply selection**. Se já houver uma marca de seleção, outro clique remove o modelo.
2. Para autorizar a construção da planilha, escolha **Excel** e **Calculate and build**. O Model Studio gera as instruções. Peça ao agente a planilha com as fórmulas e o `READ.md` atualizado.
3. Cada premissa deve ser editável em uma célula visível e desbloqueada na aba **Inputs**. Confira a unidade, o período, a fonte e o valor padrão. Quando houver ajuste manual, indique como aplicá-lo e restaurar o padrão. Ao alterar a premissa, o Excel deve recalcular automaticamente as fórmulas dependentes em **Model** e os resultados em **Outputs**.
4. Em uma cópia, o agente deve testar uma premissa por vez até verificar todas. Para cada teste, registre o endereço da célula, os valores original e testado, as fórmulas afetadas e os resultados antes e depois da alteração. Explique resultados inesperados. Restaure o valor original e confira os resultados e o histórico antes do próximo teste.
5. Abra **Agent brief → Compare READ.md** e selecione o documento devolvido. Confira as alterações antes de aplicar os status e as anotações. O app bloqueia a mesclagem se o ID do projeto, a revisão ou os requisitos forem diferentes. Um documento exportado por uma versão anterior, desde a 0.5.0, ainda pode ser mesclado. O agente não pode marcar uma verificação de integridade ★ como N/A: ao aplicar a entrega, ela é reaberta com a anotação do agente. Se você concordar, marque N/A você mesmo.
6. Em **Check workbook**, selecione o arquivo `.xlsx` ou `.xlsm`. Cite intervalos como `'Cash Flow'!C8:D8`. Para conferir um valor exato, use `Inputs!C5 = 15%`. O app lê os valores salvos localmente. Confira o método e recalcule as fórmulas no Excel antes de confirmar cada tarefa. As confirmações valem para a sessão e o arquivo atuais.

## Dados, referências e cópias de segurança

Em **Evidence scope**, selecione **Public disclosures** para usar relatórios publicados ou **Internal records** quando houver autorização para consultar registros da empresa. A seleção adapta os testes correspondentes. **Unspecified** preserva os requisitos existentes.

Em **Data sources**, indique a pasta de trabalho e as fontes. Para incluir conferências de origem, adicione o bloco **Financial data sources** em **Setup & dashboard**. Um caminho digitado serve de referência. **Index folder** registra uma lista de arquivos. **Link Projects folder** permite salvar os projetos em disco em ambientes compatíveis.

Em **Design reference**, indique um projeto para orientar a estrutura ou a apresentação. Para criar um modelo, selecione **Create new model** em **Model output**. Clique em **Choose folder** e selecione o destino na janela do sistema. O Model Studio mantém o nome da planilha que você já digitou. Clique em **Save** para incluir o destino no `READ.md`. A sincronização dos projetos e os downloads mantêm suas próprias configurações.

Para usar um caminho relativo, escolha primeiro a pasta em **Workspace folder**. Sem fechar a janela de configuração, escolha uma subpasta como destino. Quando possível, o Model Studio usa o caminho relativo à pasta de trabalho. Se aparecer apenas o nome da pasta, confira se o agente consegue encontrá-la ali. Se o seletor não identificar uma pasta vazia, informe o caminho no campo de destino.

Para atualizar um arquivo existente, selecione **Update existing model**, indique a planilha inicial, guarde uma cópia do original e delimite as alterações permitidas.

Antes de trocar de navegador ou atualizar o HTML, baixe o `READ.md` de cada projeto. Para reabrir, use **Import project → Choose financial files**. Para reaproveitar a estrutura, use **Templates → Save as template**. Revise nomes, caminhos e anotações antes de compartilhar qualquer arquivo.

## Como contribuir

Você pode [sugerir uma verificação](https://github.com/joaogcamargoo/model-studio/issues/new?template=model-check.yml), [relatar um erro](https://github.com/joaogcamargoo/model-studio/issues/new?template=bug.yml) ou [propor uma melhoria](https://github.com/joaogcamargoo/model-studio/issues/new?template=feature.yml) em português. Para sugerir uma regra, explique quando ela deve aparecer, o que conferir e em qual situação ela deve desaparecer. Use exemplos fictícios. Para enviar código ou corrigir a documentação, consulte o [guia de contribuição](../CONTRIBUTING.md).
