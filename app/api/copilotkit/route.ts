import { NextRequest } from "next/server";
import {
  CopilotRuntime,
  copilotRuntimeNextJSAppRouterEndpoint,
  ExperimentalEmptyAdapter,
  OpenAIAdapter
} from "@copilotkit/runtime";
import OpenAI from "openai";

// const serviceAdapter = new ExperimentalEmptyAdapter();
// 這裏使用openai的適配器呢
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY ,
  baseURL: process.env.OPENAI_BASE_URL ,
});
const serviceAdapter = new OpenAIAdapter({
  // model: "deepseek-chat",
  model: "gpt-4o",
  openai,
  keepSystemRole: true
});
const runtime = new CopilotRuntime({
  // 直接使用 OpenAI API，不需要远程端点
  // remoteEndpoints: [
  //   { url: process.env.COPILOTKIT_REMOTE_ENDPOINT || "http://localhost:8000/copilotkit" },
  // ],
});

export const POST = async (req: NextRequest) => {
  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    serviceAdapter,
    endpoint: "/api/copilotkit",
  });

  return handleRequest(req);
};
