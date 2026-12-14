import Ext from '../Ext';

// cited works keep their original titles in every language
export default function References({ title }: { title: string }) {
  return (
    <>
      <h2>{title}</h2>
      <ul className="article-refs">
        <li>
          <Ext href="https://github.com/thettteus/workflow-execution-engine">
            WEE — Workflow Execution Engine
          </Ext>
          .
        </li>
        <li>
          Stanford HAI.{' '}
          <Ext href="https://hai.stanford.edu/ai-index/2025-ai-index-report">
            The 2025 AI Index Report
          </Ext>
          .
        </li>
        <li>
          Chen, Lingjiao; Zaharia, Matei; Zou, James.{' '}
          <Ext href="https://arxiv.org/abs/2305.05176">
            FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving
            Performance
          </Ext>
          .
        </li>
        <li>
          Ong, Isaac et al.{' '}
          <Ext href="https://proceedings.iclr.cc/paper_files/paper/2025/hash/5503a7c69d48a2f86fc00b3dc09de686-Abstract-Conference.html">
            RouteLLM: Learning to Route LLMs from Preference Data
          </Ext>
          .
        </li>
        <li>
          Cao, Jerry et al.{' '}
          <Ext href="https://arxiv.org/abs/2603.21389">
            Task-Specific Efficiency Analysis: When Small Language Models Outperform Larger
            Models
          </Ext>
          .
        </li>
        <li>
          Gartner.{' '}
          <Ext href="https://www.gartner.com/en/newsroom/press-releases/2025-04-09-gartner-predicts-by-2027-organizations-will-use-small-task-specific-ai-models-three-times-more-than-general-purpose-large-language-models">
            Organizations Will Use Small, Task-Specific AI Models Three Times More Than
            General-Purpose LLMs
          </Ext>
          .
        </li>
        <li>
          PrismML. <Ext href="https://prismml.com/news/bonsai-27b">Announcing Bonsai 27B</Ext>.
        </li>
        <li>
          OpenAI. <Ext href="https://developers.openai.com/api/docs/pricing">API pricing</Ext>.
        </li>
      </ul>
    </>
  );
}
