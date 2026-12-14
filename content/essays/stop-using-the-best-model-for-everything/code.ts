import type { Snippet } from '@/components/sections/Writing/code/Code';

export const costFormula: Snippet = {
  txt: {
    name: 'effective-cost.txt',
    code: `effective cost =
  inference
  + retries
  + validation
  + escalation
  + operational overhead
  + human intervention
  ---------------------------------
  successfully completed tasks`,
  },
};

export const profileExtraction: Snippet = {
  go: {
    name: 'profiles.go',
    code: `profile := TaskProfile{
	Kind:         "purchase_order_extraction",
	Risk:         RiskMedium,
	Capabilities: []Capability{StructuredOutput},
	ContextSize:  ContextSmall,
	Validation:   "schema_and_reference_check",
}`,
  },
  py: {
    name: 'profiles.py',
    code: `TaskProfile(
    kind="purchase_order_extraction",
    risk="medium",
    capabilities={"structured_output"},
    context_size="small",
    validation="schema_and_reference_check",
)`,
  },
  ts: {
    name: 'profiles.ts',
    code: `const profile: TaskProfile = {
  kind: "purchase_order_extraction",
  risk: "medium",
  capabilities: ["structured_output"],
  contextSize: "small",
  validation: "schema_and_reference_check",
};`,
  },
};

export const profileRepoChange: Snippet = {
  go: {
    name: 'profiles.go',
    code: `profile := TaskProfile{
	Kind:         "repository_change",
	Risk:         RiskHigh,
	Capabilities: []Capability{Code, ToolUse, LongContext},
	ContextSize:  ContextLarge,
	Validation:   "tests_and_diff_review",
}`,
  },
  py: {
    name: 'profiles.py',
    code: `TaskProfile(
    kind="repository_change",
    risk="high",
    capabilities={"code", "tool_use", "long_context"},
    context_size="large",
    validation="tests_and_diff_review",
)`,
  },
  ts: {
    name: 'profiles.ts',
    code: `const profile: TaskProfile = {
  kind: "repository_change",
  risk: "high",
  capabilities: ["code", "tool_use", "long_context"],
  contextSize: "large",
  validation: "tests_and_diff_review",
};`,
  },
};

