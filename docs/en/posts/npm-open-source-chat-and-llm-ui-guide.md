---
title: "Open-Source npm Packages for Regular Chat & LLM Chatbox (React / Vue / Node.js Full-Stack, Tool Call & Token Usage Guide)"
description: "A comprehensive guide to open-source npm packages for standard IM/support chat and LLM Chatboxes across React, Vue 3, Svelte, Web Components, React Native, and Node.js backends—covering Tool Calls, Generative UI, Thinking chains, and Token Usage tracking."
pubDate: 2026-12-05
category: "Architecture & Engineering"
tags: ["Chat UI", "LLM", "AI SDK", "React", "Vue", "Socket.IO", "Tool Call", "npm"]
---

# Open-Source npm Packages for Regular Chat & LLM Chatbox (React / Vue / Node.js Full-Stack, Tool Call & Token Usage Guide)

> [中文](../../zh/posts/npm-open-source-chat-and-llm-ui-guide.md) | **English**

In modern web and full-stack TypeScript projects, "building chat" usually means one of two fundamentally different architectures: **standard real-time messaging (IM / group chat / live support)** or an **LLM Chatbox (AI assistant / Copilot / Agent)**. Mixing up their UI interaction models and transport protocols early on often leads to painful rewrites—such as Markdown flickering when streaming tokens into a standard IM bubble, or trying to force multi-user room permissions into an AI chat SDK.

This guide surveys the open-source npm ecosystem for both categories across **React, Vue 3, Svelte, Web Components, React Native**, and **Node.js / TypeScript** backends, with a deep dive into end-to-end **Tool Calls, Generative UI, Thinking chains, and Token Usage tracking**.

```mermaid
flowchart TD
    START["Need to build chat?"] --> TYPE{"Which use case fits?"}

    TYPE -->|"Standard IM / Group Chat / Live Support"| IM_FE{"Frontend framework?"}
    IM_FE -->|"React"| IM_REACT["@chatscope/chat-ui-kit-react / react-chat-elements / @chatui/core"]
    IM_FE -->|"Vue 3 / Cross-Framework"| IM_VUE["vue-advanced-chat (@advanced-chat/components)"]
    IM_FE -->|"React Native"| IM_RN["react-native-gifted-chat"]
    TYPE -->|"Standard IM Backend"| IM_BE{"Scale & architecture?"}
    IM_BE -->|"Fast setup + horizontal scaling"| IM_SIO["socket.io + @socket.io/redis-adapter"]
    IM_BE -->|"Minimal custom protocol"| IM_WS["ws"]
    IM_BE -->|"100k+ concurrent connections"| IM_CENT["Centrifugo + centrifuge"]
    IM_BE -->|"Federation / E2EE"| IM_MAT["matrix-js-sdk"]

    TYPE -->|"LLM Chatbox / AI Agent"| AI_FE{"Frontend framework?"}
    AI_FE -->|"React (Full-featured / Branching / Tool UI)"| AI_ASST["ai + @ai-sdk/react + @assistant-ui/react"]
    AI_FE -->|"React (Ant Design enterprise)"| AI_ANT["ai + @ant-design/x"]
    AI_FE -->|"React (Multi-agent / Lobe style)"| AI_LOBE["@lobehub/ui"]
    AI_FE -->|"React (In-app Copilot)"| AI_COP["@copilotkit/react-core + @copilotkit/react-ui"]
    AI_FE -->|"Vue 3 (Element Plus / TDesign)"| AI_VUE["ai + @ai-sdk/vue + vue-element-plus-x / @tdesign-vue-next/chat"]
    AI_FE -->|"Svelte / Single-tag embed"| AI_CROSS["@ai-sdk/svelte or deep-chat"]
    TYPE -->|"LLM Backend Orchestration"| AI_BE["ai (streamText) / @mastra/core / @langchain/langgraph / @modelcontextprotocol/sdk"]
```

---

## 1. Standard IM Chat vs. LLM Chatbox: Core Architectural Differences

Before comparing packages, it helps to separate how the two systems work under the hood:

