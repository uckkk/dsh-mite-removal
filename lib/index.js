import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "除螨建议";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "mite_removal",
    description: "除螨建议：按参数精确计算，返回明确建议。",
    parameters: {"weekly":{"type":"number","description":"每周清洗次数，默认1"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const freq = Number(a.weekly || 1);
  return { output: { weekly: freq, advice: "每周" + freq + "次：55°C以上热水洗床品，曝晒4小时，除螨仪吸床垫", note: "除螨：床品每周55°C以上水洗/暴晒，湿度<50%抑制尘螨，除螨仪有效但通风更重要。" } };
})(args),
  }));
}

export { apply, inject, name };
