import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveConfig } from "../src/config.mjs";
import { buildRequest } from "../src/llm.mjs";
import { buildModelsRequest, parseModelsWithMeta } from "../src/models.mjs";
import { resolveProviderName } from "../src/providers.mjs";
import { buildChatThinkingBody } from "../src/thinking.mjs";

test("opencode-go：别名解析与默认配置", () => {
	for (const alias of ["opencode-go", "OpenCode-Go", "opencodego", "opencode_go", "opencode go"]) {
		assert.equal(resolveProviderName(alias), "opencode-go", alias);
	}
	const missing = resolveConfig({ Provider: "opencode-go" });
	assert.equal(missing.ok, false);
	assert.match(missing.error, /OpenCodeGoKey/);

	const cfg = resolveConfig({ Provider: "opencode-go", OpenCodeGoKey: "Bearer oc_sk_test" });
	assert.equal(cfg.ok, true);
	assert.equal(cfg.provider, "opencode-go");
	assert.equal(cfg.label, "OpenCode Go");
	assert.equal(cfg.format, "openai");
	assert.equal(cfg.baseURL, "https://opencode.ai/inference/go/openai/v1");
	assert.equal(cfg.model, "deepseek-v4.1-flash");
	assert.equal(cfg.key, "oc_sk_test");
	assert.equal(cfg.vision, true);
	assert.equal(cfg.site, "https://opencode.ai/console");
	assert.equal(cfg.thirdParty, false);
});

test("opencode-go：仅纯文本模型关闭识图", () => {
	for (const model of ["deepseek-v4-pro", "glm-5.3"]) {
		assert.equal(resolveConfig({ Provider: "opencode-go", OpenCodeGoKey: "oc_sk_test", OpenCodeGoModel: model }).vision, false, model);
	}
	for (const model of ["deepseek-v4.1-flash", "glm-5.3-flash", "kimi-k3.1-pro", "gpt-6-luna"]) {
		assert.equal(resolveConfig({ Provider: "opencode-go", OpenCodeGoKey: "oc_sk_test", OpenCodeGoModel: model }).vision, true, model);
	}
});

test("opencode-go：对话请求携带 Bearer 与 x-opencode-session，且支持 reasoning_effort", () => {
	const cfg = resolveConfig({
		Provider: "opencode-go",
		OpenCodeGoKey: "oc_sk_test",
		OpenCodeGoModel: "kimi-k3.1-pro",
		ThinkingLevel: "high",
	});
	assert.deepEqual(cfg.body, { reasoning_effort: "high" });
	assert.deepEqual(buildChatThinkingBody(cfg, "low"), { reasoning_effort: "low" });

	const req = buildRequest({ ...cfg, sessionId: "sess-123" }, "sys", [{ role: "user", parts: [{ type: "text", text: "你好" }] }]);
	assert.equal(req.url, "https://opencode.ai/inference/go/openai/v1/chat/completions");
	assert.equal(req.headers.Authorization, "Bearer oc_sk_test");
	assert.equal(req.headers["x-opencode-session"], "sess-123");
	assert.ok(req.headers["User-Agent"]);
	const body = JSON.parse(req.body);
	assert.equal(body.model, "kimi-k3.1-pro");
	assert.equal(body.reasoning_effort, "high");
	assert.equal(body.stream, false);

	const noSession = buildRequest(cfg, "sys", [{ role: "user", parts: [{ type: "text", text: "你好" }] }]);
	assert.equal(noSession.headers["x-opencode-session"], "siri-llm-default");
});

test("opencode-go：模型列表走 /inference/go/v1/models，过滤 decision/embedding 并提取思考档位", () => {
	const req = buildModelsRequest({
		provider: "opencode-go",
		format: "openai",
		baseURL: "https://opencode.ai/inference/go/openai/v1",
		key: "oc_sk_test",
	});
	assert.equal(req.url, "https://opencode.ai/inference/go/v1/models");
	assert.equal(req.headers.Authorization, "Bearer oc_sk_test");

	const payload = {
		object: "list",
		data: [
			{ id: "deepseek-v4.1-flash", type: "chat", capabilities: { reasoning: { supported: true, effort: ["low", "high", "max"] } } },
			{ id: "glm-5.3", type: "chat", capabilities: { reasoning: { supported: true, effort: ["low", "high", "max"] } } },
			{ id: "jev-1.16", type: "decision" },
			{ id: "qwen3-embedding-8b", type: "embedding" },
		],
	};
	const parsed = parseModelsWithMeta(200, JSON.stringify(payload));
	assert.deepEqual(parsed.models, ["deepseek-v4.1-flash", "glm-5.3"]);
	assert.deepEqual(parsed.meta, {
		"deepseek-v4.1-flash": { levels: ["low", "high", "max"] },
		"glm-5.3": { levels: ["low", "high", "max"] },
	});
});
