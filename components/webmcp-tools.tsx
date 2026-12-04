"use client"

import { useEffect } from "react"

/**
 * WebMCP (https://webmachinelearning.github.io/webmcp/): exposes the site's
 * read-only public API to in-browser agents. Every tool is a thin GET against
 * the same-origin /api/v1 endpoints, so nothing here can write or reach a
 * third party. Feature-detected; browsers without WebMCP skip it silently.
 */

type ToolResult = { content: { type: "text"; text: string }[] }

interface ModelContext {
  registerTool: (
    tool: {
      name: string
      description: string
      inputSchema: object
      annotations?: { readOnlyHint?: boolean }
      execute: (input: Record<string, unknown>) => Promise<ToolResult>
    },
    options?: { signal?: AbortSignal }
  ) => unknown
}

async function getJson(path: string): Promise<ToolResult> {
  const res = await fetch(path, { headers: { Accept: "application/json" } })
  const text = await res.text()
  if (!res.ok) throw new Error(`Request failed with status ${res.status}: ${text.slice(0, 500)}`)
  return { content: [{ type: "text", text }] }
}

export default function WebMcpTools() {
  useEffect(() => {
    const ctx: ModelContext | undefined =
      (document as unknown as { modelContext?: ModelContext }).modelContext ??
      (navigator as unknown as { modelContext?: ModelContext }).modelContext
    if (!ctx || typeof ctx.registerTool !== "function") return

    const controller = new AbortController()
    const options = { signal: controller.signal }
    const readOnly = { readOnlyHint: true }
    const empty = { type: "object", properties: {}, additionalProperties: false }

    const register = (tool: Parameters<ModelContext["registerTool"]>[0]) => {
      try {
        const result = ctx.registerTool(tool, options)
        if (result && typeof (result as Promise<unknown>).catch === "function") {
          ;(result as Promise<unknown>).catch(() => {})
        }
      } catch {
        // Duplicate or unsupported registration: ignore, the page works without it.
      }
    }

    register({
      name: "get_profile",
      description: "Get Tirup Mehta's public profile: who he is, what he works on, and where to find him.",
      inputSchema: empty,
      annotations: readOnly,
      execute: () => getJson("/api/v1/profile"),
    })
    register({
      name: "list_projects",
      description: "List every public project Tirup Mehta has built, with links.",
      inputSchema: empty,
      annotations: readOnly,
      execute: () => getJson("/api/v1/projects"),
    })
    register({
      name: "list_articles",
      description: "List Tirup Mehta's published articles, newest first, with title, summary and canonical URL.",
      inputSchema: {
        type: "object",
        properties: {
          limit: { type: "integer", minimum: 1, maximum: 50, description: "How many articles to return (default 10)." },
        },
        additionalProperties: false,
      },
      annotations: readOnly,
      execute: (input) => {
        const n = Number(input?.limit)
        const limit = Number.isInteger(n) && n >= 1 && n <= 50 ? n : 10
        return getJson(`/api/v1/writing?limit=${limit}`)
      },
    })

    return () => controller.abort()
  }, [])

  return null
}
