"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Check, Copy, Terminal, Code2, FileCode } from "lucide-react";

type Language = "curl" | "python" | "node";

interface CodeSnippetProps {
  curl: string;
  python: string;
  node: string;
  title?: string;
  className?: string;
}

const langMeta: Record<Language, { label: string; icon: typeof Terminal }> = {
  curl: { label: "cURL", icon: Terminal },
  python: { label: "Python", icon: Code2 },
  node: { label: "Node.js", icon: FileCode },
};

export function CodeSnippet({ curl, python, node, title, className }: CodeSnippetProps) {
  const [lang, setLang] = useState<Language>("curl");
  const [copied, setCopied] = useState(false);

  const snippets: Record<Language, string> = { curl, python, node };
  const code = snippets[lang];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("rounded-lg border border-border overflow-hidden", className)}>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-2">
        <div className="flex items-center gap-1">
          {title && (
            <span className="mr-3 text-xs font-medium text-foreground">{title}</span>
          )}
          {(Object.keys(langMeta) as Language[]).map((l) => {
            const meta = langMeta[l];
            return (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  lang === l
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <meta.icon className="h-3 w-3" />
                {meta.label}
              </button>
            );
          })}
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground hover:bg-accent"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-500" />
              <span className="text-emerald-500">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Copy
            </>
          )}
        </button>
      </div>

      {/* Code block */}
      <pre className="overflow-x-auto bg-muted/30 p-4 text-xs leading-relaxed">
        <code className="font-mono text-foreground/90">{code}</code>
      </pre>
    </div>
  );
}

// ── Snippet generators ──

export function chatSnippet(params: {
  model: string;
  messages: { role: string; content: string }[];
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
}) {
  const { model, messages, temperature = 1, max_tokens = 2048, stream = false } = params;
  const msgJson = JSON.stringify(messages, null, 2);

  const curl = `curl -X POST https://openrouter.ai/api/v1/chat/completions \\
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
  "model": "${model}",
  "messages": ${msgJson.replace(/\n/g, "\n  ")},
  "temperature": ${temperature},
  "max_tokens": ${max_tokens},
  "stream": ${stream}
}'`;

  const python = `from openai import OpenAI

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key="$OPENROUTER_API_KEY",
)

response = client.chat.completions.create(
    model="${model}",
    messages=${msgJson.replace(/\n/g, "\n    ")},
    temperature=${temperature},
    max_tokens=${max_tokens},${stream ? "\n    stream=True," : ""}
)

${stream ? 'for chunk in response:\n    if chunk.choices[0].delta.content:\n        print(chunk.choices[0].delta.content, end="")' : 'print(response.choices[0].message.content)'}`;

  const node = `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

const response = await client.chat.completions.create({
  model: "${model}",
  messages: ${msgJson.replace(/\n/g, "\n  ")},
  temperature: ${temperature},
  max_tokens: ${max_tokens},${stream ? "\n  stream: true," : ""}
});

${stream ? 'for await (const chunk of response) {\n  process.stdout.write(chunk.choices[0]?.delta?.content || "");\n}' : 'console.log(response.choices[0].message.content);'}`;

  return { curl, python, node };
}

export function embeddingSnippet(params: { model: string; input: string }) {
  const { model, input } = params;

  const curl = `curl -X POST https://openrouter.ai/api/v1/embeddings \\
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
  "model": "${model}",
  "input": ${JSON.stringify(input)}
}'`;

  const python = `from openai import OpenAI

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key="$OPENROUTER_API_KEY",
)

response = client.embeddings.create(
    model="${model}",
    input=${JSON.stringify(input)},
)

embedding = response.data[0].embedding
print(f"Dimensions: {len(embedding)}")
print(f"Vector: {embedding[:5]}...")`;

  const node = `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

const response = await client.embeddings.create({
  model: "${model}",
  input: ${JSON.stringify(input)},
});

const embedding = response.data[0].embedding;
console.log("Dimensions:", embedding.length);
console.log("Vector:", embedding.slice(0, 5));`;

  return { curl, python, node };
}

