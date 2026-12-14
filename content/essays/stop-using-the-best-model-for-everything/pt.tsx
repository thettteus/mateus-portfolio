import Code from '@/components/sections/Writing/code/Code';
import Ext from '../Ext';
import type { EssayMeta } from '../types';
import * as code from './code';
import References from './References';

export const meta: EssayMeta = {
  title: 'Pare de usar o melhor modelo para tudo:',
  subtitle: 'como desenhar uma stack de IA pensando em custo, risco e complexidade',
  dek: 'O modelo mais forte tem muito trabalho a fazer. Ele só não deveria ser responsável por tudo.',
  lede: 'Por que não usar o melhor modelo em toda tarefa de IA? Ele deveria ter um desempenho melhor, certo? Isso é verdade se olharmos só para o modelo. Mas um fluxo de IA não é só o modelo.',
  description:
    'Um fluxo de IA não é só o modelo. Ele também tem validação, novas tentativas, orçamento, permissões, ferramentas e consequências reais quando algo dá errado. Sobre desenhar uma stack de IA pensando em custo, risco e complexidade.',
};

export default function Body() {
  return (
    <>
      <p>Por que não usar o melhor modelo em toda tarefa de IA? Ele deveria ter um desempenho melhor, certo?</p>
      <p>
        Isso é verdade se olharmos só para o modelo. Mas um fluxo de IA não é só o modelo. Ele
        também tem entradas, validação, novas tentativas, orçamento, permissões, ferramentas,
        pessoas revisando o resultado e consequências reais quando algo dá errado.
      </p>
      <p>
        Imagine construir uma ponte. Você precisa de um bom projeto, estimativa de custo, protótipo,
        obra e testes. Ter o melhor arquiteto disponível não significa que ele deva calcular cada
        número, comprar cada material e inspecionar cada parafuso. Cada parte tem um papel
        diferente.
      </p>
      <p>
        Cheguei à mesma conclusão construindo o{' '}
        <Ext href="https://github.com/thettteus/workflow-execution-engine">WEE</Ext>, um motor de
        execução de fluxos para processos de engenharia.
      </p>
      <p>
        O fluxo completo que validei tem 21 etapas. Sete são workers de IA; as outras catorze são
        ferramentas determinísticas. Os workers revisam código, encontram os arquivos relevantes,
        propõem mudanças e inspecionam o resultado. O WEE cuida do acesso ao repositório, dos
        arquivos, dos testes, das novas tentativas, das branches, dos artefatos, do orçamento e do
        fluxo do pull request.
      </p>
      <p>
        Eu poderia levar mais disso para os prompts e escrever menos código de orquestração no
        começo. Mas isso deixaria a execução mais difícil de controlar e de explicar depois.
      </p>
      <p>
        Um teste que falha tem um conjunto conhecido de próximos passos. Orçamento esgotado
        significa parar. Saída inválida é rejeitada. Permissões são aplicadas pela aplicação.
      </p>
      <p>Não preciso de um agente raciocinando sobre essas coisas.</p>
      <p>
        Essa distinção mudou também a forma como penso a escolha de modelos. Classificar um ticket e
        fazer uma mudança em vários arquivos podem usar um LLM, mas têm modos de falha, exigências de
        validação e custos de erro diferentes. Mandar os dois para o modelo mais forte disponível
        costuma ser um padrão, não uma decisão de design.
      </p>

      <h2>O preço por token não é o custo real</h2>

      <p>A inferência ficou muito mais barata.</p>
      <p>
        O{' '}
        <Ext href="https://hai.stanford.edu/ai-index/2025-ai-index-report">
          Stanford AI Index 2025
        </Ext>{' '}
        mostra que o custo de consultar um modelo com desempenho equivalente ao GPT-3.5 no MMLU caiu
        de US$ 20 para US$ 0,07 por milhão de tokens entre novembro de 2022 e outubro de 2024.
      </p>
      <p>
        É uma comparação de capacidade, não o histórico de preço de um modelo específico. Modelos
        menores melhoraram, o hardware melhorou e a inferência ficou mais eficiente. As tabelas de
        preço dos provedores também deixam claro que modelos da mesma geração podem ter custos de
        entrada e saída muito diferentes.
      </p>
      <p>Mesmo assim, preço por token não é o número que eu otimizaria.</p>
      <p>
        Um modelo mais barato pode falhar na validação, tentar de novo, escalar para um modelo mais
        forte e ainda terminar em revisão humana. No fim, o caminho “barato” pode custar mais e
        demorar mais. Mas, se um modelo menor já resolve uma tarefa bem delimitada com
        confiabilidade, um modelo de fronteira é só capacidade sobrando.
      </p>
      <p>A métrica mais útil é o custo por tarefa concluída com sucesso:</p>

      <Code snippet={code.costFormula} />

      <p>
        Um <Ext href="https://arxiv.org/abs/2603.21389">estudo sobre eficiência por tarefa</Ext>{' '}
        relatou 91,7% de acurácia para o Qwen2.5 0.5B na classificação de resenhas do IMDB. A versão
        de 72B fez 88,6% na mesma tarefa. Os modelos maiores foram muito melhores em raciocínio
        matemático no mesmo estudo.
      </p>
      <p>
        Eu não usaria esse resultado para dizer que modelos menores são melhores. Ele sustenta algo
        mais estreito: se a tarefa é restrita e já está bem resolvida, mais capacidade geral pode não
        melhorar o resultado.
      </p>
      <p>
        O <Ext href="https://prismml.com/news/bonsai-27b">Bonsai 27B</Ext>, da PrismML, é outro
        exemplo útil. É um modelo de 1 bit com cerca de 3,9 GB, e os{' '}
        <Ext href="https://huggingface.co/prism-ml/Bonsai-27B-mlx-1bit">resultados publicados</Ext>{' '}
        mostram que ele mantém 89,5% da pontuação média do modelo FP16 em 15 benchmarks.
      </p>
      <p>
        Se essa perda restante importa é uma decisão de produto. Um modelo local pequeno pode servir
        bem para software offline ou para cargas em que os dados precisam ficar no dispositivo.
        Provavelmente não é a troca certa se pequenas perdas de acurácia geram conciliações
        financeiras caras.
      </p>
      <p>
        A pergunta não é “este modelo é barato?”. É “ele é barato o bastante para esta tarefa, com
        esta validação e este custo de falha?”.
      </p>

      <h2>Torne determinístico primeiro o que não é IA</h2>

      <p>Antes de escolher um modelo menor, verifico se a tarefa precisa de um modelo.</p>
      <p>
        Validação de schema, checagem de permissões, cálculos determinísticos, consultas conhecidas
        e transições de estado deveriam ser software. É um dos motivos de o WEE ter sete workers de
        IA e catorze ferramentas determinísticas. O modelo está ali para a ambiguidade e o
        julgamento; tudo o que é previsível fica no código.
      </p>
      <p>Isso também dá às falhas um significado claro.</p>
      <p>
        Se os testes falham, o fluxo tem uma falha de teste. Se a saída não bate com o schema
        esperado, tem uma falha de validação. Se chega ao limite de custo, para por causa da
        política. Prefiro esses eventos concretos a um status genérico de “o agente falhou”.
      </p>
      <p>
        Com essa separação feita, o roteamento não precisa ser especialmente esperto no começo. Ele
        precisa entender o trabalho.
      </p>
      <p>Uma extração de pedido de compra pode ser descrita assim:</p>

      <Code snippet={code.profileExtraction} />

      <p>Uma mudança em repositório tem outras exigências:</p>

      <Code snippet={code.profileRepoChange} />

      <p>
        Essas definições de tarefa pertencem ao produto. Os nomes dos modelos vão mudar.{' '}
        <code>purchase_order_extraction</code> vai continuar significando mais ou menos a mesma
        coisa.
      </p>
      <p>
        A política pode então definir limites que façam sentido para cada tarefa: custo máximo,
        latência, tentativas e se uma pessoa precisa aprovar o resultado. Uma tarefa pode permitir
        US$ 0,08, 12 segundos e duas tentativas. Outra pode justificar US$ 1,50, 60 segundos, três
        tentativas e aprovação humana.
      </p>
      <p>O código de roteamento pode continuar simples:</p>

      <Code snippet={code.router} />

      <p>
        Eu não chamaria isso de código resolvido. Repetir operações que escrevem dados levanta
        questões de idempotência. Falhas do provedor, cancelamento, limites de requisição e
        concorrência precisam de tratamento próprio.
      </p>
      <p>
        Mas a fronteira importa: a política do produto decide o que é aceitável, o avaliador decide
        se o resultado passou e o provedor de inferência roda o modelo. Manter essas
        responsabilidades separadas torna o modelo substituível depois.
      </p>

      <h2>Valide o resultado, não a confiança do modelo</h2>

      <p>
        Eu não usaria a confiança que o modelo declara como principal motivo para aceitar ou escalar
        um resultado. A aplicação muitas vezes tem evidências mais fortes.
      </p>
      <p>
        Uma extração passa no schema ou não passa. IDs referenciados podem ser conferidos. SQL pode
        ser analisado e executado só em leitura. Código pode compilar, rodar testes e passar por
        análise estática. Uma resposta baseada em documentos pode ser conferida contra as fontes que
        cita.
      </p>
      <p>
        Essas checagens não são perfeitas, mas tratam do resultado de que o produto precisa. Para
        tarefas sem uma checagem objetiva, um conjunto de avaliação com exemplos representativos e
        critérios humanos ainda é mais útil do que testar saídas num playground até um modelo
        parecer mais forte.
      </p>
      <p>
        Pesquisas indicam que o roteamento funciona quando está ligado à qualidade da tarefa. O{' '}
        <Ext href="https://arxiv.org/abs/2305.05176">FrugalGPT</Ext> avaliou cascatas que escolhiam
        modelos com base na requisição e na qualidade estimada da resposta. Em alguns experimentos,
        igualou o melhor modelo individual com reduções de custo de até 98%.
      </p>
      <p>
        O{' '}
        <Ext href="https://proceedings.iclr.cc/paper_files/paper/2025/hash/5503a7c69d48a2f86fc00b3dc09de686-Abstract-Conference.html">
          RouteLLM
        </Ext>
        , publicado na ICLR 2025, usou dados de preferência para rotear entre um modelo mais forte e
        um mais barato. Os autores relataram uma redução de custo de mais de duas vezes sem perda
        relevante de qualidade nos cenários testados.
      </p>
      <p>
        Esses resultados são evidências úteis. Não são uma previsão de produção para qualquer
        sistema.
      </p>
      <p>
        Por exemplo, se <code>invoice_line_item_extraction</code> começar a ficar assim:
      </p>

      <Code snippet={code.metricsGood} />

      <p>então o caminho menor provavelmente é o padrão certo para essa tarefa.</p>
      <p>
        Se <code>multi_file_bug_fix</code> ficar assim:
      </p>

      <Code snippet={code.metricsBad} />

      <p>
        começar pelo modelo mais barato é basicamente cerimônia. Ele pode ter um preço por token
        menor e ainda perder quando entram as novas tentativas e a escalada.
      </p>
      <p>É aqui que os dados de produção deveriam substituir a intuição de arquitetura.</p>
      <p>
        Também quero saber <em>por que</em> uma tarefa escalou. <code>schema_validation_failed</code>,{' '}
        <code>tool_call_failed</code>, <code>test_suite_failed</code>,{' '}
        <code>provider_timeout</code> e <code>human_review_required</code> me dizem coisas
        diferentes.
      </p>
      <p>
        Se a extração de pedidos de compra passa de 4% de escalada para 18%, tenho por onde
        investigar. O prompt pode ter mudado. O provedor pode estar se comportando de outro jeito.
        Clientes podem estar enviando um formato novo. Um campo pode, de repente, estar causando a
        maior parte das falhas.
      </p>
      <p>“O gasto com IA subiu” não basta para agir.</p>

      <h2>O modelo deveria ser substituível</h2>

      <p>
        Um modelo de fronteira hospedado pode fazer todo o sentido econômico em volume baixo. Hospedar
        por conta própria soma provisionamento de GPU, atualizações, monitoramento, capacidade ociosa
        e tempo de engenharia. Modelos locais podem melhorar privacidade, latência ou uso offline,
        mas criam restrições de memória, compatibilidade de hardware, distribuição, atualização e
        bateria.
      </p>
      <p>Esses custos entram na mesma decisão.</p>
      <p>
        O Gartner{' '}
        <Ext href="https://www.gartner.com/en/newsroom/press-releases/2025-04-09-gartner-predicts-by-2027-organizations-will-use-small-task-specific-ai-models-three-times-more-than-general-purpose-large-language-models">
          prevê que até 2027
        </Ext>{' '}
        as organizações vão usar modelos de IA pequenos e específicos por tarefa pelo menos três
        vezes mais do que LLMs de uso geral. Leio isso como uma previsão de especialização, não como
        o fim dos modelos grandes.
      </p>
      <p>
        Para isso funcionar, a lógica do produto não pode estar presa a nomes de modelos espalhados
        pelo código. O produto deveria pedir capacidades:
      </p>

      <Code snippet={code.capabilities} />

      <p>
        Hoje, uma capacidade pode usar um modelo de fronteira hospedado. Depois, pode usar um modelo
        de API menor, um modelo local ou software determinístico.
      </p>
      <p>
        Para cada execução, continuo querendo o tipo de tarefa, as versões da política e do prompt, a
        versão do modelo, o tamanho da entrada, custo, latência, validações, novas tentativas, motivo
        da escalada e resultado final. Isso basta para explicar a maioria das decisões quando alguém
        precisa entender por que o sistema se comportou de certo jeito.
      </p>
      <p>
        Construir o WEE reforçou uma preferência simples de arquitetura: use software onde o sistema
        pode dar garantias. Use modelos onde a tarefa precisa de julgamento. Gaste mais capacidade
        quando a tarefa e o custo da falha justificarem.
      </p>
      <p className="article-close">
        O modelo mais forte tem muito trabalho a fazer. Ele só não deveria ser responsável por tudo.
      </p>

      <hr />

      <References title="Referências" />
    </>
  );
}
