import Code from '@/components/sections/Writing/code/Code';
import Ext from '../Ext';
import type { EssayMeta } from '../types';
import * as code from './code';
import References from './References';

export const meta: EssayMeta = {
  title: 'Arrêtez d’utiliser le meilleur modèle pour tout :',
  subtitle: 'concevoir une stack IA selon le coût, le risque et la complexité',
  dek: 'Le modèle le plus puissant a beaucoup de travail. Il ne devrait simplement pas être responsable de tout.',
  lede: 'Pourquoi ne pas utiliser le meilleur modèle pour chaque tâche d’IA ? Il devrait être plus performant, non ? C’est vrai si l’on ne regarde que le modèle. Mais un workflow d’IA, ce n’est pas seulement le modèle.',
  description:
    'Un workflow d’IA, ce n’est pas seulement le modèle. Il y a aussi la validation, les nouvelles tentatives, les budgets, les permissions, les outils et de vraies conséquences quand quelque chose tourne mal. Concevoir une stack IA selon le coût, le risque et la complexité.',
};

export default function Body() {
  return (
    <>
      <p>Pourquoi ne pas utiliser le meilleur modèle pour chaque tâche d’IA ? Il devrait être plus performant, non ?</p>
      <p>
        C’est vrai si l’on ne regarde que le modèle. Mais un workflow d’IA, ce n’est pas seulement le
        modèle. Il y a aussi des entrées, de la validation, de nouvelles tentatives, des budgets, des
        permissions, des outils, des personnes qui relisent le résultat et de vraies conséquences
        quand quelque chose tourne mal.
      </p>
      <p>
        Imaginez la construction d’un pont. Il faut une bonne conception, une estimation des coûts,
        un prototype, le chantier et des essais. Avoir le meilleur architecte sous la main ne veut
        pas dire qu’il doive calculer chaque chiffre, acheter chaque matériau et inspecter chaque
        boulon. Chaque partie a un rôle différent.
      </p>
      <p>
        Je suis arrivé à la même conclusion en construisant{' '}
        <Ext href="https://github.com/thettteus/workflow-execution-engine">WEE</Ext>, un moteur
        d’exécution de workflows pour les processus d’ingénierie.
      </p>
      <p>
        Le workflow complet que j’ai validé compte 21 étapes. Sept sont des workers d’IA ; les
        quatorze autres sont des outils déterministes. Les workers relisent le code, trouvent les
        fichiers pertinents, proposent des changements et inspectent le résultat. WEE gère l’accès
        au dépôt, les fichiers, les tests, les nouvelles tentatives, les branches, les artefacts, les
        budgets et le cycle de la pull request.
      </p>
      <p>
        Je pourrais déplacer davantage de tout cela dans les prompts et écrire moins de code
        d’orchestration au début. Mais l’exécution deviendrait plus difficile à contrôler et à
        expliquer ensuite.
      </p>
      <p>
        Un test qui échoue a un ensemble connu d’actions suivantes. Un budget épuisé veut dire
        qu’on s’arrête. Une sortie invalide est rejetée. Les permissions sont appliquées par
        l’application.
      </p>
      <p>Je n’ai pas besoin d’un agent pour raisonner sur ces choses-là.</p>
      <p>
        Cette distinction a aussi changé ma façon de penser le choix des modèles. Classer un ticket et
        modifier plusieurs fichiers peuvent tous deux passer par un LLM, mais ils n’ont ni les mêmes
        modes d’échec, ni les mêmes exigences de validation, ni le même coût quand ils échouent. Les
        envoyer tous les deux au modèle le plus puissant disponible relève en général d’un réglage par
        défaut, pas d’une décision de conception.
      </p>

      <h2>Le prix par token n’est pas le vrai coût</h2>

      <p>L’inférence est devenue beaucoup moins chère.</p>
      <p>
        Le{' '}
        <Ext href="https://hai.stanford.edu/ai-index/2025-ai-index-report">
          Stanford AI Index 2025
        </Ext>{' '}
        indique que le coût d’une requête à un modèle de niveau GPT-3.5 sur MMLU est passé de 20 $ à
        0,07 $ par million de tokens entre novembre 2022 et octobre 2024.
      </p>
      <p>
        C’est une comparaison de capacités, pas l’historique de prix d’un modèle précis. Les petits
        modèles se sont améliorés, le matériel aussi, et l’inférence est devenue plus efficace. Les
        grilles tarifaires des fournisseurs montrent aussi que des modèles de la même génération
        peuvent avoir des coûts d’entrée et de sortie très différents.
      </p>
      <p>Malgré tout, le prix par token n’est pas le chiffre que j’optimiserais.</p>
      <p>
        Un modèle moins cher peut échouer à la validation, réessayer, passer à un modèle plus
        puissant et finir quand même en relecture humaine. Au bout du compte, la voie « bon marché »
        peut coûter plus et prendre plus de temps. Mais si un modèle plus petit gère déjà une tâche
        bien délimitée de manière fiable, un modèle de pointe n’est que de la capacité inutile.
      </p>
      <p>La mesure la plus utile est le coût par tâche réussie :</p>

      <Code snippet={code.costFormula} />

      <p>
        Une <Ext href="https://arxiv.org/abs/2603.21389">étude sur l’efficacité par tâche</Ext>{' '}
        a relevé 91,7 % de précision pour Qwen2.5 0.5B en classification de critiques IMDB. La
        version 72B a obtenu 88,6 % sur la même tâche. Dans la même étude, les grands modèles
        faisaient bien mieux en raisonnement mathématique.
      </p>
      <p>
        Je ne me servirais pas de ce résultat pour affirmer que les petits modèles sont meilleurs. Il
        appuie une idée plus étroite : si une tâche est contrainte et déjà bien résolue, davantage de
        capacité générale n’améliore pas forcément le résultat.
      </p>
      <p>
        <Ext href="https://prismml.com/news/bonsai-27b">Bonsai 27B</Ext>, de PrismML, est un autre
        exemple utile. C’est un modèle 1 bit d’environ 3,9 Go, et les{' '}
        <Ext href="https://huggingface.co/prism-ml/Bonsai-27B-mlx-1bit">résultats publiés</Ext>{' '}
        montrent qu’il conserve 89,5 % du score moyen du modèle FP16 sur 15 benchmarks.
      </p>
      <p>
        Savoir si cette perte restante compte est une décision produit. Un petit modèle local peut
        convenir à un logiciel hors ligne ou à des charges où les données doivent rester en local. Ce
        n’est probablement pas le bon compromis si de petites pertes de précision entraînent des
        rapprochements financiers coûteux.
      </p>
      <p>
        La question n’est pas « ce modèle est-il bon marché ? ». C’est « est-il assez bon marché pour
        cette tâche, avec cette validation et ce coût d’échec ? ».
      </p>

      <h2>Rendre d’abord déterministe ce qui n’est pas de l’IA</h2>

      <p>Avant de choisir un modèle plus petit, je vérifie si la tâche a besoin d’un modèle.</p>
      <p>
        La validation de schéma, les contrôles de permissions, les calculs déterministes, les
        requêtes connues et les transitions d’état devraient être du logiciel. C’est l’une des
        raisons pour lesquelles WEE compte sept workers d’IA et quatorze outils déterministes. Le
        modèle est là pour l’ambiguïté et le jugement ; tout ce qui est prévisible reste dans le code.
      </p>
      <p>Cela donne aussi un sens clair aux échecs.</p>
      <p>
        Si les tests échouent, le workflow a un échec de test. Si la sortie ne correspond pas au
        schéma attendu, il a un échec de validation. S’il atteint sa limite de coût, il s’arrête à
        cause de la politique. Je préfère ces événements concrets à un statut générique
        « l’agent a échoué ».
      </p>
      <p>
        Une fois cette séparation en place, le routage n’a pas besoin d’être particulièrement malin
        au départ. Il doit comprendre le travail.
      </p>
      <p>Une extraction de bon de commande peut se décrire ainsi :</p>

      <Code snippet={code.profileExtraction} />

      <p>Une modification de dépôt a d’autres exigences :</p>

      <Code snippet={code.profileRepoChange} />

      <p>
        Ces définitions de tâches appartiennent au produit. Les noms des modèles changeront.{' '}
        <code>purchase_order_extraction</code> voudra toujours dire à peu près la même chose.
      </p>
      <p>
        La politique peut alors fixer des limites qui ont du sens pour chaque tâche : coût maximal,
        latence, nombre de tentatives et nécessité d’une validation humaine. Une tâche peut autoriser
        0,08 $, 12 secondes et deux tentatives. Une autre peut justifier 1,50 $, 60 secondes, trois
        tentatives et une approbation humaine.
      </p>
      <p>Le code de routage peut rester simple :</p>

      <Code snippet={code.router} />

      <p>
        Je ne dirais pas que ce code règle tout. Réessayer des opérations qui écrivent des données
        pose des questions d’idempotence. Les pannes du fournisseur, l’annulation, les limites de
        débit et la concurrence demandent leur propre traitement.
      </p>
      <p>
        Mais la frontière compte : la politique produit décide de ce qui est acceptable, l’évaluateur
        décide si le résultat passe, et le fournisseur d’inférence exécute le modèle. Garder ces
        responsabilités séparées rend le modèle remplaçable plus tard.
      </p>

      <h2>Valider le résultat, pas la confiance du modèle</h2>

      <p>
        Je n’utiliserais pas la confiance annoncée par le modèle comme raison principale d’accepter
        ou d’escalader un résultat. L’application dispose souvent de preuves plus solides.
      </p>
      <p>
        Une extraction respecte son schéma ou non. Les identifiants référencés peuvent être vérifiés.
        Le SQL peut être analysé et exécuté en lecture seule. Le code peut compiler, passer les tests
        et l’analyse statique. Une réponse fondée sur des documents peut être confrontée aux sources
        qu’elle cite.
      </p>
      <p>
        Ces contrôles ne sont pas parfaits, mais ils portent sur le résultat dont le produit a
        besoin. Pour les tâches sans contrôle objectif, un jeu d’évaluation avec des exemples
        représentatifs et des critères humains reste plus utile que d’essayer des sorties dans un
        playground jusqu’à ce qu’un modèle paraisse plus fort.
      </p>
      <p>
        La recherche suggère que le routage fonctionne quand il est lié à la qualité de la tâche.{' '}
        <Ext href="https://arxiv.org/abs/2305.05176">FrugalGPT</Ext> a évalué des cascades qui
        choisissaient les modèles selon la requête et la qualité estimée de la réponse. Dans certaines
        expériences, il égalait le meilleur modèle individuel avec des réductions de coût allant
        jusqu’à 98 %.
      </p>
      <p>
        <Ext href="https://proceedings.iclr.cc/paper_files/paper/2025/hash/5503a7c69d48a2f86fc00b3dc09de686-Abstract-Conference.html">
          RouteLLM
        </Ext>
        , publié à ICLR 2025, a utilisé des données de préférence pour router entre un modèle plus
        puissant et un modèle moins cher. Les auteurs ont rapporté un coût divisé par plus de deux,
        sans perte de qualité notable dans les scénarios testés.
      </p>
      <p>
        Ces résultats sont des éléments utiles. Ce ne sont pas des prévisions de production pour tous
        les systèmes.
      </p>
      <p>
        Par exemple, si <code>invoice_line_item_extraction</code> commence à ressembler à ceci :
      </p>

      <Code snippet={code.metricsGood} />

      <p>alors la petite voie est probablement le bon choix par défaut pour cette tâche.</p>
      <p>
        Si <code>multi_file_bug_fix</code> ressemble à cela :
      </p>

      <Code snippet={code.metricsBad} />

      <p>
        commencer par le modèle le moins cher relève surtout du rituel. Son prix par token peut être
        plus bas et il peut quand même perdre une fois les nouvelles tentatives et l’escalade prises
        en compte.
      </p>
      <p>C’est là que les données de production devraient remplacer l’instinct d’architecte.</p>
      <p>
        Je veux aussi savoir <em>pourquoi</em> une tâche a été escaladée. <code>schema_validation_failed</code>,{' '}
        <code>tool_call_failed</code>, <code>test_suite_failed</code>,{' '}
        <code>provider_timeout</code> et <code>human_review_required</code> ne me disent pas la même
        chose.
      </p>
      <p>
        Si l’extraction de bons de commande passe de 4 % à 18 % d’escalade, j’ai une piste. Le
        prompt a peut-être changé. Le fournisseur se comporte peut-être autrement. Les clients
        envoient peut-être un nouveau format. Un champ cause peut-être soudain la plupart des échecs.
      </p>
      <p>« Les dépenses en IA ont augmenté » ne suffit pas pour agir.</p>

      <h2>Le modèle doit être remplaçable</h2>

      <p>
        Un modèle de pointe hébergé peut être parfaitement rentable à faible volume. L’auto-hébergement
        ajoute l’approvisionnement en GPU, les mises à jour, la supervision, la capacité inutilisée et
        du temps d’ingénierie. Les modèles locaux peuvent améliorer la confidentialité, la latence ou
        le fonctionnement hors ligne, tout en créant des contraintes de mémoire, de compatibilité
        matérielle, de distribution, de mise à jour et de batterie.
      </p>
      <p>Ces coûts font partie de la même décision.</p>
      <p>
        Gartner{' '}
        <Ext href="https://www.gartner.com/en/newsroom/press-releases/2025-04-09-gartner-predicts-by-2027-organizations-will-use-small-task-specific-ai-models-three-times-more-than-general-purpose-large-language-models">
          prévoit que d’ici 2027
        </Ext>{' '}
        les organisations utiliseront des petits modèles d’IA spécialisés par tâche au moins trois
        fois plus que des LLM généralistes. J’y vois une prévision de spécialisation, pas la fin des
        grands modèles.
      </p>
      <p>
        Pour que cela marche, la logique produit ne peut pas être liée à des noms de modèles dispersés
        dans tout le code. Le produit devrait demander des capacités :
      </p>

      <Code snippet={code.capabilities} />

      <p>
        Aujourd’hui, une capacité peut utiliser un modèle de pointe hébergé. Plus tard, elle pourra
        utiliser un modèle d’API plus petit, un modèle local ou du logiciel déterministe.
      </p>
      <p>
        Pour chaque exécution, je veux toujours le type de tâche, les versions de la politique et du
        prompt, la version du modèle, la taille de l’entrée, le coût, la latence, les validations, les
        nouvelles tentatives, la raison de l’escalade et le résultat final. Cela suffit pour expliquer
        la plupart des décisions quand quelqu’un doit comprendre pourquoi le système s’est comporté
        d’une certaine façon.
      </p>
      <p>
        Construire WEE a renforcé une préférence d’architecture simple : utiliser du logiciel là où le
        système peut donner des garanties. Utiliser des modèles là où la tâche demande du jugement.
        Investir plus de capacité quand la tâche et le coût de l’échec le justifient.
      </p>
      <p className="article-close">
        Le modèle le plus puissant a beaucoup de travail. Il ne devrait simplement pas être
        responsable de tout.
      </p>

      <hr />

      <References title="Références" />
    </>
  );
}