export function similaritySnippet(params: { model: string; textA: string; textB: string }) {
  const { model, textA, textB } = params;

  const curl = `# Step 1: Generate embeddings for both texts
curl -X POST https://openrouter.ai/api/v1/embeddings \\
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
  "model": "${model}",
  "input": [${JSON.stringify(textA)}, ${JSON.stringify(textB)}]
}'`;

  const python = `import numpy as np
from openai import OpenAI

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key="$OPENROUTER_API_KEY",
)

response = client.embeddings.create(
    model="${model}",
    input=[${JSON.stringify(textA)}, ${JSON.stringify(textB)}],
)

a = np.array(response.data[0].embedding)
b = np.array(response.data[1].embedding)
similarity = np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))
print(f"Cosine similarity: {similarity:.4f}")`;

  const node = `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

const response = await client.embeddings.create({
  model: "${model}",
  input: [${JSON.stringify(textA)}, ${JSON.stringify(textB)}],
});

const [a, b] = response.data.map(d => d.embedding);
const dot = a.reduce((s, v, i) => s + v * b[i], 0);
const magA = Math.sqrt(a.reduce((s, v) => s + v * v, 0));
const magB = Math.sqrt(b.reduce((s, v) => s + v * v, 0));
console.log("Cosine similarity:", (dot / (magA * magB)).toFixed(4));`;

  return { curl, python, node };
}

export function imageSnippet(params: { model: string; prompt: string; aspectRatio?: string }) {
  const { model, prompt, aspectRatio } = params;
  const imageConfig = aspectRatio ? `,\n  "image_config": { "aspect_ratio": "${aspectRatio}" }` : "";

  const curl = `curl -X POST https://openrouter.ai/api/v1/chat/completions \\
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
  "model": "${model}",
  "messages": [{"role": "user", "content": ${JSON.stringify(prompt)}}],
  "modalities": ["image", "text"]${imageConfig}
}'`;

  const python = `import requests
import base64

response = requests.post(
    "https://openrouter.ai/api/v1/chat/completions",
    headers={
        "Authorization": "Bearer $OPENROUTER_API_KEY",
        "Content-Type": "application/json",
    },
    json={
        "model": "${model}",
        "messages": [{"role": "user", "content": ${JSON.stringify(prompt)}}],
        "modalities": ["image", "text"],${aspectRatio ? `\n        "image_config": {"aspect_ratio": "${aspectRatio}"},` : ""}
    },
)

result = response.json()
images = result["choices"][0]["message"].get("images", [])
for i, img in enumerate(images):
    data_url = img["image_url"]["url"]
    img_bytes = base64.b64decode(data_url.split(",")[1])
    with open(f"image_{i}.png", "wb") as f:
        f.write(img_bytes)
    print(f"Saved image_{i}.png")`;

  const node = `const response = await fetch(
  "https://openrouter.ai/api/v1/chat/completions",
  {
    method: "POST",
    headers: {
      Authorization: \`Bearer \${process.env.OPENROUTER_API_KEY}\`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "${model}",
      messages: [{ role: "user", content: ${JSON.stringify(prompt)} }],
      modalities: ["image", "text"],${aspectRatio ? `\n      image_config: { aspect_ratio: "${aspectRatio}" },` : ""}
    }),
  }
);

const result = await response.json();
const images = result.choices[0].message.images || [];
console.log(\`Generated \${images.length} image(s)\`);`;

  return { curl, python, node };
}

export function compareSnippet(params: { models: string[]; prompt: string; temperature?: number }) {
  const { models, prompt, temperature = 1 } = params;

  const curl = `# Run for each model (example: first model)
curl -X POST https://openrouter.ai/api/v1/chat/completions \\
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
  "model": "${models[0] || "openai/gpt-4o-mini"}",
  "messages": [{"role": "user", "content": ${JSON.stringify(prompt)}}],
  "temperature": ${temperature}
}'`;

  const python = `import asyncio
from openai import AsyncOpenAI

client = AsyncOpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key="$OPENROUTER_API_KEY",
)

models = ${JSON.stringify(models)}

async def query(model):
    resp = await client.chat.completions.create(
        model=model,
        messages=[{"role": "user", "content": ${JSON.stringify(prompt)}}],
        temperature=${temperature},
    )
    return model, resp.choices[0].message.content

results = await asyncio.gather(*[query(m) for m in models])
for model, content in results:
    print(f"\\n--- {model} ---\\n{content}")`;

  const node = `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

const models = ${JSON.stringify(models)};

const results = await Promise.allSettled(
  models.map(async (model) => {
    const resp = await client.chat.completions.create({
      model,
      messages: [{ role: "user", content: ${JSON.stringify(prompt)} }],
      temperature: ${temperature},
    });
    return { model, content: resp.choices[0].message.content };
  })
);

results.forEach((r) => {
  if (r.status === "fulfilled") {
    console.log(\`\\n--- \${r.value.model} ---\\n\${r.value.content}\`);
  }
});`;

  return { curl, python, node };
}