| Dimension | Standard Chat (IM / Group / Support) | LLM Chatbox (AI Chat / Agent) |
| :--- | :--- | :--- |
| **Interaction Model** | Multi-user or agent-to-visitor async/real-time messaging | Turn-based request → streaming response between user and model/agent |
| **Primary Transport** | Bidirectional **WebSockets** (`ws`, `Socket.IO`, Centrifugo, Matrix) | Unidirectional **HTTP SSE / Data Streams** (Serverless-friendly) |
| **Rendering Focus** | Plain text, image/audio/video/file attachments, emoji reactions, replies | **High-frequency incremental Markdown**, syntax highlighting, LaTeX, **collapsible Thinking steps** |
| **State Model** | Presence, typing indicators, read receipts, unread counters | `streaming` / `stop` / `tool-calls` / `length` lifecycle, **message branching trees** |
| **Advanced Needs** | Room RBAC, cursor pagination, push notifications, multi-device sync | **Tool Calls / Generative UI**, human-in-the-loop approvals, **Token Usage & tok/s** |

---

## 2. Frontend Open-Source npm Packages (By Framework)

### 1. React / Next.js Ecosystem

#### Standard Chat (IM / Live Support)

| npm Package | License | Positioning & Key Highlights |
| :--- | :---: | :--- |
| [**`@chatscope/chat-ui-kit-react`**](https://github.com/chatscope/chat-ui-kit-react)<br/>`+ @chatscope/use-chat` | **MIT** | Most complete open-source IM UI kit for React (43+ components): `MainContainer`, `ConversationList`, `MessageList`, `MessageInput`, typing indicators, and avatar presence. Themeable via ~400 SCSS variables with built-in a11y; pairs with the headless `@chatscope/use-chat` state library or any custom WebSocket client. |
| [**`react-chat-elements`**](https://github.com/Detaysoft/react-chat-elements) | **MIT** | Lightweight, modular React chat primitives covering message bubbles, system notices, file/audio/meeting cards, and input bars—great for compact support widgets or embedded feeds. |
| [**`@chatui/core`**](https://github.com/alibaba/ChatUI) | **MIT** | Alibaba's open-source conversational UI tailored for **customer support bots and responsive Web/H5 layouts**, featuring rich cards, quick replies, built-in i18n, accessibility, and CSS variable theming. |

#### LLM Chatbox (AI Chat / Copilot)

| npm Package | License | Positioning & Key Highlights |
| :--- | :---: | :--- |
| [**`ai`** + **`@ai-sdk/react`**](https://github.com/vercel/ai) | **Apache-2.0** | **Vercel AI SDK** state/streaming layer for React (no fixed UI). `useChat` handles SSE stream parsing, tool call states, aborts, and surfaces `usage` + `finishReason` via `onFinish`. |
| [**`@assistant-ui/react`**](https://github.com/assistant-ui/assistant-ui)<br/>`+ @assistant-ui/ai-sdk` | **MIT** | Production-grade AI chat UI & headless primitives. Built-in **thread/message branching (edit & regenerate)**, streaming Markdown, Generative UI (`@assistant-ui/react-generative-ui`), human-in-the-loop tool approvals, and `useMessageTiming()` for token/speed display. *(Core frontend packages are MIT; hosted Assistant Cloud is an optional commercial service.)* |
| [**`@ant-design/x`**](https://github.com/ant-design/x)<br/>`+ @ant-design/x-markdown`<br/>`+ @ant-design/x-sdk` | **MIT** | Enterprise AI UI suite from the Ant Design team: conversation management, bubbles, **`ThoughtChain`** reasoning steps, prompt sets, flicker-free streaming Markdown (`@ant-design/x-markdown`), and declarative A2UI stream rendering. |
| [**`@lobehub/ui`**](https://github.com/lobehub/lobe-ui) | **MIT** | Extracted from LobeChat (the `@lobehub/ui` package itself is MIT), optimized for multi-agent layouts, plugin/tool-call panels, rich message metadata footers (model name, token/cost metrics), and low-latency Markdown streaming. |
| [**`@copilotkit/react-core`**<br/>`+ @copilotkit/react-ui`](https://github.com/CopilotKit/CopilotKit) | **MIT** | Built for **in-app AI Copilots, sidebars, and CoAgents**. Uses `useCopilotAction` and `useCoAgent` so agents can read frontend state, execute client actions, and stream Generative UI over the AG-UI protocol. |
| [**`@nlux/react`**](https://github.com/nlkitai/nlux)<br/>`+ @nlux/openai-react`<br/>`+ @nlux/langchain-react` | **Open Source (with restrictions)** | Lightweight standalone `<AiChat />` library with built-in streaming Markdown, personas, and OpenAI / LangServe adapters. **Note**: check sub-package licenses carefully—the core repo uses MPL-2.0 with restrictions prohibiting AI model training on its source code. |

---

### 2. Vue 3 / Nuxt Ecosystem

#### Standard Chat (IM / Group Rooms)

* [**`vue-advanced-chat`** / **`@advanced-chat/components`**](https://github.com/advanced-chat/advanced-chat-components) (**MIT**): The richest backend-agnostic chat room UI in the Vue ecosystem. Supports multi-room switching, unread counters, images/video/files/voice notes, emoji reactions, message replies/edits, online status, and i18n. Modern versions ship under `@advanced-chat/components` as framework-neutral Web Components.

#### LLM Chatbox (AI Chat / Agent)

* **State & Stream Layer**: [**`ai` + `@ai-sdk/vue`**](https://github.com/vercel/ai) (**Apache-2.0**) provides a reactive `useChat()` composable for Vue 3 / Nuxt, managing text and tool-call `parts` automatically.
* [**`vue-element-plus-x`**](https://github.com/element-plus-x/Element-Plus-X) (**MIT**; `element-ui-x` for legacy Vue 2): Enterprise Vue 3 AI UI library built on **Element Plus**. Includes `BubbleList`, `XSender` (with voice and `@` mention support), `Thinking` / `ThoughtChain` (ideal for DeepSeek-R1 / o1 reasoning blocks), `Conversations`, `Prompts`, `FilesCard`, and `Attachments`.
* [**`@tdesign-vue-next/chat`**](https://github.com/Tencent/tdesign-vue-next) (**MIT**): Official AI chat sub-package under Tencent's **TDesign Vue Next** (with Nuxt support via `@tdesign-vue-next/nuxt`), offering dark mode, async thinking indicators, and Vue slot extensibility for Markdown and tool cards.

---

### 3. Svelte, Vanilla JS & Cross-Framework Web Components

* **Svelte / SvelteKit**: [**`ai` + `@ai-sdk/svelte`**](https://github.com/vercel/ai) (**Apache-2.0**) integrates AI streaming and tool states directly with Svelte reactivity.
* [**`deep-chat`** / **`deep-chat-react`**](https://github.com/OvidijusParsiunas/deep-chat) (**MIT**): Framework-agnostic Web Component working across **React, Vue, Angular, Svelte, and Vanilla JS**. Ships with file uploads, webcam/mic capture, speech-to-text/TTS, direct connections to 20+ AI APIs or custom backends, and optional in-browser LLM execution via WebGPU.
* [**`@nlux/core`**](https://github.com/nlkitai/nlux): Vanilla JS conversational UI core.

---

### 4. Mobile & Cross-Platform (React Native)

* [**`react-native-gifted-chat`**](https://github.com/FaridSafi/react-native-gifted-chat) (**MIT**): The de-facto React Native (iOS / Android / `react-native-web`) chat UI toolkit, supporting swipe-to-reply, infinite-scroll history pagination, delivery ticks, quick replies, URL/phone/email auto-parsing, and platform keyboard avoidance. *(With the original repo in maintenance mode, community forks such as `@kesha-antonov/react-native-chat` actively maintain streaming AI and modern RN updates.)*

---

## 3. Backend Open-Source npm Packages (Node.js / TypeScript)

### 1. Standard IM Backends

| npm Package | License | Positioning & Scaling Characteristics |
| :--- | :---: | :--- |
| [**`ws`**](https://github.com/websockets/ws) | **MIT** | Fastest, lightest RFC 6455 WebSocket library for Node.js. Minimal overhead, but **no** built-in auto-reconnect, rooms, or multi-node pub/sub—best when you want total control over a custom wire protocol. |
| [**`socket.io`**](https://github.com/socketio/socket.io)<br/>`+ @socket.io/redis-adapter` | **MIT** | De-facto standard for Node.js real-time chat. Includes rooms, namespaces, auto-reconnection, ACKs, and HTTP long-polling fallback. Add `@socket.io/redis-adapter` + `ioredis` to synchronize broadcasts across multiple Node.js instances via Redis Pub/Sub. |
| [**`centrifuge`**](https://github.com/centrifugal/centrifugo) | **Apache-2.0** (core) / PRO commercial | Client/server ecosystem for **Centrifugo** (a Go-based real-time messaging server). At 100k–1M+ concurrent connections, Centrifugo handles socket termination, heartbeats, and fan-out while Node.js handles auth and publishing. |
| [**`matrix-js-sdk`**](https://github.com/matrix-org/matrix-js-sdk) | **Apache-2.0** | Official JS SDK for the decentralized **Matrix** protocol; pairs with Synapse homeservers for federation and built-in end-to-end encryption (E2EE). |
| [**`yjs`**](https://github.com/yjs/yjs) + `y-websocket` | **MIT** | High-performance CRDT framework for embedding live collaborative docs, whiteboards, or synced comment threads alongside chat. |

> **Zero-cost hosted real-time alternatives**: If you prefer not to operate WebSocket infrastructure yourself, compare free tiers in our provider guides: [Supabase Realtime](../providers/supabase.md) (200 concurrent connections), [Ably](../providers/ably.md), [Pusher](../providers/pusher.md), or [Cloudflare Workers](../providers/cloudflare.md) + [Upstash Redis](../providers/upstash.md).

---

### 2. LLM Chatbox & Agent Backends

| npm Package | License | Positioning & Capabilities |
| :--- | :---: | :--- |
| [**`ai`**](https://github.com/vercel/ai) | **Apache-2.0** | Unified multi-provider LLM interface (OpenAI, Anthropic, Gemini, etc.), `streamText`, Zod-validated `tool()` execution loops, and `toUIMessageStreamResponse` to stream text, tool calls, and `messageMetadata` to the browser. |
| [**`@mastra/core`**](https://github.com/mastra-ai/mastra) | **Apache-2.0** (core) / Enterprise license for `ee/` | TypeScript-first full-stack AI framework combining **Agents, Workflows, Tools, Memory, and Evals** with far less boilerplate than traditional graph libraries. |
| [**`@langchain/langgraph`**](https://github.com/langchain-ai/langgraphjs) | **MIT** | Stateful graph orchestration for complex multi-agent workflows: cycles, conditional routing, persistent checkpoints, and human-in-the-loop interrupts. |
| [**`@modelcontextprotocol/sdk`**](https://github.com/modelcontextprotocol/typescript-sdk) | **Apache-2.0** | Official TypeScript SDK for Anthropic's **Model Context Protocol (MCP)**—exposes databases, filesystems, GitHub, and internal APIs as standardized MCP Servers/Tools. |
| [**`@copilotkit/runtime`**](https://github.com/CopilotKit/CopilotKit) | **MIT** | Backend runtime bridging `<CopilotKit>` frontends with LLM providers or LangGraph agents over the AG-UI protocol, forwarding auth headers and tool calls. |

---

## 4. Deep Dive: Tool Calls, Thinking & Token Usage Support

> **Key takeaway**: Streaming text and Tool Call state management are first-class features in modern AI SDKs and AI UI libraries. However, **Token Usage, latency, and cost metrics are never calculated by UI libraries alone**—your backend/SDK must emit them in stream metadata, and the UI layer reads and renders them.

### 1. Feature Support Matrix

| Capability | `ai` (`useChat`) | `@assistant-ui/react` | `@ant-design/x` | `@lobehub/ui` | `@copilotkit/react-ui` | `vue-element-plus-x` / `@tdesign-vue-next/chat` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Flicker-free Streaming Markdown** | Raw text stream only | ✅ Built-in | ✅ (`@ant-design/x-markdown`) | ✅ Optimized | ✅ Built-in | ✅ (Built-in or via slots) |
| **Server-side Tool Execution** | ✅ (`tool` + `execute`) | ✅ (via AI SDK / LangGraph) | Backend-dependent | Backend-dependent | ✅ (Server + CoAgents) | Backend-dependent (e.g. `@ai-sdk/vue`) |
| **Client-side Tools / Generative UI** | ✅ (`onToolCall` + `parts`) | ✅ (Tool-to-component mapping) | ✅ (A2UI / status slots) | ✅ (Plugin & tool layouts) | ✅ (`useCopilotAction` / `useRenderTool`) | ⚠️ (Custom Vue slot rendering) |
| **Human-in-the-loop Approvals** | DIY orchestration | ✅ (Built-in approval blocks) | ⚠️ (UI confirmation widgets) | ⚠️ (DIY orchestration) | ✅ (via LangGraph interrupts) | ⚠️ (DIY orchestration) |
| **Thinking / Reasoning Folding** | ✅ (Reasoning parts) | ✅ Built-in | ✅ (`ThoughtChain`) | ✅ Built-in | ⚠️ (Agent-dependent) | ✅ (`Thinking` / `ThoughtChain`) |
| **Token Usage & tok/s** | ✅ (`onFinish` + `messageMetadata`) | ✅ (`useMessageTiming()`) | ⚠️ (Slot display, needs backend data) | ⚠️ (Metadata footer, needs backend data) | Focused on context & auth headers | ⚠️ (Slot display, pair with `useChat`) |
| **Conversation Branching** | DIY tree state | ✅ (Built-in thread engine) | App-managed | App-managed | Linear thread primary | App-managed |

---

### 2. Full-Stack Implementation Examples

#### Example A: React + `@assistant-ui/react` + Vercel AI SDK (Tool Call + Token Usage End-to-End)

**Backend Route (`POST /api/chat`): define tools and emit `usage` + `modelId` via `messageMetadata`**

```typescript
import { openai } from "@ai-sdk/openai";
import { streamText, tool, convertToModelMessages } from "ai";
import { z } from "zod";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai("gpt-4o"),
    messages: await convertToModelMessages(messages),
    tools: {
      getWeather: tool({
        description: "Get the current weather for a given city",
        parameters: z.object({
          location: z.string().describe("City name, e.g. San Francisco"),
        }),
        execute: async ({ location }) => {
          return { location, temperature: "22°C", condition: "Sunny" };
        },
      }),
    },
    onStepFinish: ({ finishReason, usage }) => {
      // Track per-step token usage during multi-step tool calling
      console.log("Step finish:", finishReason, usage);
    },
  });

  return result.toUIMessageStreamResponse({
    messageMetadata: ({ part }) => {
      if (part.type === "finish") {
        return { usage: part.totalUsage };
      }
      if (part.type === "finish-step") {
        return { modelId: part.response.modelId };
      }
      return undefined;
    },
  });
}
```

**Frontend Component (`@assistant-ui/react`): read `tokenCount` and `tokensPerSecond`**

```tsx
import type { FC } from "react";
import { useMessageTiming } from "@assistant-ui/react";

export const MessageMetrics: FC = () => {
  const timing = useMessageTiming();
  if (!timing?.tokenCount) return null;

  return (
    <div className="text-xs text-muted-foreground">
      {timing.tokenCount} tokens
      {timing.tokensPerSecond ? ` (${timing.tokensPerSecond.toFixed(1)} tok/s)` : ""}
    </div>
  );
};
```

#### Example B: Vue 3 + `@ai-sdk/vue` + `vue-element-plus-x` (Streaming UI + `usage` & `finishReason`)

```vue
<script setup lang="ts">
import { computed, ref } from "vue";
import { useChat } from "@ai-sdk/vue";
import { BubbleList, XSender } from "vue-element-plus-x";

const input = ref("");
const lastUsage = ref<{ promptTokens?: number; completionTokens?: number; totalTokens?: number } | null>(null);

const { messages, sendMessage } = useChat({
  onFinish: (_message, { usage, finishReason }) => {
    console.log("Finish reason:", finishReason);
    lastUsage.value = usage ?? null;
  },
});

const bubbleItems = computed(() =>
  messages.value.map((m) => ({
    key: m.id,
    role: m.role,
    content: m.parts
      .filter((p): p is { type: "text"; text: string } => p.type === "text")
      .map((p) => p.text)
      .join(""),
  }))
);

function handleSubmit() {
  if (!input.value.trim()) return;
  sendMessage({ text: input.value });
  input.value = "";
}
</script>

<template>
  <BubbleList :list="bubbleItems" />
  <div v-if="lastUsage" class="text-xs">
    Turn usage: {{ lastUsage.totalTokens }} tokens
  </div>
  <XSender v-model="input" @submit="handleSubmit" />
</template>
```

#### Example C: Horizontally Scalable IM Backend (`socket.io` + `@socket.io/redis-adapter`)

```javascript
import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { createAdapter } from "@socket.io/redis-adapter";
import Redis from "ioredis";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

const pubClient = new Redis(process.env.REDIS_URL);
const subClient = pubClient.duplicate();

// Sync rooms and broadcasts across multiple Node.js instances via Redis Pub/Sub
io.adapter(createAdapter(pubClient, subClient));

io.on("connection", (socket) => {
  socket.on("join_room", (room) => socket.join(room));

  socket.on("send_message", ({ room, message, sender }) => {
    io.to(room).emit("receive_message", {
      sender,
      message,
      timestamp: Date.now(),
    });
  });
});

httpServer.listen(3000);
```

---

## 5. Production Pitfalls & Selection Checklist

1. **Do not force standard IM kits to stream LLM Markdown**: Packages like `@chatscope/chat-ui-kit-react` and `vue-advanced-chat` assume discrete, finalized messages. Feeding dozens of Markdown token chunks per second into them often causes re-parse flicker and scroll jitter—always use streaming-aware AI UI libraries for LLM chatboxes.
2. **Watch multi-step Tool Call token accounting**: When an agent executes one or more tool calls before producing a final answer, multiple LLM calls happen inside a single turn. Log billing/quotas in `onStepFinish` or read the aggregated `totalUsage` in `finish` metadata so you do not undercount prompt tokens from earlier tool-selection steps.
3. **Avoid running stateful WebSocket servers inside short-lived Serverless functions**: Platforms like Vercel Functions or Cloudflare Workers are ill-suited for hosting persistent `socket.io` / `ws` servers directly. Deploy standard IM backends on always-on containers/VPS (or offload connections to Centrifugo, [Supabase Realtime](../providers/supabase.md), or [Ably](../providers/ably.md)), whereas LLM HTTP SSE streams work naturally on Serverless runtimes.
4. **Inspect sub-package licenses carefully**: Core UI and transport packages (`@assistant-ui/react`, `@ant-design/x`, `vue-element-plus-x`, `@tdesign-vue-next/chat`, `@chatscope/*`, `socket.io`) are permissively licensed (MIT / Apache-2.0), whereas some projects have split or restricted terms (e.g., `@nlux/*` AI-training clauses, Centrifugo PRO commercial modules, or Mastra `ee/` directories).
5. **Prefer CopilotKit + MCP for deep app integration**: If your AI needs to inspect active UI state (tables, forms, filters) and trigger frontend mutations or query internal systems rather than acting as a standalone chat box, combining `@copilotkit/react-ui` on the client with `@modelcontextprotocol/sdk` on the backend avoids fragile custom SSE event schemas.