export const router: Snippet = {
  go: {
    name: 'router.go',
    code: `func Execute(ctx context.Context, task Task, payload Payload) (Output, error) {
	profile := taskClassifier.Profile(task, payload)

	if deterministicRegistry.CanHandle(profile) {
		return deterministicRegistry.Execute(ctx, profile, payload)
	}

	policy := policyStore.Get(profile.Kind, profile.Risk)

	candidates := modelRegistry.Match(MatchQuery{
		Capabilities:  profile.Capabilities,
		ContextTokens: profile.ContextTokens,
	})

	candidates = router.Rank(candidates, RankInput{
		Profile:           profile,
		Policy:            policy,
		HistoricalResults: metrics.History(profile.Kind),
	})

	for i, model := range candidates {
		if i+1 > policy.MaxAttempts {
			break
		}

		if budget.WouldExceed(policy.MaxCostUSD) {
			break
		}

		result, err := inference.Run(ctx, RunInput{
			Model:   model,
			Payload: payload,
			Timeout: policy.MaxLatency,
		})
		if err != nil {
			return Output{}, err
		}

		evaluation := evaluator.Evaluate(profile, payload, result)

		telemetry.Record(Run{
			TaskKind:   profile.Kind,
			Model:      model,
			Cost:       result.Cost,
			Latency:    result.Latency,
			Evaluation: evaluation,
		})

		if !evaluation.Accepted {
			continue
		}

		if policy.RequiresHumanApproval {
			return reviewQueue.Submit(ctx, task, result, evaluation)
		}

		return result.Output, nil
	}

	return Output{}, &ExecutionPolicyExhausted{Kind: profile.Kind}
}`,
  },
  py: {
    name: 'router.py',
    code: `def execute(task, payload):
    profile = task_classifier.profile(task, payload)

    if deterministic_registry.can_handle(profile):
        return deterministic_registry.execute(profile, payload)

    policy = policy_store.get(profile.kind, profile.risk)

    candidates = model_registry.match(
        capabilities=profile.capabilities,
        context_tokens=profile.context_tokens,
    )

    candidates = router.rank(
        candidates,
        profile=profile,
        policy=policy,
        historical_results=metrics.history(profile.kind),
    )

    for attempt, model in enumerate(candidates, start=1):
        if attempt > policy.max_attempts:
            break

        if budget.would_exceed(policy.max_cost_usd):
            break

        result = inference.run(
            model=model,
            payload=payload,
            timeout_ms=policy.max_latency_ms,
        )

        evaluation = evaluator.evaluate(
            profile=profile,
            payload=payload,
            result=result,
        )

        telemetry.record(
            task_kind=profile.kind,
            model=model,
            cost=result.cost,
            latency=result.latency,
            evaluation=evaluation,
        )

        if not evaluation.accepted:
            continue

        if policy.requires_human_approval:
            return review_queue.submit(task, result, evaluation)

        return result.output

    raise ExecutionPolicyExhausted(profile.kind)`,
  },
  ts: {
    name: 'router.ts',
    code: `export async function execute(task: Task, payload: Payload): Promise<Output> {
  const profile = taskClassifier.profile(task, payload);

  if (deterministicRegistry.canHandle(profile)) {
    return deterministicRegistry.execute(profile, payload);
  }

  const policy = policyStore.get(profile.kind, profile.risk);

  let candidates = modelRegistry.match({
    capabilities: profile.capabilities,
    contextTokens: profile.contextTokens,
  });

  candidates = router.rank(candidates, {
    profile,
    policy,
    historicalResults: metrics.history(profile.kind),
  });

  for (const [i, model] of candidates.entries()) {
    if (i + 1 > policy.maxAttempts) break;

    if (budget.wouldExceed(policy.maxCostUsd)) break;

    const result = await inference.run({
      model,
      payload,
      timeoutMs: policy.maxLatencyMs,
    });

    const evaluation = evaluator.evaluate({ profile, payload, result });

    telemetry.record({
      taskKind: profile.kind,
      model,
      cost: result.cost,
      latency: result.latency,
      evaluation,
    });

    if (!evaluation.accepted) continue;

    if (policy.requiresHumanApproval) {
      return reviewQueue.submit(task, result, evaluation);
    }

    return result.output;
  }

  throw new ExecutionPolicyExhausted(profile.kind);
}`,
  },
};

export const metricsGood: Snippet = {
  txt: {
    name: 'invoice_line_item_extraction',
    code: `small model
success rate:       99.4%
p95 latency:        430 ms
cost per success:   $0.0018
escalation rate:    0.6%`,
  },
};

export const metricsBad: Snippet = {
  txt: {
    name: 'multi_file_bug_fix',
    code: `small model
success rate:       41%
retry rate:         38%
escalation rate:    71%

strong model
success rate:       86%
retry rate:         9%`,
  },
};

export const capabilities: Snippet = {
  go: {
    name: 'capabilities.go',
    code: `const (
	ExtractPurchaseOrder    Capability = "extract_purchase_order"
	ClassifySupportRequest  Capability = "classify_support_request"
	ReviewCodeChange        Capability = "review_code_change"
	GenerateCustomerSummary Capability = "generate_customer_summary"
)`,
  },
  py: {
    name: 'capabilities.py',
    code: `class Capability(StrEnum):
    EXTRACT_PURCHASE_ORDER = "extract_purchase_order"
    CLASSIFY_SUPPORT_REQUEST = "classify_support_request"
    REVIEW_CODE_CHANGE = "review_code_change"
    GENERATE_CUSTOMER_SUMMARY = "generate_customer_summary"`,
  },
  ts: {
    name: 'capabilities.ts',
    code: `export type Capability =
  | "extract_purchase_order"
  | "classify_support_request"
  | "review_code_change"
  | "generate_customer_summary";`,
  },
};
