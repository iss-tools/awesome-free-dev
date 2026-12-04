---
title: "Cordis-Like Microkernels & Plugin Frameworks Guide (JS/TS, PHP & Polyglot)"
description: "Deep dive into the Cordis microkernel paradigm (hierarchical Context, reactive DI, and revertible effects), with side-by-side Cordis/Effect/Spiral code examples, a 50-line DIY TypeScript microkernel prototype, polyglot license matrices, and in-process vs. sandboxed plugin trade-offs."
pubDate: 2026-12-04
category: "Architecture & Engineering"
tags: ["Microkernel", "Plugin Architecture", "Cordis", "IoC", "Dependency Injection", "Effect", "Spiral"]
---

# Cordis-Like Microkernels & Plugin Frameworks Guide (JS/TS, PHP & Polyglot)

> [中文](../../zh/posts/microkernel-plugin-frameworks-guide.md) | **English**

When building long-running extensible systems—such as **AI Agent harnesses**, **multi-platform chatbots**, **long-lived gateways**, **modular monolith SaaS platforms**, or **extensible editors/CLIs**—traditional IoC/DI containers only solve *boot-time wiring*. They rarely solve **runtime hot-swapping, hierarchical context isolation, and automatic side-effect teardown**.

Modern microkernels led by [**Cordis**](https://github.com/cordiverse/cordis) are built specifically for this gap. This guide breaks down the Cordis paradigm, compares **Cordis, Effect, and Spiral** on the same scenario, walks through a **50-line zero-dependency TypeScript prototype**, maps comparable open-source packages and licenses across **JS/TS, PHP, Python, Go, Rust, JVM, and .NET**, and draws the architectural line between **in-process microkernels** and **out-of-process/sandboxed plugins**.

```mermaid
flowchart TD
    START["Need a Microkernel / Plugin Architecture?"] --> RUNTIME{"Execution Profile?"}
    RUNTIME -->|"Short-lived / Standard CRUD / PHP-FPM"| SIMPLE["Use standard layered architecture or basic DI; avoid over-engineering"]
    RUNTIME -->|"Strict isolation for untrusted 3rd-party code"| SANDBOX["Out-of-process / Sandbox: Extism (WASM), hashicorp/go-plugin, isolated-vm"]
    RUNTIME -->|"Long-running in-process extensibility & isolation"| LANG{"Target Stack?"}

    LANG -->|"JS / TS"| JS_NEED{"Core Priority?"}
    JS_NEED -->|"Hot-swap + automatic side-effect rollback"| JS_CORDIS["Cordis / Effect (Layer + Scope)"]
    JS_NEED -->|"Boot-time DAG encapsulation"| JS_AVVIO["avvio / Backstage / Hapi"]
    JS_NEED -->|"Lightweight hooks / DIY kernel primitives"| JS_HOOK["tapable / hookable / unctx + effectScope"]

    LANG -->|"PHP"| PHP_NEED{"Runtime Mode?"}
    PHP_NEED -->|"RoadRunner / Swoole long-running"| PHP_LONG["spiral/core + spiral/boot / hyperf/di"]
    PHP_NEED -->|"Standard modular / standalone container"| PHP_STD["symfony/http-kernel / league/container / PHP-DI"]

    LANG -->|"Python / Go / Rust / JVM / .NET"| OTHER["Python: dishka, svcs, pluggy<br/>Go: uber-go/fx, samber/do<br/>Rust: Bevy App+Plugin<br/>JVM: OSGi, PF4J, Cordis4j<br/>.NET: Autofac + MEF"]
```

---

## 1. What Makes Cordis Different? (Core Problems Solved)

[**Cordis**](https://github.com/cordiverse/cordis) is an open-source TypeScript meta-framework extracted from the Koishi chatbot ecosystem (and also adopted in agent runtimes such as DeepSeek Harness). Rather than acting as a static DI container, it models **spatiotemporal composability** via three core primitives:

1. **Hierarchical `Context` Tree**: Forks isolated sub-contexts so parent services inherit downward while child plugins and configurations never leak into sibling or global scopes.
2. **Reactive Coeffects (`Service` + `inject`)**: Plugins explicitly declare the services they provide and consume. When an upstream service mounts, unmounts, or is replaced at runtime, dependent plugins automatically react.
3. **Revertible Effects (`Fiber`)**: Every side effect registered through `ctx` (event listeners, timers, sub-services) is tracked under the plugin's fiber. Unloading or rolling back a plugin automatically reverses all registrations in **LIFO (Last-In, First-Out)** order, preventing ghost listeners and memory leaks.

### Four Core Problems Solved

| Pain Point | Limitation of Traditional DI / Frameworks | Microkernel Solution (Cordis / Scoped Runtime) |
| :--- | :--- | :--- |
| **Easy to start, hard to unload** | Only wires objects at startup; unloading requires manual `off` / `clearInterval` / `close` calls that are easy to miss | Side effects bind to a `Context` / `Scope` and are automatically rolled back in reverse order on disposal |
| **Implicit dependency hell** | Relies on fragile manual `init()` ordering; hot-swapping an underlying provider leaves downstream consumers stale | Declarative dependency graph (`inject` / `deps`) orchestrates readiness and dynamic re-binding |
| **Per-scope configuration isolation** | Global singletons struggle when Tenant/Channel A enables Plugin X while Tenant B disables or reconfigures it | Hierarchical `Context` / `Scope` trees isolate state and config per branch |
| **Core stability vs. rapid iteration** | Business features accumulate inside core code, increasing blast radius | The kernel stays tiny and stable (lifecycle, events, service registry); features live in decoupled plugins |

---

## 2. Cross-Ecosystem Capability Matrix

A high-level comparison across ecosystems and isolation tiers (`✅` native / `⚠️` partial or via extra wiring / `❌` not built-in):

| Solution | Language | License | Runtime Hot-Unload | Auto Side-Effect Rollback | Hierarchical Scopes | Reactive Re-binding | Crash / Security Isolation |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| [**Cordis**](https://github.com/cordiverse/cordis) | TS / JS | **MIT** | ✅ | ✅ | ✅ | ✅ | ❌ (In-process) |
| [**Effect**](https://github.com/Effect-TS/effect) (`Layer` + `Scope`) | TS / JS | **MIT** | ⚠️ | ✅ | ✅ | ⚠️ | ❌ (In-process) |
| [**avvio**](https://github.com/fastify/avvio) | JS / TS | **MIT** | ❌ | ❌ | ✅ (DAG) | ❌ | ❌ (In-process) |
| [**tapable**](https://github.com/webpack/tapable) / [**hookable**](https://github.com/unjs/hookable) | JS / TS | **MIT** | ❌ | ❌ | ❌ | ❌ | ❌ (In-process) |
| [**InversifyJS**](https://github.com/inversify/InversifyJS) / [**Awilix**](https://github.com/jeffijoe/awilix) | TS / JS | **MIT** | ❌ | ❌ | ⚠️ (Scoped) | ❌ | ❌ (In-process) |
| [**spiral/core**](https://github.com/spiral/core) + [**spiral/boot**](https://github.com/spiral/boot) | PHP | **MIT** | ⚠️ | ✅ (`#[Finalize]`) | ✅ (`runScope`) | ❌ | ❌ (In-process) |
| [**symfony/http-kernel**](https://github.com/symfony/http-kernel) | PHP | **MIT** | ❌ | ❌ | ❌ (Compile-time) | ❌ | ❌ (In-process) |
| [**dishka**](https://github.com/reagento/dishka) / [**svcs**](https://github.com/hynek/svcs) | Python | **MIT** | ⚠️ | ✅ (`yield`/CM) | ✅ | ❌ | ❌ (In-process) |
| [**uber-go/fx**](https://github.com/uber-go/fx) | Go | **MIT** | ❌ | ⚠️ (Process shutdown) | ❌ | ❌ | ❌ (In-process) |
| **OSGi** (Equinox / Felix) | Java | **EPL / Apache-2.0** | ✅ | ⚠️ (Bundle stop) | ✅ (ClassLoader) | ✅ (DS/Tracker) | ⚠️ (ClassLoader) |
| [**Extism**](https://github.com/extism/extism) | Polyglot (WASM) | **BSD-3-Clause** | ✅ | ✅ (Instance drop) | ✅ (Linear mem) | ❌ | ✅ (WASM sandbox) |
| [**hashicorp/go-plugin**](https://github.com/hashicorp/go-plugin) | Go / gRPC | **MPL-2.0** | ✅ | ✅ (Process exit) | ✅ (OS process) | ❌ | ✅ (Subprocess) |

---

## 3. Side-by-Side Code Comparison: Cordis vs. Effect vs. Spiral (PHP)

To see how these three scoped-cleanup paradigms feel in practice, here is the same minimal scenario across all three: **register a `Cache` service with cleanup logic, run dependent logic, and automatically release resources when the plugin/scope exits**.

### 1. Cordis (TypeScript: OOP Context + Automatic Fiber Rollback)

```typescript
import { Context, Service } from 'cordis'

declare module 'cordis' {
  interface Context {
    cache: CacheService
  }
  interface Events {
    'task/run'(key: string): void
  }
}

class CacheService extends Service {
  constructor(ctx: Context) {
    super(ctx, 'cache')
    // Automatically release underlying resources on disposal
    ctx.on('dispose', () => console.log('Cache connection closed'))
  }
  get(key: string) {
    return `value:${key}`
  }
}

const workerPlugin = Object.assign(
  (ctx: Context) => {
    // Event listeners attach to this Fiber and auto-unsubscribe on unload
    ctx.on('task/run', (key) => {
      console.log('hit ->', ctx.cache.get(key))
    })
  },
  { inject: ['cache'] } // Spatial dependency: activates only when cache is ready
)

const root = new Context()
await root.plugin(CacheService)
const fiber = root.plugin(workerPlugin)

root.emit('task/run', 'user:1')
await fiber.dispose() // Unloads workerPlugin and its listeners without touching CacheService
await root.fiber.dispose() // Tears down root in LIFO order, closing CacheService
```

### 2. Effect (TypeScript: Functional `Layer.scoped` + `acquireRelease`)

```typescript
import { Context, Effect, Layer } from 'effect'

class CacheService extends Context.Tag('CacheService')<
  CacheService,
  { readonly get: (key: string) => Effect.Effect<string> }
>() {}

// Layer.scoped binds acquisition and release to the Scope lifecycle
const CacheLive = Layer.scoped(
  CacheService,
  Effect.acquireRelease(
    Effect.sync(() => {
      console.log('Cache connected')
      return { get: (key: string) => Effect.succeed(`value:${key}`) }
    }),
    () => Effect.sync(() => console.log('Cache connection closed'))
  )
)

const program = Effect.gen(function* () {
  const cache = yield* CacheService
  const val = yield* cache.get('user:1')
  console.log('hit ->', val)
})

// Scope automatically runs the release finalizer on completion, error, or interruption
Effect.runPromise(Effect.provide(program, CacheLive))
```

### 3. Spiral (PHP: `runScope` Isolated Scope + `#[Finalize]` Auto Cleanup)

```php
<?php

use Spiral\Core\Attribute\Finalize;
use Spiral\Core\Container;
use Spiral\Core\Scope;

#[Finalize('destroy')]
final class CacheService
{
    public function get(string $key): string
    {
        return "value:{$key}";
    }

    // Automatically invoked when the owning Scope exits (prevents RoadRunner/Swoole leaks)
    public function destroy(): void
    {
        echo "Cache connection closed\n";
    }
}

$container = new Container();

$container->runScope(
    new Scope(bindings: [CacheService::class => CacheService::class]),
    function (CacheService $cache): void {
        echo 'hit -> ' . $cache->get('user:1') . "\n";
    }
);
// CacheService::destroy() runs automatically upon exiting runScope
```

> **Takeaway**: **Cordis** feels closest to conventional JS/TS event/plugin ergonomics and shines at runtime hot-swapping; **Effect** gives the strongest compile-time guarantees across errors, concurrency, and resources; **Spiral** offers the most ergonomic scoped-cleanup model for long-running PHP runtimes.

---

## 4. A 50-Line Zero-Dependency Cordis-Like Microkernel in TypeScript

The fastest way to internalize how Cordis works under the hood is to build a minimal prototype. These ~50 lines implement **prototype-chained context inheritance (`fork`) + effect tracking (`effect`) + LIFO rollback (`dispose`)**:

```typescript
type Disposer = () => void

class MiniContext {
  private disposers: Disposer[] = []
  private children = new Set<MiniContext>()
  private listeners = new Map<string, Set<(...args: any[]) => void>>()
  public services: Record<string, unknown>

  constructor(parent?: MiniContext) {
    // Prototype chain enables downward inheritance without polluting parent scopes
    this.services = parent ? Object.create(parent.services) : Object.create(null)
    if (parent) {
      parent.children.add(this)
      this.effect(() => parent.children.delete(this))
    }
  }

  /** Fork an isolated child context (a plugin scope) */
  fork(): MiniContext {
    return new MiniContext(this)
  }

  /** Register a revertible side effect */
  effect(dispose: Disposer): void {
    this.disposers.push(dispose)
  }

  /** Provide a service in this scope and auto-remove on disposal */
  provide<T>(name: string, service: T): void {
    this.services[name] = service
    this.effect(() => {
      delete this.services[name]
    })
  }

  /** Mount a plugin and return its scope handle for hot-unloading */
  plugin(fn: (ctx: MiniContext) => void): MiniContext {
    const scope = this.fork()
    fn(scope)
    return scope
  }

  /** Subscribe to an event with automatic unsubscription on disposal */
  on(event: string, handler: (...args: any[]) => void): void {
    const set = this.listeners.get(event) ?? new Set()
    set.add(handler)
    this.listeners.set(event, set)
    this.effect(() => set.delete(handler))
  }

  /** Broadcast an event to this scope and all nested branches */
  emit(event: string, ...args: any[]): void {
    this.listeners.get(event)?.forEach((fn) => fn(...args))
    this.children.forEach((child) => child.emit(event, ...args))
  }

  /** Recursively dispose children, then roll back effects in LIFO order */
  dispose(): void {
    for (const child of [...this.children]) child.dispose()
    while (this.disposers.length) this.disposers.pop()!()
  }
}
```

Production Cordis builds on this foundation with **async plugin lifecycles**, **Proxy-backed reactive dependency tracking (`inject`)**, **hot config reconciliation**, and **TypeScript declaration merging**. For smaller tools that just need clean plugin teardown, this 50-line pattern is often enough on its own.

---

## 5. JavaScript / TypeScript Ecosystem

### 1. Microkernels, Context Isolation & Lifecycle Orchestration

| Project / Package | License | Status | Focus & Core Mechanism |
| :--- | :--- | :--- | :--- |
| [**`cordis`**](https://github.com/cordiverse/cordis) *(Baseline)* | **MIT** | Active | Hierarchical `Context` + reactive `Service` + `Fiber` LIFO side-effect rollback built for runtime hot-swapping |
| [**`effect`**](https://github.com/Effect-TS/effect) (`Context` + `Layer` + `Scope`) | **MIT** | Active | Functional effect runtime; `Layer` wires dependency graphs and `Scope` + `acquireRelease` guarantees reverse cleanup |
| [**`avvio`**](https://github.com/fastify/avvio) | **MIT** | Active | Powers Fastify with **DAG encapsulation** and `dependencies` checks; focused on boot-time loading |
| [**Backstage Backend System**](https://github.com/backstage/backstage) | **Apache-2.0** | Active | Enterprise developer portal backend using `createBackendPlugin` and explicit `deps` service declarations |
| [**`@hapi/hapi`**](https://github.com/hapijs/hapi) | **BSD-3-Clause** | Maintained | Plugin-first web kernel with `server.register()` isolation and `dependencies` declarations |
| [**`@adonisjs/fold`**](https://github.com/adonisjs/fold) | **MIT** | Active | Standalone AdonisJS IoC kernel using two-phase `register()` / `boot()` `ServiceProvider` classes |
| [**`@deepkit/app`**](https://github.com/deepkit/deepkit-framework) | **MIT** | Active | Runtime-typed TS framework offering token-free DI and `App` + `imports` module composition |
| [**`moleculer`**](https://github.com/moleculerjs/moleculer) | **MIT** | Active | Microservices `ServiceBroker` with actions, middleware, `mixins`, and dev hot-reload |
| [**`c9/architect`**](https://github.com/c9/architect) | **MIT** | ⚠️ Historical | Early Cloud9 IDE microkernel (`consumes` / `provides`); inactive for years—use as architectural reference only |

### 2. Hook & Extension-Point Kernels

- [**`tapable`**](https://github.com/webpack/tapable) (**MIT**): Webpack's plugin engine supporting sync, async, parallel, waterfall, and bail hooks.
- [**`unjs/hookable`**](https://github.com/unjs/hookable) (**MIT**): Tiny, zero-dependency async hook system used across Nuxt and Nitro (`callHook` / `addHooks`).
- [**`bpmn-io/didi`**](https://github.com/bpmn-io/didi) (**MIT**): Lightweight modular DI container powering `bpmn-js` and `diagram-js` (`__depends__`, `__init__`).
- [**`@umijs/core`**](https://github.com/umijs/umi) (**MIT**): Engineering-oriented plugin kernel with presets, lifecycle hooks, and config validation.

### 3. Low-Level Primitives for DIY Kernels

- [**`@vue/reactivity`**](https://github.com/vuejs/core/tree/main/packages/reactivity) (**MIT**) `effectScope` + `onScopeDispose`: Standalone reactive effect scope that collects watchers/effects and disposes them cleanly on `scope.stop()`.
- [**`unjs/unctx`**](https://github.com/unjs/unctx) (**MIT**): Brings Vue-style implicit composable context across async `await` boundaries via `AsyncLocalStorage` or global slots.

### 4. Traditional IoC / DI Containers (Boot-Time Wiring)

- [**InversifyJS**](https://github.com/inversify/InversifyJS) (**MIT**): Mature TypeScript IoC container powering platforms like Eclipse Theia.
- [**Awilix**](https://github.com/jeffijoe/awilix) (**MIT**): Decorator-free, proxy-based Node.js container with scoped lifetimes and no `reflect-metadata`.
- [**TSyringe**](https://github.com/microsoft/tsyringe) (**MIT**): Lightweight constructor-injection container from Microsoft.

---

## 6. PHP Ecosystem

Classic PHP-FPM resets memory after every request, so older libraries focused on compile/boot-time wiring. Under long-running runtimes (**RoadRunner / Swoole / Swow**), PHP needs the same strict scope isolation and automatic cleanup as Node.js.

| Package | License | Runtime Fit | Core Mechanism & Ideal Use |
| :--- | :--- | :--- | :--- |
| [**`spiral/core`**](https://github.com/spiral/core) + [**`spiral/boot`**](https://github.com/spiral/boot) | **MIT** | Long-running (RoadRunner) | **Closest to Cordis**: nested `$container->runScope()` isolation, `#[Scope]` restrictions, and automatic `#[Finalize]` / `FinalizerInterface` cleanup |
| [**`symfony/http-kernel`**](https://github.com/symfony/http-kernel) + [**`symfony/dependency-injection`**](https://github.com/symfony/dependency-injection) | **MIT** | General / Enterprise | PHP's premier microkernel & Bundle architecture (`Bundle` + DI `Extension` + `CompilerPass`), powering Drupal and Shopware |
| [**`hyperf/di`**](https://github.com/hyperf/hyperf) + `ConfigProvider` | **MIT** | Long-running (Swoole/Swow) | Coroutine DI + AOP; each component exports a `ConfigProvider` (auto-discovered via Composer `extra`) for bindings, listeners, and middleware |
| [**`laminas/laminas-modulemanager`**](https://github.com/laminas/laminas-modulemanager) | **BSD-3-Clause** | Modular MVC | Dedicated module kernel orchestrating `loadModules` / `init` lifecycle events across discrete modules |
| [**`illuminate/container`**](https://github.com/illuminate/container) + [**`nwidart/laravel-modules`**](https://github.com/nWidart/laravel-modules) | **MIT** | General / Laravel | Standard two-phase `ServiceProvider` (`register()` / `boot()`) model for modular monoliths and packages |
| [**`league/container`**](https://github.com/thephpleague/container) | **MIT** | Lightweight DIY kernel | Compact PSR-11 container centered on `ServiceProvider` classes; pairs cleanly with `league/event` |
| [**`php-di/php-di`**](https://github.com/PHP-DI/PHP-DI) | **MIT** | Lightweight DIY kernel | Zero-config autowiring and PHP Attributes container, widely adopted in standalone and bridged apps |
| [**`yiisoft/di`**](https://github.com/yiisoft/di) | **BSD-3-Clause** | Lightweight DIY kernel | Strict, decoupled PSR-11 container extracted from Yii 3 with minimal dependencies |

---

## 7. Polyglot Reference Matrix

| Language / Runtime | Notable Packages | License | Core Mechanism vs. Cordis |
| :--- | :--- | :--- | :--- |
| **Python** | [**`reagento/dishka`**](https://github.com/reagento/dishka) | **MIT** | Nested scopes (`Scope.APP`, `Scope.REQUEST`) with generator `yield` finalizers for automatic scope cleanup |
| **Python** | [**`hynek/svcs`**](https://github.com/hynek/svcs) | **MIT** | Lightweight service locator built on *"context managers all the way down"* for guaranteed resource teardown |
| **Python** | [**`pytest-dev/pluggy`**](https://github.com/pytest-dev/pluggy) | **MIT** | `pytest`'s hook kernel (`@hookspec` / `@hookimpl`) with keyword-argument injection |
| **Go** | [**`uber-go/fx`**](https://github.com/uber-go/fx) | **MIT** | `fx.Module` + `fx.Lifecycle` (`OnStart` / reverse `OnStop`) for long-running modular services |
| **Go** | [**`samber/do`**](https://github.com/samber/do) | **MIT** | Go 1.18+ generics DI container with lazy loading, health checks, and graceful shutdown |
| **Rust** | [**`bevyengine/bevy`**](https://github.com/bevyengine/bevy) (`App` + `Plugin`) | **MIT / Apache-2.0** | Game engine whose `App` + `Plugin` + ECS core serves as a clean, composable microkernel pattern |
| **Java / JVM** | [**`Cordis4j`**](https://github.com/1na-ko/cordis4j) / **OSGi** / [**`pf4j/pf4j`**](https://github.com/pf4j/pf4j) | Apache-2.0, etc. | `Cordis4j` ports the Cordis spec to the JVM; **OSGi** (Equinox/Felix) is the classic dynamic hot-swap kernel; **PF4J** (Apache-2.0) is a lightweight plugin loader |
| **.NET / C#** | [**`autofac/Autofac`**](https://github.com/autofac/Autofac) + **MEF** | **MIT** | Autofac's nested `LifetimeScope` auto-disposes `IDisposable` resources; MEF provides `[Import]`/`[Export]` runtime plugin discovery |

---

## 8. Architectural Watershed: In-Process Microkernels vs. Sandboxed / Out-of-Process Plugins

The single most important decision in any plugin architecture is: **Do you fully trust the plugin code?**

Cordis, `Effect`, and `spiral/core` are **in-process microkernels**—plugins share the same heap and event loop with zero serialization overhead, but an infinite loop, memory leak, or hostile global mutation can bring down the entire host. When running **untrusted third-party or user-authored plugins**, switch to an isolated plugin boundary:

| Isolation Model | Notable Project | License | Isolation Boundary | Ideal Fit & Highlights |
| :--- | :--- | :--- | :--- | :--- |
| **WebAssembly Sandbox** | [**Extism**](https://github.com/extism/extism) | **BSD-3-Clause** | Linear memory + capability allowlist | Universal cross-language plugin engine (hosts in JS/Go/Rust/PHP/Python; plugins compiled to `.wasm`), fast startup and strict memory limits |
| **Subprocess RPC** | [**`hashicorp/go-plugin`**](https://github.com/hashicorp/go-plugin) | **MPL-2.0** | OS process boundary | Powers Terraform and Vault; plugins run as subprocesses over local sockets + gRPC/mTLS so plugin crashes never kill the host |
| **Extension Host Process** | **VS Code Extension Host** pattern | **MIT** | Separate Node/Worker process | Isolates all extensions from the main UI thread over async JSON-RPC so slow plugins cannot freeze the host |
| **V8 Isolate Sandbox** | [**`laverdet/isolated-vm`**](https://github.com/laverdet/isolated-vm) | **ISC** | Separate V8 heap & CPU timeout | Battle-tested Node.js sandbox for untrusted JS with per-isolate memory caps and execution timeouts |
| **WASM-Embedded JS Engine** | [**`justjake/quickjs-emscripten`**](https://github.com/justjake/quickjs-emscripten) | **MIT** | WASM + isolated QuickJS | Zero native C++ build dependencies; safely runs user JS scripts in Node.js, browsers, or edge runtimes |

---

## 9. When to Use (and When to Avoid) an In-Process Microkernel

### Ideal Use Cases

1. **AI Agent Runtimes & Harnesses**: Dynamically mounting/unmounting tools, MCP servers, memory providers, and model adapters with guaranteed cleanup of child processes, file handles, and listeners per session.
2. **Multi-Platform Chatbots & IM Gateways**: Managing multiple protocol adapters while toggling or hot-reloading plugins from an admin UI without restarting the process.
3. **Long-Running Web & Persistent-Connection Servers** (Node.js, RoadRunner PHP, Swoole, Go): Enforcing strict per-request or per-job scope boundaries to prevent cross-request state leaks.
4. **Modular Monoliths & Multi-Tenant SaaS**: Keeping the core stable while enabling per-tenant feature packs or third-party integrations without forking the codebase.
5. **Extensible IDEs, Editors & CLI Toolchains**: Maintaining a small, stable host kernel while letting an ecosystem contribute extensions.

### When NOT to Use One

1. **Standard CRUD or Small-to-Medium Apps with Stable Boundaries**: Hierarchical contexts, reactive services, and rollback lifecycles add unnecessary abstraction over conventional layered/MVC architectures.
2. **Short-Lived Processes (Serverless / CLI Scripts / Classic PHP-FPM)**: The OS reclaims all memory and handles in milliseconds when the process exits, making in-process revertible-effect tracking redundant.
3. **Untrusted Third-Party Code**: Use the **WASM sandbox (Extism)**, **subprocess RPC (`hashicorp/go-plugin`)**, or **V8 Isolate / QuickJS** approaches from Section 8 rather than loading untrusted plugins into a shared-memory microkernel.
