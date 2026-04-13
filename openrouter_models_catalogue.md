# Catalogue Complet des Modèles OpenRouter

> Document généré le **13 April 2026** à partir de l'API officielle OpenRouter. Il recense **349 modèles** répartis sur **55 fournisseurs**.

---

## Table des matières

1. [Vue d'ensemble et statistiques](#1-vue-densemble-et-statistiques)
2. [Légende et explication des colonnes](#2-légende-et-explication-des-colonnes)
3. [Modèles par fournisseur](#3-modèles-par-fournisseur)

   - [Openai (62 modèles)](#-openai)
   - [Qwen (49 modèles)](#-qwen)
   - [Google (32 modèles)](#-google)
   - [Mistralai (25 modèles)](#-mistralai)
   - [Meta-Llama (14 modèles)](#-metallama)
   - [Anthropic (13 modèles)](#-anthropic)
   - [Z-Ai (13 modèles)](#-zai)
   - [Nvidia (11 modèles)](#-nvidia)
   - [Deepseek (11 modèles)](#-deepseek)
   - [X-Ai (10 modèles)](#-xai)
   - [Minimax (8 modèles)](#-minimax)
   - [Arcee-Ai (7 modèles)](#-arceeai)
   - [Nousresearch (6 modèles)](#-nousresearch)
   - [Amazon (5 modèles)](#-amazon)
   - [Perplexity (5 modèles)](#-perplexity)
   - [Baidu (5 modèles)](#-baidu)
   - [Sao10K (5 modèles)](#-sao10k)
   - [Bytedance-Seed (4 modèles)](#-bytedanceseed)
   - [Aion-Labs (4 modèles)](#-aionlabs)
   - [Moonshotai (4 modèles)](#-moonshotai)
   - [Thedrummer (4 modèles)](#-thedrummer)
   - [Cohere (4 modèles)](#-cohere)
   - [Xiaomi (3 modèles)](#-xiaomi)
   - [Inception (3 modèles)](#-inception)
   - [Liquid (3 modèles)](#-liquid)
   - [Openrouter (3 modèles)](#-openrouter)
   - [Allenai (3 modèles)](#-allenai)
   - [Rekaai (2 modèles)](#-rekaai)
   - [Relace (2 modèles)](#-relace)
   - [Morph (2 modèles)](#-morph)
   - [Microsoft (2 modèles)](#-microsoft)
   - [Inflection (2 modèles)](#-inflection)
   - [Kwaipilot (1 modèles)](#-kwaipilot)
   - [Stepfun (1 modèles)](#-stepfun)
   - [Upstage (1 modèles)](#-upstage)
   - [Writer (1 modèles)](#-writer)
   - [Nex-Agi (1 modèles)](#-nexagi)
   - [Essentialai (1 modèles)](#-essentialai)
   - [Prime-Intellect (1 modèles)](#-primeintellect)
   - [Deepcogito (1 modèles)](#-deepcogito)
   - [Ibm-Granite (1 modèles)](#-ibmgranite)
   - [Alibaba (1 modèles)](#-alibaba)
   - [Meituan (1 modèles)](#-meituan)
   - [Ai21 (1 modèles)](#-ai21)
   - [Bytedance (1 modèles)](#-bytedance)
   - [Switchpoint (1 modèles)](#-switchpoint)
   - [Cognitivecomputations (1 modèles)](#-cognitivecomputations)
   - [Tencent (1 modèles)](#-tencent)
   - [Tngtech (1 modèles)](#-tngtech)
   - [Alfredpros (1 modèles)](#-alfredpros)
   - [Anthracite-Org (1 modèles)](#-anthraciteorg)
   - [Alpindale (1 modèles)](#-alpindale)
   - [Mancer (1 modèles)](#-mancer)
   - [Undi95 (1 modèles)](#-undi95)
   - [Gryphe (1 modèles)](#-gryphe)

---

## 1. Vue d'ensemble et statistiques

OpenRouter agrège **349 modèles** provenant de **55 fournisseurs** distincts. Parmi eux, **27 modèles** sont accessibles gratuitement (sous réserve de limites de débit).

### Répartition par type de modalité

| Catégorie | Nombre de modèles |
|---|---|
| Texte uniquement | 198 |
| Multimodal (vision/audio/vidéo) | 140 |
| Génération d'images | 6 |
| Audio output | 5 |

### Top 15 des fournisseurs par nombre de modèles

| Fournisseur | Modèles disponibles |
|---|---|
| `openai` | 62 |
| `qwen` | 49 |
| `google` | 32 |
| `mistralai` | 25 |
| `meta-llama` | 14 |
| `anthropic` | 13 |
| `z-ai` | 13 |
| `nvidia` | 11 |
| `deepseek` | 11 |
| `x-ai` | 10 |
| `minimax` | 8 |
| `arcee-ai` | 7 |
| `nousresearch` | 6 |
| `amazon` | 5 |
| `perplexity` | 5 |

---

## 2. Légende et explication des colonnes

Chaque tableau de modèles contient les colonnes suivantes :

| Colonne | Description |
|---|---|
| **Modèle** | Identifiant complet du modèle sur OpenRouter (`fournisseur/nom-modele`) |
| **Contexte** | Taille maximale de la fenêtre de contexte en tokens (K = milliers, M = millions) |
| **Max Output** | Nombre maximum de tokens pouvant être générés en réponse |
| **Modalités** | Format `entrée→sortie` des modalités supportées (text, image, audio, video, file) |
| **Prix Prompt** | Coût par million de tokens en entrée (USD) |
| **Prix Complétion** | Coût par million de tokens en sortie (USD) |
| **Tokenizer** | Famille de tokenizer utilisée par le modèle |
| **Modéré** | Indique si le fournisseur applique une modération de contenu |
| **Paramètres** | Liste des paramètres de sampling supportés |
| **Cutoff** | Date de coupure des données d'entraînement |

> **Note sur les prix :** Les prix sont exprimés en **USD par million de tokens**. La valeur `Gratuit` indique un modèle sans coût de tokens (des limites de débit peuvent s'appliquer).

---

## 3. Modèles par fournisseur

### Openai (62 modèles) {#openai}

#### `openai/gpt-audio`

**OpenAI: GPT Audio**

> The gpt-audio model is OpenAI's first generally available audio model. The new snapshot features an upgraded decoder for more natural sounding voices and maintains better voice consistency. Audio is priced...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-audio` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `audio` |
| **Modalités sortie** | `text`, `audio` |
| **Tokenizer** | GPT |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Modération** | Oui |
| **Date d'ajout** | 2026-01-19 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-audio-mini`

**OpenAI: GPT Audio Mini**

> A cost-efficient version of GPT Audio. The new snapshot features an upgraded decoder for more natural sounding voices and maintains better voice consistency. Input is priced at $0.60 per million...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-audio-mini` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `audio` |
| **Modalités sortie** | `text`, `audio` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.600 / 1M tokens |
| **Prix complétion** | $2.40 / 1M tokens |
| **Modération** | Oui |
| **Date d'ajout** | 2026-01-19 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-3.5-turbo`

**OpenAI: GPT-3.5 Turbo**

> GPT-3.5 Turbo is OpenAI's fastest model. It can understand and generate natural language or code, and is optimized for chat and traditional completion tasks.  Training data up to Sep 2021.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-3.5-turbo` |
| **Fenêtre de contexte** | 16K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.500 / 1M tokens |
| **Prix complétion** | $1.50 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2021-09-30 |
| **Date d'ajout** | 2023-05-28 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-3.5-turbo-0613`

**OpenAI: GPT-3.5 Turbo (older v0613)**

> GPT-3.5 Turbo is OpenAI's fastest model. It can understand and generate natural language or code, and is optimized for chat and traditional completion tasks.  Training data up to Sep 2021.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-3.5-turbo-0613` |
| **Fenêtre de contexte** | 4K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.00 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2021-09-30 |
| **Date d'ajout** | 2024-01-25 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_completion_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-3.5-turbo-16k`

**OpenAI: GPT-3.5 Turbo 16k**

> This model offers four times the context length of gpt-3.5-turbo, allowing it to support approximately 20 pages of text in a single request at a higher cost. Training data: up...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-3.5-turbo-16k` |
| **Fenêtre de contexte** | 16K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $4.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2021-09-30 |
| **Date d'ajout** | 2023-08-28 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_completion_tokens`, `max_tokens`, `presence_penalty`, `response_format`, `seed`...

---

#### `openai/gpt-3.5-turbo-instruct`

**OpenAI: GPT-3.5 Turbo Instruct**

> This model is a variant of GPT-3.5 Turbo tuned for instructional prompts and omitting chat-related optimizations. Training data: up to Sep 2021.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-3.5-turbo-instruct` |
| **Fenêtre de contexte** | 4K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.50 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2021-09-30 |
| **Date d'ajout** | 2023-09-28 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-4`

**OpenAI: GPT-4**

> OpenAI's flagship model, GPT-4 is a large-scale multimodal language model capable of solving difficult problems with greater accuracy than previous models due to its broader general knowledge and advanced reasoning...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $30.00 / 1M tokens |
| **Prix complétion** | $60.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2021-09-30 |
| **Date d'ajout** | 2023-05-28 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_completion_tokens`, `max_tokens`, `presence_penalty`, `response_format`, `seed`...

---

#### `openai/gpt-4-0314`

**OpenAI: GPT-4 (older v0314)**

> GPT-4-0314 is the first version of GPT-4 released, with a context length of 8,192 tokens, and was supported until June 14. Training data: up to Sep 2021.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4-0314` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $30.00 / 1M tokens |
| **Prix complétion** | $60.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2021-09-30 |
| **Date d'ajout** | 2023-05-28 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-4-turbo`

**OpenAI: GPT-4 Turbo**

> The latest GPT-4 Turbo model with vision capabilities. Vision requests can now use JSON mode and function calling.  Training data: up to December 2023.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4-turbo` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $10.00 / 1M tokens |
| **Prix complétion** | $30.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-04-09 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-4-1106-preview`

**OpenAI: GPT-4 Turbo (older v1106)**

> The latest GPT-4 Turbo model with vision capabilities. Vision requests can now use JSON mode and function calling.  Training data: up to April 2023.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4-1106-preview` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $10.00 / 1M tokens |
| **Prix complétion** | $30.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-04-30 |
| **Date d'ajout** | 2023-11-06 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-4-turbo-preview`

**OpenAI: GPT-4 Turbo Preview**

> The preview GPT-4 model with improved instruction following, JSON mode, reproducible outputs, parallel function calling, and more. Training data: up to Dec 2023. **Note:** heavily rate limited by OpenAI while...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4-turbo-preview` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $10.00 / 1M tokens |
| **Prix complétion** | $30.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-01-25 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-4.1`

**OpenAI: GPT-4.1**

> GPT-4.1 is a flagship large language model optimized for advanced instruction following, real-world software engineering, and long-context reasoning. It supports a 1 million token context window and outperforms GPT-4o and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4.1` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $8.00 / 1M tokens |
| **Cache read** | $0.500 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-04-14 |

**Paramètres supportés :** `max_completion_tokens`, `max_tokens`, `response_format`, `seed`, `structured_outputs`, `temperature`, `tool_choice`, `tools`...

---

#### `openai/gpt-4.1-mini`

**OpenAI: GPT-4.1 Mini**

> GPT-4.1 Mini is a mid-sized model delivering performance competitive with GPT-4o at substantially lower latency and cost. It retains a 1 million token context window and scores 45.1% on hard...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4.1-mini` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.400 / 1M tokens |
| **Prix complétion** | $1.60 / 1M tokens |
| **Cache read** | $0.100 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-04-14 |

**Paramètres supportés :** `max_completion_tokens`, `max_tokens`, `response_format`, `seed`, `structured_outputs`, `temperature`, `tool_choice`, `tools`...

---

#### `openai/gpt-4.1-nano`

**OpenAI: GPT-4.1 Nano**

> For tasks that demand low latency, GPT‑4.1 nano is the fastest and cheapest model in the GPT-4.1 series. It delivers exceptional performance at a small size with its 1 million...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4.1-nano` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Cache read** | $0.025 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-04-14 |

**Paramètres supportés :** `max_completion_tokens`, `max_tokens`, `response_format`, `seed`, `structured_outputs`, `temperature`, `tool_choice`, `tools`...

---

#### `openai/gpt-4o`

**OpenAI: GPT-4o**

> GPT-4o ("o" for "omni") is OpenAI's latest AI model, supporting both text and image inputs with text outputs. It maintains the intelligence level of [GPT-4 Turbo](/models/openai/gpt-4-turbo) while being twice as...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4o` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2024-05-13 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_completion_tokens`, `max_tokens`, `presence_penalty`, `response_format`, `seed`...

---

#### `openai/gpt-4o-2024-05-13`

**OpenAI: GPT-4o (2024-05-13)**

> GPT-4o ("o" for "omni") is OpenAI's latest AI model, supporting both text and image inputs with text outputs. It maintains the intelligence level of [GPT-4 Turbo](/models/openai/gpt-4-turbo) while being twice as...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4o-2024-05-13` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $5.00 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2024-05-13 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_completion_tokens`, `max_tokens`, `presence_penalty`, `response_format`, `seed`...

---

#### `openai/gpt-4o-2024-08-06`

**OpenAI: GPT-4o (2024-08-06)**

> The 2024-08-06 version of GPT-4o offers improved performance in structured outputs, with the ability to supply a JSON schema in the respone_format. Read more [here](https://openai.com/index/introducing-structured-outputs-in-the-api/). GPT-4o ("o" for "omni") is...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4o-2024-08-06` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $1.25 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2024-08-06 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_completion_tokens`, `max_tokens`, `presence_penalty`, `response_format`, `seed`...

---

#### `openai/gpt-4o-2024-11-20`

**OpenAI: GPT-4o (2024-11-20)**

> The 2024-11-20 version of GPT-4o offers a leveled-up creative writing ability with more natural, engaging, and tailored writing to improve relevance & readability. It’s also better at working with uploaded...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4o-2024-11-20` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $1.25 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2024-11-20 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-4o:extended`

**OpenAI: GPT-4o (extended)**

> GPT-4o ("o" for "omni") is OpenAI's latest AI model, supporting both text and image inputs with text outputs. It maintains the intelligence level of [GPT-4 Turbo](/models/openai/gpt-4-turbo) while being twice as...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4o:extended` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 64K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $6.00 / 1M tokens |
| **Prix complétion** | $18.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2024-05-13 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-4o-audio-preview`

**OpenAI: GPT-4o Audio**

> The gpt-4o-audio-preview model adds support for audio inputs as prompts. This enhancement allows the model to detect nuances within audio recordings and add depth to generated user experiences. Audio outputs...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4o-audio-preview` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `audio`, `text` |
| **Modalités sortie** | `text`, `audio` |
| **Tokenizer** | GPT |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2025-08-15 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-4o-search-preview`

**OpenAI: GPT-4o Search Preview**

> GPT-4o Search Previewis a specialized model for web search in Chat Completions. It is trained to understand and execute web search queries.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4o-search-preview` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Web search** | $0.0350 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2025-03-12 |

**Paramètres supportés :** `max_tokens`, `response_format`, `structured_outputs`, `web_search_options`

---

#### `openai/gpt-4o-mini`

**OpenAI: GPT-4o-mini**

> GPT-4o mini is OpenAI's newest model after [GPT-4 Omni](/models/openai/gpt-4o), supporting both text and image inputs with text outputs. As their most advanced small model, it is many multiples more affordable...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4o-mini` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.600 / 1M tokens |
| **Cache read** | $0.075 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2024-07-18 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_completion_tokens`, `max_tokens`, `presence_penalty`, `response_format`, `seed`...

---

#### `openai/gpt-4o-mini-2024-07-18`

**OpenAI: GPT-4o-mini (2024-07-18)**

> GPT-4o mini is OpenAI's newest model after [GPT-4 Omni](/models/openai/gpt-4o), supporting both text and image inputs with text outputs. As their most advanced small model, it is many multiples more affordable...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4o-mini-2024-07-18` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.600 / 1M tokens |
| **Cache read** | $0.075 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2024-07-18 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`...

---

#### `openai/gpt-4o-mini-search-preview`

**OpenAI: GPT-4o-mini Search Preview**

> GPT-4o mini Search Preview is a specialized model for web search in Chat Completions. It is trained to understand and execute web search queries.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-4o-mini-search-preview` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.600 / 1M tokens |
| **Web search** | $0.0275 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2025-03-12 |

**Paramètres supportés :** `max_tokens`, `response_format`, `structured_outputs`, `web_search_options`

---

#### `openai/gpt-5`

**OpenAI: GPT-5**

> GPT-5 is OpenAI’s most advanced model, offering major improvements in reasoning, code quality, and user experience. It is optimized for complex tasks that require step-by-step reasoning, instruction following, and accuracy...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.25 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $0.125 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-09-30 |
| **Date d'ajout** | 2025-08-07 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5-chat`

**OpenAI: GPT-5 Chat**

> GPT-5 Chat is designed for advanced, natural, multimodal, and context-aware conversations for enterprise applications.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5-chat` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `file`, `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.25 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $0.125 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-09-30 |
| **Date d'ajout** | 2025-08-07 |

**Paramètres supportés :** `max_tokens`, `response_format`, `seed`, `structured_outputs`

---

#### `openai/gpt-5-codex`

**OpenAI: GPT-5 Codex**

> GPT-5-Codex is a specialized version of GPT-5 optimized for software engineering and coding workflows. It is designed for both interactive development sessions and long, independent execution of complex engineering tasks....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5-codex` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.25 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $0.125 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-09-30 |
| **Date d'ajout** | 2025-09-23 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/gpt-5-image`

**OpenAI: GPT-5 Image**

> [GPT-5](https://openrouter.ai/openai/gpt-5) Image combines OpenAI's GPT-5 model with state-of-the-art image generation capabilities. It offers major improvements in reasoning, code quality, and user experience while incorporating GPT Image 1's superior instruction following,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5-image` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `image`, `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $10.00 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $1.25 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2025-10-14 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`...

---

#### `openai/gpt-5-image-mini`

**OpenAI: GPT-5 Image Mini**

> GPT-5 Image Mini combines OpenAI's advanced language capabilities, powered by [GPT-5 Mini](https://openrouter.ai/openai/gpt-5-mini), with GPT Image 1 Mini for efficient image generation. This natively multimodal model features superior instruction following, text...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5-image-mini` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `file`, `image`, `text` |
| **Modalités sortie** | `image`, `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Cache read** | $0.250 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2025-10-16 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`...

---

#### `openai/gpt-5-mini`

**OpenAI: GPT-5 Mini**

> GPT-5 Mini is a compact version of GPT-5, designed to handle lighter-weight reasoning tasks. It provides the same instruction-following and safety-tuning benefits as GPT-5, but with reduced latency and cost....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5-mini` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.250 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Cache read** | $0.025 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-05-31 |
| **Date d'ajout** | 2025-08-07 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5-nano`

**OpenAI: GPT-5 Nano**

> GPT-5-Nano is the smallest and fastest variant in the GPT-5 system, optimized for developer tools, rapid interactions, and ultra-low latency environments. While limited in reasoning depth compared to its larger...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5-nano` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.050 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Cache read** | $0.010 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-05-31 |
| **Date d'ajout** | 2025-08-07 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5-pro`

**OpenAI: GPT-5 Pro**

> GPT-5 Pro is OpenAI’s most advanced model, offering major improvements in reasoning, code quality, and user experience. It is optimized for complex tasks that require step-by-step reasoning, instruction following, and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5-pro` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $15.00 / 1M tokens |
| **Prix complétion** | $120.00 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-09-30 |
| **Date d'ajout** | 2025-10-06 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/gpt-5.1`

**OpenAI: GPT-5.1**

> GPT-5.1 is the latest frontier-grade model in the GPT-5 series, offering stronger general-purpose reasoning, improved instruction adherence, and a more natural conversational style compared to GPT-5. It uses adaptive reasoning...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.1` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.25 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $0.130 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-11-13 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5.1-chat`

**OpenAI: GPT-5.1 Chat**

> GPT-5.1 Chat (AKA Instant is the fast, lightweight member of the 5.1 family, optimized for low-latency chat while retaining strong general intelligence. It uses adaptive reasoning to selectively “think” on...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.1-chat` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `file`, `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.25 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $0.125 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2025-11-13 |

**Paramètres supportés :** `max_completion_tokens`, `max_tokens`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/gpt-5.1-codex`

**OpenAI: GPT-5.1-Codex**

> GPT-5.1-Codex is a specialized version of GPT-5.1 optimized for software engineering and coding workflows. It is designed for both interactive development sessions and long, independent execution of complex engineering tasks....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.1-codex` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.25 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $0.125 / 1M tokens |
| **Modération** | Oui |
| **Date d'ajout** | 2025-11-13 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5.1-codex-max`

**OpenAI: GPT-5.1-Codex-Max**

> GPT-5.1-Codex-Max is OpenAI’s latest agentic coding model, designed for long-running, high-context software development tasks. It is based on an updated version of the 5.1 reasoning stack and trained on agentic...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.1-codex-max` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.25 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $0.125 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2025-12-04 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5.1-codex-mini`

**OpenAI: GPT-5.1-Codex-Mini**

> GPT-5.1-Codex-Mini is a smaller and faster version of GPT-5.1-Codex

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.1-codex-mini` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.250 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Cache read** | $0.030 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-11-13 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5.2`

**OpenAI: GPT-5.2**

> GPT-5.2 is the latest frontier-grade model in the GPT-5 series, offering stronger agentic and long context perfomance compared to GPT-5.1. It uses adaptive reasoning to allocate computation dynamically, responding quickly...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.2` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `file`, `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.75 / 1M tokens |
| **Prix complétion** | $14.00 / 1M tokens |
| **Cache read** | $0.175 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-10 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5.2-chat`

**OpenAI: GPT-5.2 Chat**

> GPT-5.2 Chat (AKA Instant) is the fast, lightweight member of the 5.2 family, optimized for low-latency chat while retaining strong general intelligence. It uses adaptive reasoning to selectively “think” on...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.2-chat` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `file`, `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.75 / 1M tokens |
| **Prix complétion** | $14.00 / 1M tokens |
| **Cache read** | $0.175 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-10 |

**Paramètres supportés :** `max_completion_tokens`, `max_tokens`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/gpt-5.2-pro`

**OpenAI: GPT-5.2 Pro**

> GPT-5.2 Pro is OpenAI’s most advanced model, offering major improvements in agentic coding and long context performance over GPT-5 Pro. It is optimized for complex tasks that require step-by-step reasoning,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.2-pro` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $21.00 / 1M tokens |
| **Prix complétion** | $168.00 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2025-12-10 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/gpt-5.2-codex`

**OpenAI: GPT-5.2-Codex**

> GPT-5.2-Codex is an upgraded version of GPT-5.1-Codex optimized for software engineering and coding workflows. It is designed for both interactive development sessions and long, independent execution of complex engineering tasks....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.2-codex` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.75 / 1M tokens |
| **Prix complétion** | $14.00 / 1M tokens |
| **Cache read** | $0.175 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-01-14 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5.3-chat`

**OpenAI: GPT-5.3 Chat**

> GPT-5.3 Chat is an update to ChatGPT's most-used model that makes everyday conversations smoother, more useful, and more directly helpful. It delivers more accurate answers with better contextualization and significantly...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.3-chat` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.75 / 1M tokens |
| **Prix complétion** | $14.00 / 1M tokens |
| **Cache read** | $0.175 / 1M tokens |
| **Web search** | $0.1000 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2026-03-03 |

**Paramètres supportés :** `max_completion_tokens`, `max_tokens`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/gpt-5.3-codex`

**OpenAI: GPT-5.3-Codex**

> GPT-5.3-Codex is OpenAI’s most advanced agentic coding model, combining the frontier software engineering performance of GPT-5.2-Codex with the broader reasoning and professional knowledge capabilities of GPT-5.2. It achieves state-of-the-art results...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.3-codex` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.75 / 1M tokens |
| **Prix complétion** | $14.00 / 1M tokens |
| **Cache read** | $0.175 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2026-02-24 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5.4`

**OpenAI: GPT-5.4**

> GPT-5.4 is OpenAI’s latest frontier model, unifying the Codex and GPT lines into a single system. It features a 1M+ token context window (922K input, 128K output) with support for...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.4` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Cache read** | $0.250 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-05 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5.4-mini`

**OpenAI: GPT-5.4 Mini**

> GPT-5.4 mini brings the core capabilities of GPT-5.4 to a faster, more efficient model optimized for high-throughput workloads. It supports text and image inputs with strong performance across reasoning, coding,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.4-mini` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `file`, `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.750 / 1M tokens |
| **Prix complétion** | $4.50 / 1M tokens |
| **Cache read** | $0.075 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-08-31 |
| **Date d'ajout** | 2026-03-17 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5.4-nano`

**OpenAI: GPT-5.4 Nano**

> GPT-5.4 nano is the most lightweight and cost-efficient variant of the GPT-5.4 family, optimized for speed-critical and high-volume tasks. It supports text and image inputs and is designed for low-latency...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.4-nano` |
| **Fenêtre de contexte** | 400K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `file`, `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $1.25 / 1M tokens |
| **Cache read** | $0.020 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-08-31 |
| **Date d'ajout** | 2026-03-17 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-5.4-pro`

**OpenAI: GPT-5.4 Pro**

> GPT-5.4 Pro is OpenAI's most advanced model, building on GPT-5.4's unified architecture with enhanced reasoning capabilities for complex, high-stakes tasks. It features a 1M+ token context window (922K input, 128K...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-5.4-pro` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $30.00 / 1M tokens |
| **Prix complétion** | $180.00 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-05 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`...

---

#### `openai/gpt-oss-120b`

**OpenAI: gpt-oss-120b**

> gpt-oss-120b is an open-weight, 117B-parameter Mixture-of-Experts (MoE) language model from OpenAI designed for high-reasoning, agentic, and general-purpose production use cases. It activates 5.1B parameters per forward pass and is optimized...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-oss-120b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.039 / 1M tokens |
| **Prix complétion** | $0.190 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-08-05 |
| **HuggingFace ID** | [`openai/gpt-oss-120b`](https://huggingface.co/openai/gpt-oss-120b) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `openai/gpt-oss-120b:free`

**OpenAI: gpt-oss-120b (free)**

> gpt-oss-120b is an open-weight, 117B-parameter Mixture-of-Experts (MoE) language model from OpenAI designed for high-reasoning, agentic, and general-purpose production use cases. It activates 5.1B parameters per forward pass and is optimized...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-oss-120b:free` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-08-05 |
| **HuggingFace ID** | [`openai/gpt-oss-120b`](https://huggingface.co/openai/gpt-oss-120b) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `seed`, `stop`, `temperature`, `tool_choice`, `tools`

---

#### `openai/gpt-oss-20b`

**OpenAI: gpt-oss-20b**

> gpt-oss-20b is an open-weight 21B parameter model released by OpenAI under the Apache 2.0 license. It uses a Mixture-of-Experts (MoE) architecture with 3.6B active parameters per forward pass, optimized for...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-oss-20b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.030 / 1M tokens |
| **Prix complétion** | $0.140 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-08-05 |
| **HuggingFace ID** | [`openai/gpt-oss-20b`](https://huggingface.co/openai/gpt-oss-20b) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `openai/gpt-oss-20b:free`

**OpenAI: gpt-oss-20b (free)**

> gpt-oss-20b is an open-weight 21B parameter model released by OpenAI under the Apache 2.0 license. It uses a Mixture-of-Experts (MoE) architecture with 3.6B active parameters per forward pass, optimized for...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-oss-20b:free` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-08-05 |
| **HuggingFace ID** | [`openai/gpt-oss-20b`](https://huggingface.co/openai/gpt-oss-20b) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `seed`, `stop`, `temperature`, `tool_choice`, `tools`

---

#### `openai/gpt-oss-safeguard-20b`

**OpenAI: gpt-oss-safeguard-20b**

> gpt-oss-safeguard-20b is a safety reasoning model from OpenAI built upon gpt-oss-20b. This open-weight, 21B-parameter Mixture-of-Experts (MoE) model offers lower latency for safety tasks like content classification, LLM filtering, and trust...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/gpt-oss-safeguard-20b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $0.075 / 1M tokens |
| **Prix complétion** | $0.300 / 1M tokens |
| **Cache read** | $0.037 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-10-29 |
| **HuggingFace ID** | [`openai/gpt-oss-safeguard-20b`](https://huggingface.co/openai/gpt-oss-safeguard-20b) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `temperature`, `tool_choice`...

---

#### `openai/o1`

**OpenAI: o1**

> The latest and strongest model family from OpenAI, o1 is designed to spend more time thinking before responding. The o1 model series is trained with large-scale reinforcement learning to reason...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/o1` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 100K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $15.00 / 1M tokens |
| **Prix complétion** | $60.00 / 1M tokens |
| **Cache read** | $7.50 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2024-12-17 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/o1-pro`

**OpenAI: o1-pro**

> The o1 series of models are trained with reinforcement learning to think before they answer and perform complex reasoning. The o1-pro model uses more compute to think harder and provide...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/o1-pro` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 100K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $150.00 / 1M tokens |
| **Prix complétion** | $600.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2025-03-19 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`

---

#### `openai/o3`

**OpenAI: o3**

> o3 is a well-rounded and powerful model across domains. It sets a new standard for math, science, coding, and visual reasoning tasks. It also excels at technical writing and instruction-following....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/o3` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 100K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $8.00 / 1M tokens |
| **Cache read** | $0.500 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-04-16 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/o3-deep-research`

**OpenAI: o3 Deep Research**

> o3-deep-research is OpenAI's advanced model for deep research, designed to tackle complex, multi-step research tasks.  Note: This model always uses the 'web_search' tool which adds additional cost.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/o3-deep-research` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 100K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $10.00 / 1M tokens |
| **Prix complétion** | $40.00 / 1M tokens |
| **Cache read** | $2.50 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2025-10-10 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`...

---

#### `openai/o3-mini`

**OpenAI: o3 Mini**

> OpenAI o3-mini is a cost-efficient language model optimized for STEM reasoning tasks, particularly excelling in science, mathematics, and coding. This model supports the `reasoning_effort` parameter, which can be set to...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/o3-mini` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 100K tokens |
| **Modalités entrée** | `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.10 / 1M tokens |
| **Prix complétion** | $4.40 / 1M tokens |
| **Cache read** | $0.550 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2025-01-31 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/o3-mini-high`

**OpenAI: o3 Mini High**

> OpenAI o3-mini-high is the same model as [o3-mini](/openai/o3-mini) with reasoning_effort set to high. o3-mini is a cost-efficient language model optimized for STEM reasoning tasks, particularly excelling in science, mathematics, and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/o3-mini-high` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 100K tokens |
| **Modalités entrée** | `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.10 / 1M tokens |
| **Prix complétion** | $4.40 / 1M tokens |
| **Cache read** | $0.550 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2025-02-12 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/o3-pro`

**OpenAI: o3 Pro**

> The o-series of models are trained with reinforcement learning to think before they answer and perform complex reasoning. The o3-pro model uses more compute to think harder and provide consistently...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/o3-pro` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 100K tokens |
| **Modalités entrée** | `text`, `file`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $20.00 / 1M tokens |
| **Prix complétion** | $80.00 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-06-10 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/o4-mini`

**OpenAI: o4 Mini**

> OpenAI o4-mini is a compact reasoning model in the o-series, optimized for fast, cost-efficient performance while retaining strong multimodal and agentic capabilities. It supports tool use and demonstrates competitive reasoning...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/o4-mini` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 100K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.10 / 1M tokens |
| **Prix complétion** | $4.40 / 1M tokens |
| **Cache read** | $0.275 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-04-16 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---

#### `openai/o4-mini-deep-research`

**OpenAI: o4 Mini Deep Research**

> o4-mini-deep-research is OpenAI's faster, more affordable deep research model—ideal for tackling complex, multi-step research tasks.  Note: This model always uses the 'web_search' tool which adds additional cost.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/o4-mini-deep-research` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 100K tokens |
| **Modalités entrée** | `file`, `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $8.00 / 1M tokens |
| **Cache read** | $0.500 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2025-10-10 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`...

---

#### `openai/o4-mini-high`

**OpenAI: o4 Mini High**

> OpenAI o4-mini-high is the same model as [o4-mini](/openai/o4-mini) with reasoning_effort set to high. OpenAI o4-mini is a compact reasoning model in the o-series, optimized for fast, cost-efficient performance while retaining...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openai/o4-mini-high` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 100K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | GPT |
| **Prix prompt** | $1.10 / 1M tokens |
| **Prix complétion** | $4.40 / 1M tokens |
| **Cache read** | $0.275 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-04-16 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `tool_choice`, `tools`

---


### Qwen (49 modèles) {#qwen}

#### `qwen/qwen-2.5-72b-instruct`

**Qwen2.5 72B Instruct**

> Qwen2.5 72B is the latest series of Qwen large language models. Qwen2.5 brings the following improvements upon Qwen2: - Significantly more knowledge and has greatly improved capabilities in coding and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen-2.5-72b-instruct` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.120 / 1M tokens |
| **Prix complétion** | $0.390 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2024-09-19 |
| **HuggingFace ID** | [`Qwen/Qwen2.5-72B-Instruct`](https://huggingface.co/Qwen/Qwen2.5-72B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `qwen/qwen-2.5-coder-32b-instruct`

**Qwen2.5 Coder 32B Instruct**

> Qwen2.5-Coder is the latest series of Code-Specific Qwen large language models (formerly known as CodeQwen). Qwen2.5-Coder brings the following improvements upon CodeQwen1.5: - Significantly improvements in **code generation**, **code reasoning**...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen-2.5-coder-32b-instruct` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.660 / 1M tokens |
| **Prix complétion** | $1.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2024-11-11 |
| **HuggingFace ID** | [`Qwen/Qwen2.5-Coder-32B-Instruct`](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `temperature`, `top_k`, `top_p`

---

#### `qwen/qwq-32b`

**Qwen: QwQ 32B**

> QwQ is the reasoning model of the Qwen series. Compared with conventional instruction-tuned models, QwQ, which is capable of thinking and reasoning, can achieve significantly enhanced performance in downstream tasks,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwq-32b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.580 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-03-05 |
| **HuggingFace ID** | [`Qwen/QwQ-32B`](https://huggingface.co/Qwen/QwQ-32B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `reasoning`, `temperature`, `tool_choice`, `tools`, `top_k`, `top_p`

---

#### `qwen/qwen-plus-2025-07-28`

**Qwen: Qwen Plus 0728**

> Qwen Plus 0728, based on the Qwen3 foundation model, is a 1 million context hybrid reasoning model with a balanced performance, speed, and cost combination.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen-plus-2025-07-28` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.260 / 1M tokens |
| **Prix complétion** | $0.780 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-09-08 |

**Paramètres supportés :** `max_tokens`, `presence_penalty`, `response_format`, `seed`, `structured_outputs`, `temperature`, `tool_choice`, `tools`...

---

#### `qwen/qwen-plus-2025-07-28:thinking`

**Qwen: Qwen Plus 0728 (thinking)**

> Qwen Plus 0728, based on the Qwen3 foundation model, is a 1 million context hybrid reasoning model with a balanced performance, speed, and cost combination.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen-plus-2025-07-28:thinking` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.260 / 1M tokens |
| **Prix complétion** | $0.780 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-09-08 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`...

---

#### `qwen/qwen-vl-max`

**Qwen: Qwen VL Max**

> Qwen VL Max is a visual understanding model with 7500 tokens context length. It excels in delivering optimal performance for a broader spectrum of complex tasks.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen-vl-max` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.520 / 1M tokens |
| **Prix complétion** | $2.08 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-02-01 |

**Paramètres supportés :** `max_tokens`, `presence_penalty`, `response_format`, `seed`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `qwen/qwen-vl-plus`

**Qwen: Qwen VL Plus**

> Qwen's Enhanced Large Visual Language Model. Significantly upgraded for detailed recognition capabilities and text recognition abilities, supporting ultra-high pixel resolutions up to millions of pixels and extreme aspect ratios for...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen-vl-plus` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.137 / 1M tokens |
| **Prix complétion** | $0.410 / 1M tokens |
| **Cache read** | $0.027 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-02-05 |

**Paramètres supportés :** `max_tokens`, `presence_penalty`, `response_format`, `seed`, `temperature`, `top_p`

---

#### `qwen/qwen-max`

**Qwen: Qwen-Max **

> Qwen-Max, based on Qwen2.5, provides the best inference performance among [Qwen models](/qwen), especially for complex multi-step tasks. It's a large-scale MoE model that has been pretrained on over 20 trillion...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen-max` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $1.04 / 1M tokens |
| **Prix complétion** | $4.16 / 1M tokens |
| **Cache read** | $0.208 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-02-01 |

**Paramètres supportés :** `max_tokens`, `presence_penalty`, `response_format`, `seed`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `qwen/qwen-plus`

**Qwen: Qwen-Plus**

> Qwen-Plus, based on the Qwen2.5 foundation model, is a 131K context model with a balanced performance, speed, and cost combination.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen-plus` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.260 / 1M tokens |
| **Prix complétion** | $0.780 / 1M tokens |
| **Cache read** | $0.052 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-02-01 |

**Paramètres supportés :** `max_tokens`, `presence_penalty`, `response_format`, `seed`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `qwen/qwen-turbo`

**Qwen: Qwen-Turbo**

> Qwen-Turbo, based on Qwen2.5, is a 1M context model that provides fast speed and low cost, suitable for simple tasks.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen-turbo` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.033 / 1M tokens |
| **Prix complétion** | $0.130 / 1M tokens |
| **Cache read** | $0.0065 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-02-01 |

**Paramètres supportés :** `max_tokens`, `presence_penalty`, `response_format`, `seed`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `qwen/qwen-2.5-7b-instruct`

**Qwen: Qwen2.5 7B Instruct**

> Qwen2.5 7B is the latest series of Qwen large language models. Qwen2.5 brings the following improvements upon Qwen2: - Significantly more knowledge and has greatly improved capabilities in coding and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen-2.5-7b-instruct` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.040 / 1M tokens |
| **Prix complétion** | $0.100 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2024-10-16 |
| **HuggingFace ID** | [`Qwen/Qwen2.5-7B-Instruct`](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `qwen/qwen2.5-coder-7b-instruct`

**Qwen: Qwen2.5 Coder 7B Instruct**

> Qwen2.5-Coder-7B-Instruct is a 7B parameter instruction-tuned language model optimized for code-related tasks such as code generation, reasoning, and bug fixing. Based on the Qwen2.5 architecture, it incorporates enhancements like RoPE,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen2.5-coder-7b-instruct` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.030 / 1M tokens |
| **Prix complétion** | $0.090 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-04-15 |
| **HuggingFace ID** | [`Qwen/Qwen2.5-Coder-7B-Instruct`](https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `response_format`, `structured_outputs`, `temperature`, `top_k`...

---

#### `qwen/qwen2.5-vl-32b-instruct`

**Qwen: Qwen2.5 VL 32B Instruct**

> Qwen2.5-VL-32B is a multimodal vision-language model fine-tuned through reinforcement learning for enhanced mathematical reasoning, structured outputs, and visual problem-solving capabilities. It excels at visual analysis tasks, including object recognition, textual...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen2.5-vl-32b-instruct` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $0.600 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-03-24 |
| **HuggingFace ID** | [`Qwen/Qwen2.5-VL-32B-Instruct`](https://huggingface.co/Qwen/Qwen2.5-VL-32B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `qwen/qwen2.5-vl-72b-instruct`

**Qwen: Qwen2.5 VL 72B Instruct**

> Qwen2.5-VL is proficient in recognizing common objects such as flowers, birds, fish, and insects. It is also highly capable of analyzing texts, charts, icons, graphics, and layouts within images.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen2.5-vl-72b-instruct` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.800 / 1M tokens |
| **Prix complétion** | $0.800 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-02-01 |
| **HuggingFace ID** | [`Qwen/Qwen2.5-VL-72B-Instruct`](https://huggingface.co/Qwen/Qwen2.5-VL-72B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `qwen/qwen3-14b`

**Qwen: Qwen3 14B**

> Qwen3-14B is a dense 14.8B parameter causal language model from the Qwen3 series, designed for both complex reasoning and efficient dialogue. It supports seamless switching between a "thinking" mode for...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-14b` |
| **Fenêtre de contexte** | 40K tokens |
| **Max tokens en sortie** | 40K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.060 / 1M tokens |
| **Prix complétion** | $0.240 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-04-28 |
| **HuggingFace ID** | [`Qwen/Qwen3-14B`](https://huggingface.co/Qwen/Qwen3-14B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `qwen/qwen3-235b-a22b`

**Qwen: Qwen3 235B A22B**

> Qwen3-235B-A22B is a 235B parameter mixture-of-experts (MoE) model developed by Qwen, activating 22B parameters per forward pass. It supports seamless switching between a "thinking" mode for complex reasoning, math, and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-235b-a22b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.455 / 1M tokens |
| **Prix complétion** | $1.82 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-04-28 |
| **HuggingFace ID** | [`Qwen/Qwen3-235B-A22B`](https://huggingface.co/Qwen/Qwen3-235B-A22B) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`, `seed`, `temperature`, `tool_choice`...

---

#### `qwen/qwen3-235b-a22b-2507`

**Qwen: Qwen3 235B A22B Instruct 2507**

> Qwen3-235B-A22B-Instruct-2507 is a multilingual, instruction-tuned mixture-of-experts language model based on the Qwen3-235B architecture, with 22B active parameters per forward pass. It is optimized for general-purpose text generation, including instruction following,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-235b-a22b-2507` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.071 / 1M tokens |
| **Prix complétion** | $0.100 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-07-21 |
| **HuggingFace ID** | [`Qwen/Qwen3-235B-A22B-Instruct-2507`](https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `qwen/qwen3-235b-a22b-thinking-2507`

**Qwen: Qwen3 235B A22B Thinking 2507**

> Qwen3-235B-A22B-Thinking-2507 is a high-performance, open-weight Mixture-of-Experts (MoE) language model optimized for complex reasoning tasks. It activates 22B of its 235B parameters per forward pass and natively supports up to 262,144...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-235b-a22b-thinking-2507` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $1.50 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-07-25 |
| **HuggingFace ID** | [`Qwen/Qwen3-235B-A22B-Thinking-2507`](https://huggingface.co/Qwen/Qwen3-235B-A22B-Thinking-2507) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `qwen/qwen3-30b-a3b`

**Qwen: Qwen3 30B A3B**

> Qwen3, the latest generation in the Qwen large language model series, features both dense and mixture-of-experts (MoE) architectures to excel in reasoning, multilingual support, and advanced agent tasks. Its unique...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-30b-a3b` |
| **Fenêtre de contexte** | 40K tokens |
| **Max tokens en sortie** | 40K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.080 / 1M tokens |
| **Prix complétion** | $0.280 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-04-28 |
| **HuggingFace ID** | [`Qwen/Qwen3-30B-A3B`](https://huggingface.co/Qwen/Qwen3-30B-A3B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `qwen/qwen3-30b-a3b-instruct-2507`

**Qwen: Qwen3 30B A3B Instruct 2507**

> Qwen3-30B-A3B-Instruct-2507 is a 30.5B-parameter mixture-of-experts language model from Qwen, with 3.3B active parameters per inference. It operates in non-thinking mode and is designed for high-quality instruction following, multilingual understanding, and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-30b-a3b-instruct-2507` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 262K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.090 / 1M tokens |
| **Prix complétion** | $0.300 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-07-29 |
| **HuggingFace ID** | [`Qwen/Qwen3-30B-A3B-Instruct-2507`](https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `qwen/qwen3-30b-a3b-thinking-2507`

**Qwen: Qwen3 30B A3B Thinking 2507**

> Qwen3-30B-A3B-Thinking-2507 is a 30B parameter Mixture-of-Experts reasoning model optimized for complex tasks requiring extended multi-step thinking. The model is designed specifically for “thinking mode,” where internal reasoning traces are separated...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-30b-a3b-thinking-2507` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.080 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Cache read** | $0.080 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-08-28 |
| **HuggingFace ID** | [`Qwen/Qwen3-30B-A3B-Thinking-2507`](https://huggingface.co/Qwen/Qwen3-30B-A3B-Thinking-2507) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `qwen/qwen3-32b`

**Qwen: Qwen3 32B**

> Qwen3-32B is a dense 32.8B parameter causal language model from the Qwen3 series, optimized for both complex reasoning and efficient dialogue. It supports seamless switching between a "thinking" mode for...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-32b` |
| **Fenêtre de contexte** | 40K tokens |
| **Max tokens en sortie** | 40K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.080 / 1M tokens |
| **Prix complétion** | $0.240 / 1M tokens |
| **Cache read** | $0.040 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-04-28 |
| **HuggingFace ID** | [`Qwen/Qwen3-32B`](https://huggingface.co/Qwen/Qwen3-32B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `qwen/qwen3-8b`

**Qwen: Qwen3 8B**

> Qwen3-8B is a dense 8.2B parameter causal language model from the Qwen3 series, designed for both reasoning-heavy tasks and efficient dialogue. It supports seamless switching between "thinking" mode for math,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-8b` |
| **Fenêtre de contexte** | 40K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.050 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Cache read** | $0.050 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-04-28 |
| **HuggingFace ID** | [`Qwen/Qwen3-8B`](https://huggingface.co/Qwen/Qwen3-8B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `qwen/qwen3-coder-30b-a3b-instruct`

**Qwen: Qwen3 Coder 30B A3B Instruct**

> Qwen3-Coder-30B-A3B-Instruct is a 30.5B parameter Mixture-of-Experts (MoE) model with 128 experts (8 active per forward pass), designed for advanced code generation, repository-scale understanding, and agentic tool use. Built on the...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-coder-30b-a3b-instruct` |
| **Fenêtre de contexte** | 160K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.070 / 1M tokens |
| **Prix complétion** | $0.270 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-07-31 |
| **HuggingFace ID** | [`Qwen/Qwen3-Coder-30B-A3B-Instruct`](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`...

---

#### `qwen/qwen3-coder`

**Qwen: Qwen3 Coder 480B A35B**

> Qwen3-Coder-480B-A35B-Instruct is a Mixture-of-Experts (MoE) code generation model developed by the Qwen team. It is optimized for agentic coding tasks such as function calling, tool use, and long-context reasoning over...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-coder` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.220 / 1M tokens |
| **Prix complétion** | $1.00 / 1M tokens |
| **Cache read** | $0.022 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-07-23 |
| **HuggingFace ID** | [`Qwen/Qwen3-Coder-480B-A35B-Instruct`](https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `qwen/qwen3-coder:free`

**Qwen: Qwen3 Coder 480B A35B (free)**

> Qwen3-Coder-480B-A35B-Instruct is a Mixture-of-Experts (MoE) code generation model developed by the Qwen team. It is optimized for agentic coding tasks such as function calling, tool use, and long-context reasoning over...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-coder:free` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 262K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-07-23 |
| **HuggingFace ID** | [`Qwen/Qwen3-Coder-480B-A35B-Instruct`](https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `stop`, `temperature`, `tool_choice`, `tools`, `top_k`...

---

#### `qwen/qwen3-coder-flash`

**Qwen: Qwen3 Coder Flash**

> Qwen3 Coder Flash is Alibaba's fast and cost efficient version of their proprietary Qwen3 Coder Plus. It is a powerful coding agent model specializing in autonomous programming via tool calling...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-coder-flash` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.195 / 1M tokens |
| **Prix complétion** | $0.975 / 1M tokens |
| **Cache read** | $0.039 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-09-17 |

**Paramètres supportés :** `max_tokens`, `presence_penalty`, `response_format`, `seed`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `qwen/qwen3-coder-next`

**Qwen: Qwen3 Coder Next**

> Qwen3-Coder-Next is an open-weight causal language model optimized for coding agents and local development workflows. It uses a sparse MoE design with 80B total parameters and only 3B activated per...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-coder-next` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 262K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.800 / 1M tokens |
| **Cache read** | $0.120 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-04 |
| **HuggingFace ID** | [`Qwen/Qwen3-Coder-Next`](https://huggingface.co/Qwen/Qwen3-Coder-Next) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `qwen/qwen3-coder-plus`

**Qwen: Qwen3 Coder Plus**

> Qwen3 Coder Plus is Alibaba's proprietary version of the Open Source Qwen3 Coder 480B A35B. It is a powerful coding agent model specializing in autonomous programming via tool calling and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-coder-plus` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.650 / 1M tokens |
| **Prix complétion** | $3.25 / 1M tokens |
| **Cache read** | $0.130 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-09-23 |

**Paramètres supportés :** `max_tokens`, `presence_penalty`, `response_format`, `seed`, `structured_outputs`, `temperature`, `tool_choice`, `tools`...

---

#### `qwen/qwen3-max`

**Qwen: Qwen3 Max**

> Qwen3-Max is an updated release built on the Qwen3 series, offering major improvements in reasoning, instruction following, multilingual support, and long-tail knowledge coverage compared to the January 2025 version. It...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-max` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.780 / 1M tokens |
| **Prix complétion** | $3.90 / 1M tokens |
| **Cache read** | $0.156 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-09-23 |

**Paramètres supportés :** `max_tokens`, `presence_penalty`, `response_format`, `seed`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `qwen/qwen3-max-thinking`

**Qwen: Qwen3 Max Thinking**

> Qwen3-Max-Thinking is the flagship reasoning model in the Qwen3 series, designed for high-stakes cognitive tasks that require deep, multi-step reasoning. By significantly scaling model capacity and reinforcement learning compute, it...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-max-thinking` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.780 / 1M tokens |
| **Prix complétion** | $3.90 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-09 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`...

---

#### `qwen/qwen3-next-80b-a3b-instruct`

**Qwen: Qwen3 Next 80B A3B Instruct**

> Qwen3-Next-80B-A3B-Instruct is an instruction-tuned chat model in the Qwen3-Next series optimized for fast, stable responses without “thinking” traces. It targets complex tasks across reasoning, code generation, knowledge QA, and multilingual...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-next-80b-a3b-instruct` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.090 / 1M tokens |
| **Prix complétion** | $1.10 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-09-30 |
| **Date d'ajout** | 2025-09-11 |
| **HuggingFace ID** | [`Qwen/Qwen3-Next-80B-A3B-Instruct`](https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `qwen/qwen3-next-80b-a3b-instruct:free`

**Qwen: Qwen3 Next 80B A3B Instruct (free)**

> Qwen3-Next-80B-A3B-Instruct is an instruction-tuned chat model in the Qwen3-Next series optimized for fast, stable responses without “thinking” traces. It targets complex tasks across reasoning, code generation, knowledge QA, and multilingual...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-next-80b-a3b-instruct:free` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-09-30 |
| **Date d'ajout** | 2025-09-11 |
| **HuggingFace ID** | [`Qwen/Qwen3-Next-80B-A3B-Instruct`](https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `stop`, `structured_outputs`, `temperature`, `tool_choice`...

---

#### `qwen/qwen3-next-80b-a3b-thinking`

**Qwen: Qwen3 Next 80B A3B Thinking**

> Qwen3-Next-80B-A3B-Thinking is a reasoning-first chat model in the Qwen3-Next line that outputs structured “thinking” traces by default. It’s designed for hard multi-step problems; math proofs, code synthesis/debugging, logic, and agentic...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-next-80b-a3b-thinking` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.098 / 1M tokens |
| **Prix complétion** | $0.780 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-09-30 |
| **Date d'ajout** | 2025-09-11 |
| **HuggingFace ID** | [`Qwen/Qwen3-Next-80B-A3B-Thinking`](https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Thinking) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `qwen/qwen3-vl-235b-a22b-instruct`

**Qwen: Qwen3 VL 235B A22B Instruct**

> Qwen3-VL-235B-A22B Instruct is an open-weight multimodal model that unifies strong text generation with visual understanding across images and video. The Instruct model targets general vision-language use (VQA, document parsing, chart/table...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-vl-235b-a22b-instruct` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $0.880 / 1M tokens |
| **Cache read** | $0.110 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-09-23 |
| **HuggingFace ID** | [`Qwen/Qwen3-VL-235B-A22B-Instruct`](https://huggingface.co/Qwen/Qwen3-VL-235B-A22B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `qwen/qwen3-vl-235b-a22b-thinking`

**Qwen: Qwen3 VL 235B A22B Thinking**

> Qwen3-VL-235B-A22B Thinking is a multimodal model that unifies strong text generation with visual understanding across images and video. The Thinking model is optimized for multimodal reasoning in STEM and math....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-vl-235b-a22b-thinking` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.260 / 1M tokens |
| **Prix complétion** | $2.60 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-09-23 |
| **HuggingFace ID** | [`Qwen/Qwen3-VL-235B-A22B-Thinking`](https://huggingface.co/Qwen/Qwen3-VL-235B-A22B-Thinking) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`, `seed`...

---

#### `qwen/qwen3-vl-30b-a3b-instruct`

**Qwen: Qwen3 VL 30B A3B Instruct**

> Qwen3-VL-30B-A3B-Instruct is a multimodal model that unifies strong text generation with visual understanding for images and videos. Its Instruct variant optimizes instruction-following for general multimodal tasks. It excels in perception...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-vl-30b-a3b-instruct` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.130 / 1M tokens |
| **Prix complétion** | $0.520 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-10-06 |
| **HuggingFace ID** | [`Qwen/Qwen3-VL-30B-A3B-Instruct`](https://huggingface.co/Qwen/Qwen3-VL-30B-A3B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `qwen/qwen3-vl-30b-a3b-thinking`

**Qwen: Qwen3 VL 30B A3B Thinking**

> Qwen3-VL-30B-A3B-Thinking is a multimodal model that unifies strong text generation with visual understanding for images and videos. Its Thinking variant enhances reasoning in STEM, math, and complex tasks. It excels...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-vl-30b-a3b-thinking` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.130 / 1M tokens |
| **Prix complétion** | $1.56 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-10-06 |
| **HuggingFace ID** | [`Qwen/Qwen3-VL-30B-A3B-Thinking`](https://huggingface.co/Qwen/Qwen3-VL-30B-A3B-Thinking) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`, `seed`...

---

#### `qwen/qwen3-vl-32b-instruct`

**Qwen: Qwen3 VL 32B Instruct**

> Qwen3-VL-32B-Instruct is a large-scale multimodal vision-language model designed for high-precision understanding and reasoning across text, images, and video. With 32 billion parameters, it combines deep visual perception with advanced text...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-vl-32b-instruct` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.104 / 1M tokens |
| **Prix complétion** | $0.416 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-10-23 |
| **HuggingFace ID** | [`Qwen/Qwen3-VL-32B-Instruct`](https://huggingface.co/Qwen/Qwen3-VL-32B-Instruct) |

**Paramètres supportés :** `max_tokens`, `presence_penalty`, `response_format`, `seed`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `qwen/qwen3-vl-8b-instruct`

**Qwen: Qwen3 VL 8B Instruct**

> Qwen3-VL-8B-Instruct is a multimodal vision-language model from the Qwen3-VL series, built for high-fidelity understanding and reasoning across text, images, and video. It features improved multimodal fusion with Interleaved-MRoPE for long-horizon...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-vl-8b-instruct` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.080 / 1M tokens |
| **Prix complétion** | $0.500 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-10-14 |
| **HuggingFace ID** | [`Qwen/Qwen3-VL-8B-Instruct`](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `qwen/qwen3-vl-8b-thinking`

**Qwen: Qwen3 VL 8B Thinking**

> Qwen3-VL-8B-Thinking is the reasoning-optimized variant of the Qwen3-VL-8B multimodal model, designed for advanced visual and textual reasoning across complex scenes, documents, and temporal sequences. It integrates enhanced multimodal alignment and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3-vl-8b-thinking` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.117 / 1M tokens |
| **Prix complétion** | $1.36 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-10-14 |
| **HuggingFace ID** | [`Qwen/Qwen3-VL-8B-Thinking`](https://huggingface.co/Qwen/Qwen3-VL-8B-Thinking) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`...

---

#### `qwen/qwen3.5-397b-a17b`

**Qwen: Qwen3.5 397B A17B**

> The Qwen3.5 series 397B-A17B native vision-language model is built on a hybrid architecture that integrates a linear attention mechanism with a sparse mixture-of-experts model, achieving higher inference efficiency. It delivers...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3.5-397b-a17b` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.390 / 1M tokens |
| **Prix complétion** | $2.34 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-16 |
| **HuggingFace ID** | [`Qwen/Qwen3.5-397B-A17B`](https://huggingface.co/Qwen/Qwen3.5-397B-A17B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `qwen/qwen3.5-plus-02-15`

**Qwen: Qwen3.5 Plus 2026-02-15**

> The Qwen3.5 native vision-language series Plus models are built on a hybrid architecture that integrates linear attention mechanisms with sparse mixture-of-experts models, achieving higher inference efficiency. In a variety of...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3.5-plus-02-15` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.260 / 1M tokens |
| **Prix complétion** | $1.56 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-16 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`...

---

#### `qwen/qwen3.5-122b-a10b`

**Qwen: Qwen3.5-122B-A10B**

> The Qwen3.5 122B-A10B native vision-language model is built on a hybrid architecture that integrates a linear attention mechanism with a sparse mixture-of-experts model, achieving higher inference efficiency. In terms of...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3.5-122b-a10b` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.260 / 1M tokens |
| **Prix complétion** | $2.08 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-25 |
| **HuggingFace ID** | [`Qwen/Qwen3.5-122B-A10B`](https://huggingface.co/Qwen/Qwen3.5-122B-A10B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `qwen/qwen3.5-27b`

**Qwen: Qwen3.5-27B**

> The Qwen3.5 27B native vision-language Dense model incorporates a linear attention mechanism, delivering fast response times while balancing inference speed and performance. Its overall capabilities are comparable to those of...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3.5-27b` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.195 / 1M tokens |
| **Prix complétion** | $1.56 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-25 |
| **HuggingFace ID** | [`Qwen/Qwen3.5-27B`](https://huggingface.co/Qwen/Qwen3.5-27B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `qwen/qwen3.5-35b-a3b`

**Qwen: Qwen3.5-35B-A3B**

> The Qwen3.5 Series 35B-A3B is a native vision-language model designed with a hybrid architecture that integrates linear attention mechanisms and a sparse mixture-of-experts model, achieving higher inference efficiency. Its overall...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3.5-35b-a3b` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.163 / 1M tokens |
| **Prix complétion** | $1.30 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-25 |
| **HuggingFace ID** | [`Qwen/Qwen3.5-35B-A3B`](https://huggingface.co/Qwen/Qwen3.5-35B-A3B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `qwen/qwen3.5-9b`

**Qwen: Qwen3.5-9B**

> Qwen3.5-9B is a multimodal foundation model from the Qwen3.5 family, designed to deliver strong reasoning, coding, and visual understanding in an efficient 9B-parameter architecture. It uses a unified vision-language design...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3.5-9b` |
| **Fenêtre de contexte** | 256K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text`, `image`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.050 / 1M tokens |
| **Prix complétion** | $0.150 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-10 |
| **HuggingFace ID** | [`Qwen/Qwen3.5-9B`](https://huggingface.co/Qwen/Qwen3.5-9B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `qwen/qwen3.5-flash-02-23`

**Qwen: Qwen3.5-Flash**

> The Qwen3.5 native vision-language Flash models are built on a hybrid architecture that integrates a linear attention mechanism with a sparse mixture-of-experts model, achieving higher inference efficiency. Compared to the...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3.5-flash-02-23` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.065 / 1M tokens |
| **Prix complétion** | $0.260 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-25 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`...

---

#### `qwen/qwen3.6-plus`

**Qwen: Qwen3.6 Plus**

> Qwen 3.6 Plus builds on a hybrid architecture that combines efficient linear attention with sparse mixture-of-experts routing, enabling strong scalability and high-performance inference. Compared to the 3.5 series, it delivers...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `qwen/qwen3.6-plus` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen3 |
| **Prix prompt** | $0.325 / 1M tokens |
| **Prix complétion** | $1.95 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-04-02 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`...

---


### Google (32 modèles) {#google}

#### `google/gemini-2.0-flash-001`

**Google: Gemini 2.0 Flash**

> Gemini Flash 2.0 offers a significantly faster time to first token (TTFT) compared to [Gemini Flash 1.5](/google/gemini-flash-1.5), while maintaining quality on par with larger models like [Gemini Pro 1.5](/google/gemini-pro-1.5). It...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-2.0-flash-001` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text`, `image`, `file`, `audio`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Cache read** | $0.025 / 1M tokens |
| **Cache write** | $0.083 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-02-05 |
| **Expiration** | 2026-06-01 |

**Paramètres supportés :** `max_tokens`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`, `tool_choice`, `tools`...

---

#### `google/gemini-2.0-flash-lite-001`

**Google: Gemini 2.0 Flash Lite**

> Gemini 2.0 Flash Lite offers a significantly faster time to first token (TTFT) compared to [Gemini Flash 1.5](/google/gemini-flash-1.5), while maintaining quality on par with larger models like [Gemini Pro 1.5](/google/gemini-pro-1.5),...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-2.0-flash-lite-001` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text`, `image`, `file`, `audio`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.075 / 1M tokens |
| **Prix complétion** | $0.300 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-02-25 |
| **Expiration** | 2026-06-01 |

**Paramètres supportés :** `max_tokens`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`, `tool_choice`, `tools`...

---

#### `google/gemini-2.5-flash`

**Google: Gemini 2.5 Flash**

> Gemini 2.5 Flash is Google's state-of-the-art workhorse model, specifically designed for advanced reasoning, coding, mathematics, and scientific tasks. It includes built-in "thinking" capabilities, enabling it to provide responses with greater...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-2.5-flash` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `file`, `image`, `text`, `audio`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $2.50 / 1M tokens |
| **Cache read** | $0.030 / 1M tokens |
| **Cache write** | $0.083 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-06-17 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `google/gemini-2.5-flash-lite`

**Google: Gemini 2.5 Flash Lite**

> Gemini 2.5 Flash-Lite is a lightweight reasoning model in the Gemini 2.5 family, optimized for ultra-low latency and cost efficiency. It offers improved throughput, faster token generation, and better performance...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-2.5-flash-lite` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `file`, `audio`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Cache read** | $0.010 / 1M tokens |
| **Cache write** | $0.083 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-07-22 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `google/gemini-2.5-flash-lite-preview-09-2025`

**Google: Gemini 2.5 Flash Lite Preview 09-2025**

> Gemini 2.5 Flash-Lite is a lightweight reasoning model in the Gemini 2.5 family, optimized for ultra-low latency and cost efficiency. It offers improved throughput, faster token generation, and better performance...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-2.5-flash-lite-preview-09-2025` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `file`, `audio`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Cache read** | $0.010 / 1M tokens |
| **Cache write** | $0.083 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-09-25 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `google/gemini-2.5-pro`

**Google: Gemini 2.5 Pro**

> Gemini 2.5 Pro is Google’s state-of-the-art AI model designed for advanced reasoning, coding, mathematics, and scientific tasks. It employs “thinking” capabilities, enabling it to reason through responses with enhanced accuracy...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-2.5-pro` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `file`, `audio`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $1.25 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $0.125 / 1M tokens |
| **Cache write** | $0.375 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-06-17 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `google/gemini-2.5-pro-preview-05-06`

**Google: Gemini 2.5 Pro Preview 05-06**

> Gemini 2.5 Pro is Google’s state-of-the-art AI model designed for advanced reasoning, coding, mathematics, and scientific tasks. It employs “thinking” capabilities, enabling it to reason through responses with enhanced accuracy...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-2.5-pro-preview-05-06` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `file`, `audio`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $1.25 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $0.125 / 1M tokens |
| **Cache write** | $0.375 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-05-07 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `google/gemini-2.5-pro-preview`

**Google: Gemini 2.5 Pro Preview 06-05**

> Gemini 2.5 Pro is Google’s state-of-the-art AI model designed for advanced reasoning, coding, mathematics, and scientific tasks. It employs “thinking” capabilities, enabling it to reason through responses with enhanced accuracy...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-2.5-pro-preview` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `file`, `image`, `text`, `audio` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $1.25 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Cache read** | $0.125 / 1M tokens |
| **Cache write** | $0.375 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-06-05 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `google/gemini-3-flash-preview`

**Google: Gemini 3 Flash Preview**

> Gemini 3 Flash Preview is a high speed, high value thinking model designed for agentic workflows, multi turn chat, and coding assistance. It delivers near Pro level reasoning and tool...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-3-flash-preview` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `file`, `audio`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.500 / 1M tokens |
| **Prix complétion** | $3.00 / 1M tokens |
| **Cache read** | $0.050 / 1M tokens |
| **Cache write** | $0.083 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-17 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `google/gemini-3.1-flash-lite-preview`

**Google: Gemini 3.1 Flash Lite Preview**

> Gemini 3.1 Flash Lite Preview is Google's high-efficiency model optimized for high-volume use cases. It outperforms Gemini 2.5 Flash Lite on overall quality and approaches Gemini 2.5 Flash performance across...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-3.1-flash-lite-preview` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `video`, `file`, `audio` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.250 / 1M tokens |
| **Prix complétion** | $1.50 / 1M tokens |
| **Cache read** | $0.025 / 1M tokens |
| **Cache write** | $0.083 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-03 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `google/gemini-3.1-pro-preview`

**Google: Gemini 3.1 Pro Preview**

> Gemini 3.1 Pro Preview is Google’s frontier reasoning model, delivering enhanced software engineering performance, improved agentic reliability, and more efficient token usage across complex workflows. Building on the multimodal foundation...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-3.1-pro-preview` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `audio`, `file`, `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $12.00 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Cache write** | $0.375 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-19 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `google/gemini-3.1-pro-preview-customtools`

**Google: Gemini 3.1 Pro Preview Custom Tools**

> Gemini 3.1 Pro Preview Custom Tools is a variant of Gemini 3.1 Pro that improves tool selection behavior by preventing overuse of a general bash tool when more efficient third-party...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-3.1-pro-preview-customtools` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `audio`, `image`, `video`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $12.00 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Cache write** | $0.375 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-25 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `google/gemma-2-27b-it`

**Google: Gemma 2 27B**

> Gemma 2 27B by Google is an open model built from the same research and technology used to create the [Gemini models](/models?q=gemini). Gemma models are well-suited for a variety of...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-2-27b-it` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 2K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.650 / 1M tokens |
| **Prix complétion** | $0.650 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2024-07-13 |
| **HuggingFace ID** | [`google/gemma-2-27b-it`](https://huggingface.co/google/gemma-2-27b-it) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `stop`, `structured_outputs`, `temperature`, `top_p`

---

#### `google/gemma-2-9b-it`

**Google: Gemma 2 9B**

> Gemma 2 9B by Google is an advanced, open-source language model that sets a new standard for efficiency and performance in its size class. Designed for a wide variety of...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-2-9b-it` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.030 / 1M tokens |
| **Prix complétion** | $0.090 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2024-06-28 |
| **HuggingFace ID** | [`google/gemma-2-9b-it`](https://huggingface.co/google/gemma-2-9b-it) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `temperature`, `top_k`, `top_p`

---

#### `google/gemma-3-12b-it`

**Google: Gemma 3 12B**

> Gemma 3 introduces multimodality, supporting vision-language input and text outputs. It handles context windows up to 128k tokens, understands over 140 languages, and offers improved math, reasoning, and chat capabilities,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-3-12b-it` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.040 / 1M tokens |
| **Prix complétion** | $0.130 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-03-13 |
| **HuggingFace ID** | [`google/gemma-3-12b-it`](https://huggingface.co/google/gemma-3-12b-it) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `google/gemma-3-12b-it:free`

**Google: Gemma 3 12B (free)**

> Gemma 3 introduces multimodality, supporting vision-language input and text outputs. It handles context windows up to 128k tokens, understands over 140 languages, and offers improved math, reasoning, and chat capabilities,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-3-12b-it:free` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-03-13 |
| **HuggingFace ID** | [`google/gemma-3-12b-it`](https://huggingface.co/google/gemma-3-12b-it) |

**Paramètres supportés :** `max_tokens`, `seed`, `stop`, `temperature`, `top_p`

---

#### `google/gemma-3-27b-it`

**Google: Gemma 3 27B**

> Gemma 3 introduces multimodality, supporting vision-language input and text outputs. It handles context windows up to 128k tokens, understands over 140 languages, and offers improved math, reasoning, and chat capabilities,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-3-27b-it` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.080 / 1M tokens |
| **Prix complétion** | $0.160 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-03-12 |
| **HuggingFace ID** | [`google/gemma-3-27b-it`](https://huggingface.co/google/gemma-3-27b-it) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `google/gemma-3-27b-it:free`

**Google: Gemma 3 27B (free)**

> Gemma 3 introduces multimodality, supporting vision-language input and text outputs. It handles context windows up to 128k tokens, understands over 140 languages, and offers improved math, reasoning, and chat capabilities,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-3-27b-it:free` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-03-12 |
| **HuggingFace ID** | [`google/gemma-3-27b-it`](https://huggingface.co/google/gemma-3-27b-it) |

**Paramètres supportés :** `max_tokens`, `response_format`, `seed`, `stop`, `temperature`, `top_p`

---

#### `google/gemma-3-4b-it`

**Google: Gemma 3 4B**

> Gemma 3 introduces multimodality, supporting vision-language input and text outputs. It handles context windows up to 128k tokens, understands over 140 languages, and offers improved math, reasoning, and chat capabilities,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-3-4b-it` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.040 / 1M tokens |
| **Prix complétion** | $0.080 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-03-13 |
| **HuggingFace ID** | [`google/gemma-3-4b-it`](https://huggingface.co/google/gemma-3-4b-it) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `google/gemma-3-4b-it:free`

**Google: Gemma 3 4B (free)**

> Gemma 3 introduces multimodality, supporting vision-language input and text outputs. It handles context windows up to 128k tokens, understands over 140 languages, and offers improved math, reasoning, and chat capabilities,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-3-4b-it:free` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-03-13 |
| **HuggingFace ID** | [`google/gemma-3-4b-it`](https://huggingface.co/google/gemma-3-4b-it) |

**Paramètres supportés :** `max_tokens`, `response_format`, `seed`, `stop`, `temperature`, `top_p`

---

#### `google/gemma-3n-e2b-it:free`

**Google: Gemma 3n 2B (free)**

> Gemma 3n E2B IT is a multimodal, instruction-tuned model developed by Google DeepMind, designed to operate efficiently at an effective parameter size of 2B while leveraging a 6B architecture. Based...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-3n-e2b-it:free` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 2K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-07-09 |
| **HuggingFace ID** | [`google/gemma-3n-E2B-it`](https://huggingface.co/google/gemma-3n-E2B-it) |

**Paramètres supportés :** `max_tokens`, `response_format`, `seed`, `temperature`, `top_p`

---

#### `google/gemma-3n-e4b-it`

**Google: Gemma 3n 4B**

> Gemma 3n E4B-it is optimized for efficient execution on mobile and low-resource devices, such as phones, laptops, and tablets. It supports multimodal inputs—including text, visual data, and audio—enabling diverse tasks...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-3n-e4b-it` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.020 / 1M tokens |
| **Prix complétion** | $0.040 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-05-20 |
| **HuggingFace ID** | [`google/gemma-3n-E4B-it`](https://huggingface.co/google/gemma-3n-E4B-it) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `stop`, `temperature`...

---

#### `google/gemma-3n-e4b-it:free`

**Google: Gemma 3n 4B (free)**

> Gemma 3n E4B-it is optimized for efficient execution on mobile and low-resource devices, such as phones, laptops, and tablets. It supports multimodal inputs—including text, visual data, and audio—enabling diverse tasks...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-3n-e4b-it:free` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 2K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-05-20 |
| **HuggingFace ID** | [`google/gemma-3n-E4B-it`](https://huggingface.co/google/gemma-3n-E4B-it) |

**Paramètres supportés :** `max_tokens`, `response_format`, `seed`, `temperature`, `top_p`

---

#### `google/gemma-4-26b-a4b-it`

**Google: Gemma 4 26B A4B **

> Gemma 4 26B A4B IT is an instruction-tuned Mixture-of-Experts (MoE) model from Google DeepMind. Despite 25.2B total parameters, only 3.8B activate per token during inference — delivering near-31B quality at...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-4-26b-a4b-it` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 262K tokens |
| **Modalités entrée** | `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemma |
| **Prix prompt** | $0.120 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-04-03 |
| **HuggingFace ID** | [`google/gemma-4-26B-A4B-it`](https://huggingface.co/google/gemma-4-26B-A4B-it) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `google/gemma-4-26b-a4b-it:free`

**Google: Gemma 4 26B A4B  (free)**

> Gemma 4 26B A4B IT is an instruction-tuned Mixture-of-Experts (MoE) model from Google DeepMind. Despite 25.2B total parameters, only 3.8B activate per token during inference — delivering near-31B quality at...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-4-26b-a4b-it:free` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemma |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-04-03 |
| **HuggingFace ID** | [`google/gemma-4-26B-A4B-it`](https://huggingface.co/google/gemma-4-26B-A4B-it) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `temperature`, `tool_choice`, `tools`...

---

#### `google/gemma-4-31b-it`

**Google: Gemma 4 31B**

> Gemma 4 31B Instruct is Google DeepMind's 30.7B dense multimodal model supporting text and image input with text output. Features a 256K token context window, configurable thinking/reasoning mode, native function...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-4-31b-it` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemma |
| **Prix prompt** | $0.140 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-04-02 |
| **HuggingFace ID** | [`google/gemma-4-31B-it`](https://huggingface.co/google/gemma-4-31B-it) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `google/gemma-4-31b-it:free`

**Google: Gemma 4 31B (free)**

> Gemma 4 31B Instruct is Google DeepMind's 30.7B dense multimodal model supporting text and image input with text output. Features a 256K token context window, configurable thinking/reasoning mode, native function...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemma-4-31b-it:free` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Gemma |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-04-02 |
| **HuggingFace ID** | [`google/gemma-4-31B-it`](https://huggingface.co/google/gemma-4-31B-it) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `temperature`, `tool_choice`, `tools`...

---

#### `google/lyria-3-clip-preview`

**Google: Lyria 3 Clip Preview**

> 30 second duration clips are priced at $0.04 per clip. Lyria 3 is Google's family of music generation models, available through the Gemini API. With Lyria 3, you can generate...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/lyria-3-clip-preview` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text`, `audio` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-30 |

**Paramètres supportés :** `max_tokens`, `response_format`, `seed`, `temperature`, `top_p`

---

#### `google/lyria-3-pro-preview`

**Google: Lyria 3 Pro Preview**

> Full-length songs are priced at $0.08 per song. Lyria 3 is Google's family of music generation models, available through the Gemini API. With Lyria 3, you can generate high-quality, 48kHz...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/lyria-3-pro-preview` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text`, `audio` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-30 |

**Paramètres supportés :** `max_tokens`, `response_format`, `seed`, `temperature`, `top_p`

---

#### `google/gemini-2.5-flash-image`

**Google: Nano Banana (Gemini 2.5 Flash Image)**

> Gemini 2.5 Flash Image, a.k.a. "Nano Banana," is now generally available. It is a state of the art image generation model with contextual understanding. It is capable of image generation,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-2.5-flash-image` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `image`, `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $2.50 / 1M tokens |
| **Cache read** | $0.030 / 1M tokens |
| **Cache write** | $0.083 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-10-07 |

**Paramètres supportés :** `max_tokens`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`, `top_p`

---

#### `google/gemini-3.1-flash-image-preview`

**Google: Nano Banana 2 (Gemini 3.1 Flash Image Preview)**

> Gemini 3.1 Flash Image Preview, a.k.a. "Nano Banana 2," is Google’s latest state of the art image generation and editing model, delivering Pro-level visual quality at Flash speed. It combines...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-3.1-flash-image-preview` |
| **Fenêtre de contexte** | 65K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `image`, `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $0.500 / 1M tokens |
| **Prix complétion** | $3.00 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-26 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `google/gemini-3-pro-image-preview`

**Google: Nano Banana Pro (Gemini 3 Pro Image Preview)**

> Nano Banana Pro is Google’s most advanced image-generation and editing model, built on Gemini 3 Pro. It extends the original Nano Banana with significantly improved multimodal reasoning, real-world grounding, and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `google/gemini-3-pro-image-preview` |
| **Fenêtre de contexte** | 65K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `image`, `text` |
| **Tokenizer** | Gemini |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $12.00 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Cache write** | $0.375 / 1M tokens |
| **Prix par image** | $0.0000 |
| **Modération** | Non |
| **Date d'ajout** | 2025-11-20 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---


### Mistralai (25 modèles) {#mistralai}

#### `mistralai/mistral-large`

**Mistral Large**

> This is Mistral AI's flagship model, Mistral Large 2 (version `mistral-large-2407`). It's a proprietary weights-available model and excels at reasoning, code, JSON, chat, and more. Read the launch announcement [here](https://mistral.ai/news/mistral-large-2407/)....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-large` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $6.00 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-11-30 |
| **Date d'ajout** | 2024-02-26 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/mistral-large-2407`

**Mistral Large 2407**

> This is Mistral AI's flagship model, Mistral Large 2 (version mistral-large-2407). It's a proprietary weights-available model and excels at reasoning, code, JSON, chat, and more. Read the launch announcement [here](https://mistral.ai/news/mistral-large-2407/)....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-large-2407` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $6.00 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-03-31 |
| **Date d'ajout** | 2024-11-19 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/mistral-large-2411`

**Mistral Large 2411**

> Mistral Large 2 2411 is an update of [Mistral Large 2](/mistralai/mistral-large) released together with [Pixtral Large 2411](/mistralai/pixtral-large-2411) It provides a significant upgrade on the previous [Mistral Large 24.07](/mistralai/mistral-large-2407), with notable...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-large-2411` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $6.00 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-07-31 |
| **Date d'ajout** | 2024-11-19 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/codestral-2508`

**Mistral: Codestral 2508**

> Mistral's cutting-edge language model for coding released end of July 2025. Codestral specializes in low-latency, high-frequency tasks such as fill-in-the-middle (FIM), code correction and test generation.  [Blog Post](https://mistral.ai/news/codestral-25-08)

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/codestral-2508` |
| **Fenêtre de contexte** | 256K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $0.900 / 1M tokens |
| **Cache read** | $0.030 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-08-01 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/devstral-2512`

**Mistral: Devstral 2 2512**

> Devstral 2 is a state-of-the-art open-source model by Mistral AI specializing in agentic coding. It is a 123B-parameter dense transformer model supporting a 256K context window. Devstral 2 supports exploring...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/devstral-2512` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.400 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Cache read** | $0.040 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-09 |
| **HuggingFace ID** | [`mistralai/Devstral-2-123B-Instruct-2512`](https://huggingface.co/mistralai/Devstral-2-123B-Instruct-2512) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/devstral-medium`

**Mistral: Devstral Medium**

> Devstral Medium is a high-performance code generation and agentic reasoning model developed jointly by Mistral AI and All Hands AI. Positioned as a step up from Devstral Small, it achieves...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/devstral-medium` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.400 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Cache read** | $0.040 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-07-10 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/devstral-small`

**Mistral: Devstral Small 1.1**

> Devstral Small 1.1 is a 24B parameter open-weight language model for software engineering agents, developed by Mistral AI in collaboration with All Hands AI. Finetuned from Mistral Small 3.1 and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/devstral-small` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.300 / 1M tokens |
| **Cache read** | $0.010 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-07-10 |
| **HuggingFace ID** | [`mistralai/Devstral-Small-2507`](https://huggingface.co/mistralai/Devstral-Small-2507) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/ministral-14b-2512`

**Mistral: Ministral 3 14B 2512**

> The largest model in the Ministral 3 family, Ministral 3 14B offers frontier capabilities and performance comparable to its larger Mistral Small 3.2 24B counterpart. A powerful and efficient language...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/ministral-14b-2512` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $0.200 / 1M tokens |
| **Cache read** | $0.020 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-02 |
| **HuggingFace ID** | [`mistralai/Ministral-3-14B-Instruct-2512`](https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512) |

**Paramètres supportés :** `frequency_penalty`, `logprobs`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `mistralai/ministral-3b-2512`

**Mistral: Ministral 3 3B 2512**

> The smallest model in the Ministral 3 family, Ministral 3 3B is a powerful, efficient tiny language model with vision capabilities.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/ministral-3b-2512` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.100 / 1M tokens |
| **Cache read** | $0.010 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-02 |
| **HuggingFace ID** | [`mistralai/Ministral-3-3B-Instruct-2512`](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512) |

**Paramètres supportés :** `frequency_penalty`, `logprobs`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `mistralai/ministral-8b-2512`

**Mistral: Ministral 3 8B 2512**

> A balanced model in the Ministral 3 family, Ministral 3 8B is a powerful, efficient tiny language model with vision capabilities.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/ministral-8b-2512` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.150 / 1M tokens |
| **Cache read** | $0.015 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-02 |
| **HuggingFace ID** | [`mistralai/Ministral-3-8B-Instruct-2512`](https://huggingface.co/mistralai/Ministral-3-8B-Instruct-2512) |

**Paramètres supportés :** `frequency_penalty`, `logprobs`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `mistralai/mistral-7b-instruct-v0.1`

**Mistral: Mistral 7B Instruct v0.1**

> A 7.3B parameter model that outperforms Llama 2 13B on all benchmarks, with optimizations for speed and context length.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-7b-instruct-v0.1` |
| **Fenêtre de contexte** | 2K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.110 / 1M tokens |
| **Prix complétion** | $0.190 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-09-30 |
| **Date d'ajout** | 2023-09-28 |
| **HuggingFace ID** | [`mistralai/Mistral-7B-Instruct-v0.1`](https://huggingface.co/mistralai/Mistral-7B-Instruct-v0.1) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `temperature`, `top_k`, `top_p`

---

#### `mistralai/mistral-large-2512`

**Mistral: Mistral Large 3 2512**

> Mistral Large 3 2512 is Mistral’s most capable model to date, featuring a sparse mixture-of-experts architecture with 41B active parameters (675B total), and released under the Apache 2.0 license.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-large-2512` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.500 / 1M tokens |
| **Prix complétion** | $1.50 / 1M tokens |
| **Cache read** | $0.050 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-01 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/mistral-medium-3`

**Mistral: Mistral Medium 3**

> Mistral Medium 3 is a high-performance enterprise-grade language model designed to deliver frontier-level capabilities at significantly reduced operational cost. It balances state-of-the-art reasoning and multimodal performance with 8× lower cost...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-medium-3` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.400 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Cache read** | $0.040 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-05-07 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/mistral-medium-3.1`

**Mistral: Mistral Medium 3.1**

> Mistral Medium 3.1 is an updated version of Mistral Medium 3, which is a high-performance enterprise-grade language model designed to deliver frontier-level capabilities at significantly reduced operational cost. It balances...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-medium-3.1` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.400 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Cache read** | $0.040 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-06-30 |
| **Date d'ajout** | 2025-08-13 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/mistral-nemo`

**Mistral: Mistral Nemo**

> A 12B parameter model with a 128k token context length built by Mistral in collaboration with NVIDIA. The model is multilingual, supporting English, French, German, Spanish, Italian, Portuguese, Chinese, Japanese,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-nemo` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.020 / 1M tokens |
| **Prix complétion** | $0.040 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-04-30 |
| **Date d'ajout** | 2024-07-19 |
| **HuggingFace ID** | [`mistralai/Mistral-Nemo-Instruct-2407`](https://huggingface.co/mistralai/Mistral-Nemo-Instruct-2407) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `mistralai/mistral-small-24b-instruct-2501`

**Mistral: Mistral Small 3**

> Mistral Small 3 is a 24B-parameter language model optimized for low-latency performance across common AI tasks. Released under the Apache 2.0 license, it features both pre-trained and instruction-tuned versions designed...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-small-24b-instruct-2501` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.050 / 1M tokens |
| **Prix complétion** | $0.080 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2025-01-30 |
| **HuggingFace ID** | [`mistralai/Mistral-Small-24B-Instruct-2501`](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `mistralai/mistral-small-3.1-24b-instruct`

**Mistral: Mistral Small 3.1 24B**

> Mistral Small 3.1 24B Instruct is an upgraded variant of Mistral Small 3 (2501), featuring 24 billion parameters with advanced multimodal capabilities. It provides state-of-the-art performance in text-based reasoning and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-small-3.1-24b-instruct` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.350 / 1M tokens |
| **Prix complétion** | $0.560 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2025-03-17 |
| **HuggingFace ID** | [`mistralai/Mistral-Small-3.1-24B-Instruct-2503`](https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `temperature`, `top_k`, `top_p`

---

#### `mistralai/mistral-small-3.2-24b-instruct`

**Mistral: Mistral Small 3.2 24B**

> Mistral-Small-3.2-24B-Instruct-2506 is an updated 24B parameter model from Mistral optimized for instruction following, repetition reduction, and improved function calling. Compared to the 3.1 release, version 3.2 significantly improves accuracy on...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-small-3.2-24b-instruct` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.075 / 1M tokens |
| **Prix complétion** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-10-31 |
| **Date d'ajout** | 2025-06-20 |
| **HuggingFace ID** | [`mistralai/Mistral-Small-3.2-24B-Instruct-2506`](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `mistralai/mistral-small-2603`

**Mistral: Mistral Small 4**

> Mistral Small 4 is the next major release in the Mistral Small family, unifying the capabilities of several flagship Mistral models into a single system. It combines strong reasoning from...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-small-2603` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.600 / 1M tokens |
| **Cache read** | $0.015 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-16 |
| **HuggingFace ID** | [`mistralai/Mistral-Small-4-119B-2603`](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`, `seed`, `stop`...

---

#### `mistralai/mistral-small-creative`

**Mistral: Mistral Small Creative**

> Mistral Small Creative is an experimental small model designed for creative writing, narrative generation, roleplay and character-driven dialogue, general-purpose instruction following, and conversational agents.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-small-creative` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.300 / 1M tokens |
| **Cache read** | $0.010 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-16 |
| **Expiration** | 2026-04-30 |

**Paramètres supportés :** `tool_choice`, `tools`

---

#### `mistralai/mixtral-8x22b-instruct`

**Mistral: Mixtral 8x22B Instruct**

> Mistral's official instruct fine-tuned version of [Mixtral 8x22B](/models/mistralai/mixtral-8x22b). It uses 39B active parameters out of 141B, offering unparalleled cost efficiency for its size. Its strengths include: - strong math, coding,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mixtral-8x22b-instruct` |
| **Fenêtre de contexte** | 65K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $6.00 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-01-31 |
| **Date d'ajout** | 2024-04-17 |
| **HuggingFace ID** | [`mistralai/Mixtral-8x22B-Instruct-v0.1`](https://huggingface.co/mistralai/Mixtral-8x22B-Instruct-v0.1) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/mixtral-8x7b-instruct`

**Mistral: Mixtral 8x7B Instruct**

> Mixtral 8x7B Instruct is a pretrained generative Sparse Mixture of Experts, by Mistral AI, for chat and instruction use. Incorporates 8 experts (feed-forward networks) for a total of 47 billion...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mixtral-8x7b-instruct` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.540 / 1M tokens |
| **Prix complétion** | $0.540 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2023-12-10 |
| **HuggingFace ID** | [`mistralai/Mixtral-8x7B-Instruct-v0.1`](https://huggingface.co/mistralai/Mixtral-8x7B-Instruct-v0.1) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `mistralai/pixtral-large-2411`

**Mistral: Pixtral Large 2411**

> Pixtral Large is a 124B parameter, open-weight, multimodal model built on top of [Mistral Large 2](/mistralai/mistral-large-2411). The model is able to understand documents, charts and natural images. The model is...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/pixtral-large-2411` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $6.00 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-07-31 |
| **Date d'ajout** | 2024-11-19 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/mistral-saba`

**Mistral: Saba**

> Mistral Saba is a 24B-parameter language model specifically designed for the Middle East and South Asia, delivering accurate and contextually relevant responses while maintaining efficient performance. Trained on curated regional...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/mistral-saba` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $0.600 / 1M tokens |
| **Cache read** | $0.020 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-09-30 |
| **Date d'ajout** | 2025-02-17 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `mistralai/voxtral-small-24b-2507`

**Mistral: Voxtral Small 24B 2507**

> Voxtral Small is an enhancement of Mistral Small 3, incorporating state-of-the-art audio input capabilities while retaining best-in-class text performance. It excels at speech transcription, translation and audio understanding. Input audio...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mistralai/voxtral-small-24b-2507` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `audio` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.300 / 1M tokens |
| **Cache read** | $0.010 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-10-30 |
| **HuggingFace ID** | [`mistralai/Voxtral-Small-24B-2507`](https://huggingface.co/mistralai/Voxtral-Small-24B-2507) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---


### Meta-Llama (14 modèles) {#metallama}

#### `meta-llama/llama-guard-3-8b`

**Llama Guard 3 8B**

> Llama Guard 3 is a Llama-3.1-8B pretrained model, fine-tuned for content safety classification. Similar to previous versions, it can be used to classify content in both LLM inputs (prompt classification)...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-guard-3-8b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.020 / 1M tokens |
| **Prix complétion** | $0.060 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2025-02-12 |
| **HuggingFace ID** | [`meta-llama/Llama-Guard-3-8B`](https://huggingface.co/meta-llama/Llama-Guard-3-8B) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `temperature`, `top_k`, `top_p`

---

#### `meta-llama/llama-3-70b-instruct`

**Meta: Llama 3 70B Instruct**

> Meta's latest class of model (Llama 3) launched with a variety of sizes & flavors. This 70B instruct-tuned version was optimized for high quality dialogue usecases. It has demonstrated strong...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-3-70b-instruct` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.510 / 1M tokens |
| **Prix complétion** | $0.740 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-04-18 |
| **HuggingFace ID** | [`meta-llama/Meta-Llama-3-70B-Instruct`](https://huggingface.co/meta-llama/Meta-Llama-3-70B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `stop`, `temperature`, `top_k`...

---

#### `meta-llama/llama-3-8b-instruct`

**Meta: Llama 3 8B Instruct**

> Meta's latest class of model (Llama 3) launched with a variety of sizes & flavors. This 8B instruct-tuned version was optimized for high quality dialogue usecases. It has demonstrated strong...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-3-8b-instruct` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.030 / 1M tokens |
| **Prix complétion** | $0.040 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-04-18 |
| **HuggingFace ID** | [`meta-llama/Meta-Llama-3-8B-Instruct`](https://huggingface.co/meta-llama/Meta-Llama-3-8B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `meta-llama/llama-3.1-70b-instruct`

**Meta: Llama 3.1 70B Instruct**

> Meta's latest class of model (Llama 3.1) launched with a variety of sizes & flavors. This 70B instruct-tuned version is optimized for high quality dialogue usecases. It has demonstrated strong...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-3.1-70b-instruct` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.400 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-07-23 |
| **HuggingFace ID** | [`meta-llama/Meta-Llama-3.1-70B-Instruct`](https://huggingface.co/meta-llama/Meta-Llama-3.1-70B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `meta-llama/llama-3.1-8b-instruct`

**Meta: Llama 3.1 8B Instruct**

> Meta's latest class of model (Llama 3.1) launched with a variety of sizes & flavors. This 8B instruct-tuned version is fast and efficient. It has demonstrated strong performance compared to...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-3.1-8b-instruct` |
| **Fenêtre de contexte** | 16K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.020 / 1M tokens |
| **Prix complétion** | $0.050 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-07-23 |
| **HuggingFace ID** | [`meta-llama/Meta-Llama-3.1-8B-Instruct`](https://huggingface.co/meta-llama/Meta-Llama-3.1-8B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `meta-llama/llama-3.2-11b-vision-instruct`

**Meta: Llama 3.2 11B Vision Instruct**

> Llama 3.2 11B Vision is a multimodal model with 11 billion parameters, designed to handle tasks combining visual and textual data. It excels in tasks such as image captioning and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-3.2-11b-vision-instruct` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.245 / 1M tokens |
| **Prix complétion** | $0.245 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-09-25 |
| **HuggingFace ID** | [`meta-llama/Llama-3.2-11B-Vision-Instruct`](https://huggingface.co/meta-llama/Llama-3.2-11B-Vision-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `meta-llama/llama-3.2-1b-instruct`

**Meta: Llama 3.2 1B Instruct**

> Llama 3.2 1B is a 1-billion-parameter language model focused on efficiently performing natural language tasks, such as summarization, dialogue, and multilingual text analysis. Its smaller size allows it to operate...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-3.2-1b-instruct` |
| **Fenêtre de contexte** | 60K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.027 / 1M tokens |
| **Prix complétion** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-09-25 |
| **HuggingFace ID** | [`meta-llama/Llama-3.2-1B-Instruct`](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `temperature`, `top_k`, `top_p`

---

#### `meta-llama/llama-3.2-3b-instruct`

**Meta: Llama 3.2 3B Instruct**

> Llama 3.2 3B is a 3-billion-parameter multilingual large language model, optimized for advanced natural language processing tasks like dialogue generation, reasoning, and summarization. Designed with the latest transformer architecture, it...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-3.2-3b-instruct` |
| **Fenêtre de contexte** | 80K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.051 / 1M tokens |
| **Prix complétion** | $0.340 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-09-25 |
| **HuggingFace ID** | [`meta-llama/Llama-3.2-3B-Instruct`](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `temperature`, `top_k`, `top_p`

---

#### `meta-llama/llama-3.2-3b-instruct:free`

**Meta: Llama 3.2 3B Instruct (free)**

> Llama 3.2 3B is a 3-billion-parameter multilingual large language model, optimized for advanced natural language processing tasks like dialogue generation, reasoning, and summarization. Designed with the latest transformer architecture, it...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-3.2-3b-instruct:free` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-09-25 |
| **HuggingFace ID** | [`meta-llama/Llama-3.2-3B-Instruct`](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `stop`, `temperature`, `top_k`, `top_p`

---

#### `meta-llama/llama-3.3-70b-instruct`

**Meta: Llama 3.3 70B Instruct**

> The Meta Llama 3.3 multilingual large language model (LLM) is a pretrained and instruction tuned generative model in 70B (text in/text out). The Llama 3.3 instruction tuned text only model...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-3.3-70b-instruct` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.320 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-12-06 |
| **HuggingFace ID** | [`meta-llama/Llama-3.3-70B-Instruct`](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`...

---

#### `meta-llama/llama-3.3-70b-instruct:free`

**Meta: Llama 3.3 70B Instruct (free)**

> The Meta Llama 3.3 multilingual large language model (LLM) is a pretrained and instruction tuned generative model in 70B (text in/text out). The Llama 3.3 instruction tuned text only model...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-3.3-70b-instruct:free` |
| **Fenêtre de contexte** | 65K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-12-06 |
| **HuggingFace ID** | [`meta-llama/Llama-3.3-70B-Instruct`](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `stop`, `temperature`, `tool_choice`, `tools`, `top_k`...

---

#### `meta-llama/llama-4-maverick`

**Meta: Llama 4 Maverick**

> Llama 4 Maverick 17B Instruct (128E) is a high-capacity multimodal language model from Meta, built on a mixture-of-experts (MoE) architecture with 128 experts and 17 billion active parameters per forward...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-4-maverick` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama4 |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.600 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-04-05 |
| **HuggingFace ID** | [`meta-llama/Llama-4-Maverick-17B-128E-Instruct`](https://huggingface.co/meta-llama/Llama-4-Maverick-17B-128E-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `meta-llama/llama-4-scout`

**Meta: Llama 4 Scout**

> Llama 4 Scout 17B Instruct (16E) is a mixture-of-experts (MoE) language model developed by Meta, activating 17 billion parameters out of a total of 109B. It supports native multimodal input...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-4-scout` |
| **Fenêtre de contexte** | 327K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama4 |
| **Prix prompt** | $0.080 / 1M tokens |
| **Prix complétion** | $0.300 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-04-05 |
| **HuggingFace ID** | [`meta-llama/Llama-4-Scout-17B-16E-Instruct`](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `meta-llama/llama-guard-4-12b`

**Meta: Llama Guard 4 12B**

> Llama Guard 4 is a Llama 4 Scout-derived multimodal pretrained model, fine-tuned for content safety classification. Similar to previous versions, it can be used to classify content in both LLM...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meta-llama/llama-guard-4-12b` |
| **Fenêtre de contexte** | 163K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.180 / 1M tokens |
| **Prix complétion** | $0.180 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-04-30 |
| **HuggingFace ID** | [`meta-llama/Llama-Guard-4-12B`](https://huggingface.co/meta-llama/Llama-Guard-4-12B) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---


### Anthropic (13 modèles) {#anthropic}

#### `anthropic/claude-3-haiku`

**Anthropic: Claude 3 Haiku**

> Claude 3 Haiku is Anthropic's fastest and most compact model for near-instant responsiveness. Quick and accurate targeted performance.  See the launch announcement and benchmark results [here](https://www.anthropic.com/news/claude-3-haiku)  #multimodal

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-3-haiku` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $0.250 / 1M tokens |
| **Prix complétion** | $1.25 / 1M tokens |
| **Cache read** | $0.030 / 1M tokens |
| **Cache write** | $0.300 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2023-08-31 |
| **Date d'ajout** | 2024-03-13 |

**Paramètres supportés :** `max_tokens`, `stop`, `temperature`, `tool_choice`, `tools`, `top_k`, `top_p`

---

#### `anthropic/claude-3.5-haiku`

**Anthropic: Claude 3.5 Haiku**

> Claude 3.5 Haiku features offers enhanced capabilities in speed, coding accuracy, and tool use. Engineered to excel in real-time applications, it delivers quick response times that are essential for dynamic...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-3.5-haiku` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $0.800 / 1M tokens |
| **Prix complétion** | $4.00 / 1M tokens |
| **Cache read** | $0.080 / 1M tokens |
| **Cache write** | $1.00 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-07-31 |
| **Date d'ajout** | 2024-11-04 |

**Paramètres supportés :** `max_tokens`, `stop`, `temperature`, `tool_choice`, `tools`, `top_k`, `top_p`

---

#### `anthropic/claude-3.7-sonnet`

**Anthropic: Claude 3.7 Sonnet**

> Claude 3.7 Sonnet is an advanced large language model with improved reasoning, coding, and problem-solving capabilities. It introduces a hybrid reasoning approach, allowing users to choose between rapid responses and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-3.7-sonnet` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Cache read** | $0.300 / 1M tokens |
| **Cache write** | $3.75 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-10-31 |
| **Date d'ajout** | 2025-02-24 |
| **Expiration** | 2026-05-05 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `stop`, `temperature`, `tool_choice`, `tools`, `top_k`...

---

#### `anthropic/claude-3.7-sonnet:thinking`

**Anthropic: Claude 3.7 Sonnet (thinking)**

> Claude 3.7 Sonnet is an advanced large language model with improved reasoning, coding, and problem-solving capabilities. It introduces a hybrid reasoning approach, allowing users to choose between rapid responses and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-3.7-sonnet:thinking` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 64K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Cache read** | $0.300 / 1M tokens |
| **Cache write** | $3.75 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-10-31 |
| **Date d'ajout** | 2025-02-24 |
| **Expiration** | 2026-05-05 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `stop`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `anthropic/claude-haiku-4.5`

**Anthropic: Claude Haiku 4.5**

> Claude Haiku 4.5 is Anthropic’s fastest and most efficient model, delivering near-frontier intelligence at a fraction of the cost and latency of larger Claude models. Matching Claude Sonnet 4’s performance...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-haiku-4.5` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 64K tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $1.00 / 1M tokens |
| **Prix complétion** | $5.00 / 1M tokens |
| **Cache read** | $0.100 / 1M tokens |
| **Cache write** | $1.25 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2025-10-15 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`, `tool_choice`...

---

#### `anthropic/claude-opus-4`

**Anthropic: Claude Opus 4**

> Claude Opus 4 is benchmarked as the world’s best coding model, at time of release, bringing sustained performance on complex, long-running tasks and agent workflows. It sets new benchmarks in...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-opus-4` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $15.00 / 1M tokens |
| **Prix complétion** | $75.00 / 1M tokens |
| **Cache read** | $1.50 / 1M tokens |
| **Cache write** | $18.75 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-05-22 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `stop`, `temperature`, `tool_choice`, `tools`, `top_k`...

---

#### `anthropic/claude-opus-4.1`

**Anthropic: Claude Opus 4.1**

> Claude Opus 4.1 is an updated version of Anthropic’s flagship model, offering improved performance in coding, reasoning, and agentic tasks. It achieves 74.5% on SWE-bench Verified and shows notable gains...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-opus-4.1` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $15.00 / 1M tokens |
| **Prix complétion** | $75.00 / 1M tokens |
| **Cache read** | $1.50 / 1M tokens |
| **Cache write** | $18.75 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-08-05 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`, `tool_choice`...

---

#### `anthropic/claude-opus-4.5`

**Anthropic: Claude Opus 4.5**

> Claude Opus 4.5 is Anthropic’s frontier reasoning model optimized for complex software engineering, agentic workflows, and long-horizon computer use. It offers strong multimodal capabilities, competitive performance across real-world coding and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-opus-4.5` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 64K tokens |
| **Modalités entrée** | `file`, `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $5.00 / 1M tokens |
| **Prix complétion** | $25.00 / 1M tokens |
| **Cache read** | $0.500 / 1M tokens |
| **Cache write** | $6.25 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2025-11-24 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`, `tool_choice`...

---

#### `anthropic/claude-opus-4.6`

**Anthropic: Claude Opus 4.6**

> Opus 4.6 is Anthropic’s strongest model for coding and long-running professional tasks. It is built for agents that operate across entire workflows rather than single prompts, making it especially effective...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-opus-4.6` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $5.00 / 1M tokens |
| **Prix complétion** | $25.00 / 1M tokens |
| **Cache read** | $0.500 / 1M tokens |
| **Cache write** | $6.25 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2026-02-04 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`...

---

#### `anthropic/claude-opus-4.6-fast`

**Anthropic: Claude Opus 4.6 (Fast)**

> Fast-mode variant of [Opus 4.6](/anthropic/claude-opus-4.6) - identical capabilities with higher output speed at premium 6x pricing.  Learn more in Anthropic's docs: https://platform.claude.com/docs/en/build-with-claude/fast-mode

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-opus-4.6-fast` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $30.00 / 1M tokens |
| **Prix complétion** | $150.00 / 1M tokens |
| **Cache read** | $3.00 / 1M tokens |
| **Cache write** | $37.50 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2026-04-07 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`, `tool_choice`...

---

#### `anthropic/claude-sonnet-4`

**Anthropic: Claude Sonnet 4**

> Claude Sonnet 4 significantly enhances the capabilities of its predecessor, Sonnet 3.7, excelling in both coding and reasoning tasks with improved precision and controllability. Achieving state-of-the-art performance on SWE-bench (72.7%),...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-sonnet-4` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 64K tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Cache read** | $0.300 / 1M tokens |
| **Cache write** | $3.75 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-05-22 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `stop`, `temperature`, `tool_choice`, `tools`, `top_k`...

---

#### `anthropic/claude-sonnet-4.5`

**Anthropic: Claude Sonnet 4.5**

> Claude Sonnet 4.5 is Anthropic’s most advanced Sonnet model to date, optimized for real-world agents and coding workflows. It delivers state-of-the-art performance on coding benchmarks such as SWE-bench Verified, with...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-sonnet-4.5` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 64K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Cache read** | $0.300 / 1M tokens |
| **Cache write** | $3.75 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-09-29 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`, `tool_choice`...

---

#### `anthropic/claude-sonnet-4.6`

**Anthropic: Claude Sonnet 4.6**

> Sonnet 4.6 is Anthropic's most capable Sonnet-class model yet, with frontier performance across coding, agents, and professional work. It excels at iterative development, complex codebase navigation, end-to-end project management with...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthropic/claude-sonnet-4.6` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Claude |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Cache read** | $0.300 / 1M tokens |
| **Cache write** | $3.75 / 1M tokens |
| **Web search** | $0.0100 / requête |
| **Modération** | Oui |
| **Date d'ajout** | 2026-02-17 |

**Paramètres supportés :** `include_reasoning`, `max_completion_tokens`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`...

---


### Z-Ai (13 modèles) {#zai}

#### `z-ai/glm-4-32b`

**Z.ai: GLM 4 32B **

> GLM 4 32B is a cost-effective foundation language model. It can efficiently perform complex tasks and has significantly enhanced capabilities in tool use, online search, and code-related intelligent tasks. It...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-4-32b` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.100 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-07-24 |

**Paramètres supportés :** `max_tokens`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `z-ai/glm-4.5`

**Z.ai: GLM 4.5**

> GLM-4.5 is our latest flagship foundation model, purpose-built for agent-based applications. It leverages a Mixture-of-Experts (MoE) architecture and supports a context length of up to 128k tokens. GLM-4.5 delivers significantly...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-4.5` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 98K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.600 / 1M tokens |
| **Prix complétion** | $2.20 / 1M tokens |
| **Cache read** | $0.110 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-12-31 |
| **Date d'ajout** | 2025-07-25 |
| **HuggingFace ID** | [`zai-org/GLM-4.5`](https://huggingface.co/zai-org/GLM-4.5) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`, `seed`...

---

#### `z-ai/glm-4.5-air`

**Z.ai: GLM 4.5 Air**

> GLM-4.5-Air is the lightweight variant of our latest flagship model family, also purpose-built for agent-centric applications. Like GLM-4.5, it adopts the Mixture-of-Experts (MoE) architecture but with a more compact parameter...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-4.5-air` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 98K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.130 / 1M tokens |
| **Prix complétion** | $0.850 / 1M tokens |
| **Cache read** | $0.025 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-12-31 |
| **Date d'ajout** | 2025-07-25 |
| **HuggingFace ID** | [`zai-org/GLM-4.5-Air`](https://huggingface.co/zai-org/GLM-4.5-Air) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`, `seed`...

---

#### `z-ai/glm-4.5-air:free`

**Z.ai: GLM 4.5 Air (free)**

> GLM-4.5-Air is the lightweight variant of our latest flagship model family, also purpose-built for agent-centric applications. Like GLM-4.5, it adopts the Mixture-of-Experts (MoE) architecture but with a more compact parameter...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-4.5-air:free` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 96K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-12-31 |
| **Date d'ajout** | 2025-07-25 |
| **HuggingFace ID** | [`zai-org/GLM-4.5-Air`](https://huggingface.co/zai-org/GLM-4.5-Air) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `z-ai/glm-4.5v`

**Z.ai: GLM 4.5V**

> GLM-4.5V is a vision-language foundation model for multimodal agent applications. Built on a Mixture-of-Experts (MoE) architecture with 106B parameters and 12B activated parameters, it achieves state-of-the-art results in video understanding,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-4.5v` |
| **Fenêtre de contexte** | 65K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.600 / 1M tokens |
| **Prix complétion** | $1.80 / 1M tokens |
| **Cache read** | $0.110 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-12-31 |
| **Date d'ajout** | 2025-08-11 |
| **HuggingFace ID** | [`zai-org/GLM-4.5V`](https://huggingface.co/zai-org/GLM-4.5V) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `seed`, `stop`...

---

#### `z-ai/glm-4.6`

**Z.ai: GLM 4.6**

> Compared with GLM-4.5, this generation brings several key improvements: Longer context window: The context window has been expanded from 128K to 200K tokens, enabling the model to handle more complex...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-4.6` |
| **Fenêtre de contexte** | 204K tokens |
| **Max tokens en sortie** | 204K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.390 / 1M tokens |
| **Prix complétion** | $1.90 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-09-30 |
| **HuggingFace ID** | [`zai-org/GLM-4.6`](https://huggingface.co/zai-org/GLM-4.6) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `z-ai/glm-4.6v`

**Z.ai: GLM 4.6V**

> GLM-4.6V is a large multimodal model designed for high-fidelity visual understanding and long-context reasoning across images, documents, and mixed media. It supports up to 128K tokens, processes complex page layouts...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-4.6v` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $0.900 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-08 |
| **HuggingFace ID** | [`zai-org/GLM-4.6V`](https://huggingface.co/zai-org/GLM-4.6V) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `z-ai/glm-4.7`

**Z.ai: GLM 4.7**

> GLM-4.7 is Z.ai’s latest flagship model, featuring upgrades in two key areas: enhanced programming capabilities and more stable multi-step reasoning/execution. It demonstrates significant improvements in executing complex agent tasks while...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-4.7` |
| **Fenêtre de contexte** | 202K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.390 / 1M tokens |
| **Prix complétion** | $1.75 / 1M tokens |
| **Cache read** | $0.195 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-22 |
| **HuggingFace ID** | [`zai-org/GLM-4.7`](https://huggingface.co/zai-org/GLM-4.7) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `z-ai/glm-4.7-flash`

**Z.ai: GLM 4.7 Flash**

> As a 30B-class SOTA model, GLM-4.7-Flash offers a new option that balances performance and efficiency. It is further optimized for agentic coding use cases, strengthening coding capabilities, long-horizon task planning,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-4.7-flash` |
| **Fenêtre de contexte** | 202K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.060 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Cache read** | $0.010 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-01-19 |
| **HuggingFace ID** | [`zai-org/GLM-4.7-Flash`](https://huggingface.co/zai-org/GLM-4.7-Flash) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `z-ai/glm-5`

**Z.ai: GLM 5**

> GLM-5 is Z.ai’s flagship open-source foundation model engineered for complex systems design and long-horizon agent workflows. Built for expert developers, it delivers production-grade performance on large-scale programming tasks, rivaling leading...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-5` |
| **Fenêtre de contexte** | 80K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.720 / 1M tokens |
| **Prix complétion** | $2.30 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-11 |
| **HuggingFace ID** | [`zai-org/GLM-5`](https://huggingface.co/zai-org/GLM-5) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `z-ai/glm-5-turbo`

**Z.ai: GLM 5 Turbo**

> GLM-5 Turbo is a new model from Z.ai designed for fast inference and strong performance in agent-driven environments such as OpenClaw scenarios. It is deeply optimized for real-world agent workflows...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-5-turbo` |
| **Fenêtre de contexte** | 202K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $1.20 / 1M tokens |
| **Prix complétion** | $4.00 / 1M tokens |
| **Cache read** | $0.240 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-15 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `z-ai/glm-5.1`

**Z.ai: GLM 5.1**

> GLM-5.1 delivers a major leap in coding capability, with particularly significant gains in handling long-horizon tasks. Unlike previous models built around minute-level interactions, GLM-5.1 can work independently and continuously on...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-5.1` |
| **Fenêtre de contexte** | 202K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.950 / 1M tokens |
| **Prix complétion** | $3.15 / 1M tokens |
| **Cache read** | $0.475 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-04-07 |
| **HuggingFace ID** | [`zai-org/GLM-5.1`](https://huggingface.co/zai-org/GLM-5.1) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `z-ai/glm-5v-turbo`

**Z.ai: GLM 5V Turbo**

> GLM-5V-Turbo is Z.ai’s first native multimodal agent foundation model, built for vision-based coding and agent-driven tasks. It natively handles image, video, and text inputs, excels at long-horizon planning, complex coding,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `z-ai/glm-5v-turbo` |
| **Fenêtre de contexte** | 202K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $1.20 / 1M tokens |
| **Prix complétion** | $4.00 / 1M tokens |
| **Cache read** | $0.240 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-04-01 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `temperature`, `tool_choice`, `tools`, `top_p`

---


### Nvidia (11 modèles) {#nvidia}

#### `nvidia/llama-3.1-nemotron-70b-instruct`

**NVIDIA: Llama 3.1 Nemotron 70B Instruct**

> NVIDIA's Llama 3.1 Nemotron 70B is a language model designed for generating precise and useful responses. Leveraging [Llama 3.1 70B](/models/meta-llama/llama-3.1-70b-instruct) architecture and Reinforcement Learning from Human Feedback (RLHF), it excels...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nvidia/llama-3.1-nemotron-70b-instruct` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $1.20 / 1M tokens |
| **Prix complétion** | $1.20 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-10-15 |
| **HuggingFace ID** | [`nvidia/Llama-3.1-Nemotron-70B-Instruct-HF`](https://huggingface.co/nvidia/Llama-3.1-Nemotron-70B-Instruct-HF) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `nvidia/llama-3.1-nemotron-ultra-253b-v1`

**NVIDIA: Llama 3.1 Nemotron Ultra 253B v1**

> Llama-3.1-Nemotron-Ultra-253B-v1 is a large language model (LLM) optimized for advanced reasoning, human-interactive chat, retrieval-augmented generation (RAG), and tool-calling tasks. Derived from Meta’s Llama-3.1-405B-Instruct, it has been significantly customized using Neural...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nvidia/llama-3.1-nemotron-ultra-253b-v1` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.600 / 1M tokens |
| **Prix complétion** | $1.80 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-03-31 |
| **Date d'ajout** | 2025-04-08 |
| **HuggingFace ID** | [`nvidia/Llama-3_1-Nemotron-Ultra-253B-v1`](https://huggingface.co/nvidia/Llama-3_1-Nemotron-Ultra-253B-v1) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`, `structured_outputs`...

---

#### `nvidia/llama-3.3-nemotron-super-49b-v1.5`

**NVIDIA: Llama 3.3 Nemotron Super 49B V1.5**

> Llama-3.3-Nemotron-Super-49B-v1.5 is a 49B-parameter, English-centric reasoning/chat model derived from Meta’s Llama-3.3-70B-Instruct with a 128K context. It’s post-trained for agentic workflows (RAG, tool calling) via SFT across math, code, science, and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nvidia/llama-3.3-nemotron-super-49b-v1.5` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-03-31 |
| **Date d'ajout** | 2025-10-10 |
| **HuggingFace ID** | [`nvidia/Llama-3_3-Nemotron-Super-49B-v1_5`](https://huggingface.co/nvidia/Llama-3_3-Nemotron-Super-49B-v1_5) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `nvidia/nemotron-3-nano-30b-a3b`

**NVIDIA: Nemotron 3 Nano 30B A3B**

> NVIDIA Nemotron 3 Nano 30B A3B is a small language MoE model with highest compute efficiency and accuracy for developers to build specialized agentic AI systems. The model is fully...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nvidia/nemotron-3-nano-30b-a3b` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.050 / 1M tokens |
| **Prix complétion** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-14 |
| **HuggingFace ID** | [`nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16`](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `nvidia/nemotron-3-nano-30b-a3b:free`

**NVIDIA: Nemotron 3 Nano 30B A3B (free)**

> NVIDIA Nemotron 3 Nano 30B A3B is a small language MoE model with highest compute efficiency and accuracy for developers to build specialized agentic AI systems. The model is fully...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nvidia/nemotron-3-nano-30b-a3b:free` |
| **Fenêtre de contexte** | 256K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-14 |
| **HuggingFace ID** | [`nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16`](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `seed`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `nvidia/nemotron-3-super-120b-a12b`

**NVIDIA: Nemotron 3 Super**

> NVIDIA Nemotron 3 Super is a 120B-parameter open hybrid MoE model, activating just 12B parameters for maximum compute efficiency and accuracy in complex multi-agent applications. Built on a hybrid Mamba-Transformer...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nvidia/nemotron-3-super-120b-a12b` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.500 / 1M tokens |
| **Cache read** | $0.100 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-11 |
| **HuggingFace ID** | [`nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-FP8`](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-FP8) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `nvidia/nemotron-3-super-120b-a12b:free`

**NVIDIA: Nemotron 3 Super (free)**

> NVIDIA Nemotron 3 Super is a 120B-parameter open hybrid MoE model, activating just 12B parameters for maximum compute efficiency and accuracy in complex multi-agent applications. Built on a hybrid Mamba-Transformer...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nvidia/nemotron-3-super-120b-a12b:free` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 262K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-11 |
| **HuggingFace ID** | [`nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-FP8`](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-FP8) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`, `tool_choice`...

---

#### `nvidia/nemotron-nano-12b-v2-vl`

**NVIDIA: Nemotron Nano 12B 2 VL**

> NVIDIA Nemotron Nano 2 VL is a 12-billion-parameter open multimodal reasoning model designed for video understanding and document intelligence. It introduces a hybrid Transformer-Mamba architecture, combining transformer-level accuracy with Mamba’s...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nvidia/nemotron-nano-12b-v2-vl` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $0.600 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-10-28 |
| **HuggingFace ID** | [`nvidia/NVIDIA-Nemotron-Nano-12B-v2-VL-BF16`](https://huggingface.co/nvidia/NVIDIA-Nemotron-Nano-12B-v2-VL-BF16) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `nvidia/nemotron-nano-12b-v2-vl:free`

**NVIDIA: Nemotron Nano 12B 2 VL (free)**

> NVIDIA Nemotron Nano 2 VL is a 12-billion-parameter open multimodal reasoning model designed for video understanding and document intelligence. It introduces a hybrid Transformer-Mamba architecture, combining transformer-level accuracy with Mamba’s...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nvidia/nemotron-nano-12b-v2-vl:free` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-10-28 |
| **HuggingFace ID** | [`nvidia/NVIDIA-Nemotron-Nano-12B-v2-VL-BF16`](https://huggingface.co/nvidia/NVIDIA-Nemotron-Nano-12B-v2-VL-BF16) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `seed`, `temperature`, `tool_choice`, `tools`, `top_p`

---

#### `nvidia/nemotron-nano-9b-v2`

**NVIDIA: Nemotron Nano 9B V2**

> NVIDIA-Nemotron-Nano-9B-v2 is a large language model (LLM) trained from scratch by NVIDIA, and designed as a unified model for both reasoning and non-reasoning tasks. It responds to user queries and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nvidia/nemotron-nano-9b-v2` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.040 / 1M tokens |
| **Prix complétion** | $0.160 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-09-05 |
| **HuggingFace ID** | [`nvidia/NVIDIA-Nemotron-Nano-9B-v2`](https://huggingface.co/nvidia/NVIDIA-Nemotron-Nano-9B-v2) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `nvidia/nemotron-nano-9b-v2:free`

**NVIDIA: Nemotron Nano 9B V2 (free)**

> NVIDIA-Nemotron-Nano-9B-v2 is a large language model (LLM) trained from scratch by NVIDIA, and designed as a unified model for both reasoning and non-reasoning tasks. It responds to user queries and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nvidia/nemotron-nano-9b-v2:free` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-09-05 |
| **HuggingFace ID** | [`nvidia/NVIDIA-Nemotron-Nano-9B-v2`](https://huggingface.co/nvidia/NVIDIA-Nemotron-Nano-9B-v2) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`, `tool_choice`...

---


### Deepseek (11 modèles) {#deepseek}

#### `deepseek/deepseek-chat`

**DeepSeek: DeepSeek V3**

> DeepSeek-V3 is the latest model from the DeepSeek team, building upon the instruction following and coding abilities of the previous versions. Pre-trained on nearly 15 trillion tokens, the reported evaluations...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepseek/deepseek-chat` |
| **Fenêtre de contexte** | 163K tokens |
| **Max tokens en sortie** | 163K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | DeepSeek |
| **Prix prompt** | $0.320 / 1M tokens |
| **Prix complétion** | $0.890 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-07-31 |
| **Date d'ajout** | 2024-12-26 |
| **HuggingFace ID** | [`deepseek-ai/DeepSeek-V3`](https://huggingface.co/deepseek-ai/DeepSeek-V3) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `deepseek/deepseek-chat-v3-0324`

**DeepSeek: DeepSeek V3 0324**

> DeepSeek V3, a 685B-parameter, mixture-of-experts model, is the latest iteration of the flagship chat model family from the DeepSeek team. It succeeds the [DeepSeek V3](/deepseek/deepseek-chat-v3) model and performs really well...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepseek/deepseek-chat-v3-0324` |
| **Fenêtre de contexte** | 163K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | DeepSeek |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $0.770 / 1M tokens |
| **Cache read** | $0.135 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-07-31 |
| **Date d'ajout** | 2025-03-24 |
| **HuggingFace ID** | [`deepseek-ai/DeepSeek-V3-0324`](https://huggingface.co/deepseek-ai/DeepSeek-V3-0324) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `deepseek/deepseek-chat-v3.1`

**DeepSeek: DeepSeek V3.1**

> DeepSeek-V3.1 is a large hybrid reasoning model (671B parameters, 37B active) that supports both thinking and non-thinking modes via prompt templates. It extends the DeepSeek-V3 base with a two-phase long-context...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepseek/deepseek-chat-v3.1` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 7K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | DeepSeek |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.750 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-08-21 |
| **HuggingFace ID** | [`deepseek-ai/DeepSeek-V3.1`](https://huggingface.co/deepseek-ai/DeepSeek-V3.1) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `deepseek/deepseek-v3.1-terminus`

**DeepSeek: DeepSeek V3.1 Terminus**

> DeepSeek-V3.1 Terminus is an update to [DeepSeek V3.1](/deepseek/deepseek-chat-v3.1) that maintains the model's original capabilities while addressing issues reported by users, including language consistency and agent capabilities, further optimizing the model's...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepseek/deepseek-v3.1-terminus` |
| **Fenêtre de contexte** | 163K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | DeepSeek |
| **Prix prompt** | $0.210 / 1M tokens |
| **Prix complétion** | $0.790 / 1M tokens |
| **Cache read** | $0.130 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-09-22 |
| **HuggingFace ID** | [`deepseek-ai/DeepSeek-V3.1-Terminus`](https://huggingface.co/deepseek-ai/DeepSeek-V3.1-Terminus) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `deepseek/deepseek-v3.2`

**DeepSeek: DeepSeek V3.2**

> DeepSeek-V3.2 is a large language model designed to harmonize high computational efficiency with strong reasoning and agentic tool-use performance. It introduces DeepSeek Sparse Attention (DSA), a fine-grained sparse attention mechanism...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepseek/deepseek-v3.2` |
| **Fenêtre de contexte** | 163K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | DeepSeek |
| **Prix prompt** | $0.260 / 1M tokens |
| **Prix complétion** | $0.380 / 1M tokens |
| **Cache read** | $0.130 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-01 |
| **HuggingFace ID** | [`deepseek-ai/DeepSeek-V3.2`](https://huggingface.co/deepseek-ai/DeepSeek-V3.2) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `deepseek/deepseek-v3.2-exp`

**DeepSeek: DeepSeek V3.2 Exp**

> DeepSeek-V3.2-Exp is an experimental large language model released by DeepSeek as an intermediate step between V3.1 and future architectures. It introduces DeepSeek Sparse Attention (DSA), a fine-grained sparse attention mechanism...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepseek/deepseek-v3.2-exp` |
| **Fenêtre de contexte** | 163K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | DeepSeek |
| **Prix prompt** | $0.270 / 1M tokens |
| **Prix complétion** | $0.410 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-07-31 |
| **Date d'ajout** | 2025-09-29 |
| **HuggingFace ID** | [`deepseek-ai/DeepSeek-V3.2-Exp`](https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Exp) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `deepseek/deepseek-v3.2-speciale`

**DeepSeek: DeepSeek V3.2 Speciale**

> DeepSeek-V3.2-Speciale is a high-compute variant of DeepSeek-V3.2 optimized for maximum reasoning and agentic performance. It builds on DeepSeek Sparse Attention (DSA) for efficient long-context processing, then scales post-training reinforcement learning...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepseek/deepseek-v3.2-speciale` |
| **Fenêtre de contexte** | 163K tokens |
| **Max tokens en sortie** | 163K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | DeepSeek |
| **Prix prompt** | $0.400 / 1M tokens |
| **Prix complétion** | $1.20 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-01 |
| **HuggingFace ID** | [`deepseek-ai/DeepSeek-V3.2-Speciale`](https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Speciale) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `deepseek/deepseek-r1`

**DeepSeek: R1**

> DeepSeek R1 is here: Performance on par with [OpenAI o1](/openai/o1), but open-sourced and with fully open reasoning tokens. It's 671B parameters in size, with 37B active in an inference pass....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepseek/deepseek-r1` |
| **Fenêtre de contexte** | 64K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | DeepSeek |
| **Prix prompt** | $0.700 / 1M tokens |
| **Prix complétion** | $2.50 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-07-31 |
| **Date d'ajout** | 2025-01-20 |
| **HuggingFace ID** | [`deepseek-ai/DeepSeek-R1`](https://huggingface.co/deepseek-ai/DeepSeek-R1) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_completion_tokens`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `seed`...

---

#### `deepseek/deepseek-r1-0528`

**DeepSeek: R1 0528**

> May 28th update to the [original DeepSeek R1](/deepseek/deepseek-r1) Performance on par with [OpenAI o1](/openai/o1), but open-sourced and with fully open reasoning tokens. It's 671B parameters in size, with 37B active...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepseek/deepseek-r1-0528` |
| **Fenêtre de contexte** | 163K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | DeepSeek |
| **Prix prompt** | $0.500 / 1M tokens |
| **Prix complétion** | $2.15 / 1M tokens |
| **Cache read** | $0.350 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-05-28 |
| **HuggingFace ID** | [`deepseek-ai/DeepSeek-R1-0528`](https://huggingface.co/deepseek-ai/DeepSeek-R1-0528) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `deepseek/deepseek-r1-distill-llama-70b`

**DeepSeek: R1 Distill Llama 70B**

> DeepSeek R1 Distill Llama 70B is a distilled large language model based on [Llama-3.3-70B-Instruct](/meta-llama/llama-3.3-70b-instruct), using outputs from [DeepSeek R1](/deepseek/deepseek-r1). The model combines advanced distillation techniques to achieve high performance across...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepseek/deepseek-r1-distill-llama-70b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.700 / 1M tokens |
| **Prix complétion** | $0.800 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-07-31 |
| **Date d'ajout** | 2025-01-23 |
| **HuggingFace ID** | [`deepseek-ai/DeepSeek-R1-Distill-Llama-70B`](https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Llama-70B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `deepseek/deepseek-r1-distill-qwen-32b`

**DeepSeek: R1 Distill Qwen 32B**

> DeepSeek R1 Distill Qwen 32B is a distilled large language model based on [Qwen 2.5 32B](https://huggingface.co/Qwen/Qwen2.5-32B), using outputs from [DeepSeek R1](/deepseek/deepseek-r1). It outperforms OpenAI's o1-mini across various benchmarks, achieving new...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepseek/deepseek-r1-distill-qwen-32b` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.290 / 1M tokens |
| **Prix complétion** | $0.290 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-07-31 |
| **Date d'ajout** | 2025-01-29 |
| **HuggingFace ID** | [`deepseek-ai/DeepSeek-R1-Distill-Qwen-32B`](https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-32B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logprobs`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`, `stop`...

---


### X-Ai (10 modèles) {#xai}

#### `x-ai/grok-3`

**xAI: Grok 3**

> Grok 3 is the latest model from xAI. It's their flagship model that excels at enterprise use cases like data extraction, coding, and text summarization. Possesses deep domain knowledge in...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `x-ai/grok-3` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Grok |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Cache read** | $0.750 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-02-28 |
| **Date d'ajout** | 2025-06-10 |

**Paramètres supportés :** `frequency_penalty`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`...

---

#### `x-ai/grok-3-beta`

**xAI: Grok 3 Beta**

> Grok 3 is the latest model from xAI. It's their flagship model that excels at enterprise use cases like data extraction, coding, and text summarization. Possesses deep domain knowledge in...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `x-ai/grok-3-beta` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Grok |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Cache read** | $0.750 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-02-28 |
| **Date d'ajout** | 2025-04-09 |

**Paramètres supportés :** `frequency_penalty`, `logprobs`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `temperature`...

---

#### `x-ai/grok-3-mini`

**xAI: Grok 3 Mini**

> A lightweight model that thinks before responding. Fast, smart, and great for logic-based tasks that do not require deep domain knowledge. The raw thinking traces are accessible.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `x-ai/grok-3-mini` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Grok |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $0.500 / 1M tokens |
| **Cache read** | $0.075 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-02-28 |
| **Date d'ajout** | 2025-06-10 |

**Paramètres supportés :** `include_reasoning`, `logprobs`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`...

---

#### `x-ai/grok-3-mini-beta`

**xAI: Grok 3 Mini Beta**

> Grok 3 Mini is a lightweight, smaller thinking model. Unlike traditional models that generate answers immediately, Grok 3 Mini thinks before responding. It’s ideal for reasoning-heavy tasks that don’t demand...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `x-ai/grok-3-mini-beta` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Grok |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $0.500 / 1M tokens |
| **Cache read** | $0.075 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-02-28 |
| **Date d'ajout** | 2025-04-09 |

**Paramètres supportés :** `include_reasoning`, `logprobs`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `temperature`...

---

#### `x-ai/grok-4`

**xAI: Grok 4**

> Grok 4 is xAI's latest reasoning model with a 256k context window. It supports parallel tool calling, structured outputs, and both image and text inputs. Note that reasoning is not...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `x-ai/grok-4` |
| **Fenêtre de contexte** | 256K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `image`, `text`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Grok |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Cache read** | $0.750 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-07-31 |
| **Date d'ajout** | 2025-07-09 |

**Paramètres supportés :** `include_reasoning`, `logprobs`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`...

---

#### `x-ai/grok-4-fast`

**xAI: Grok 4 Fast**

> Grok 4 Fast is xAI's latest multimodal model with SOTA cost-efficiency and a 2M token context window. It comes in two flavors: non-reasoning and reasoning. Read more about the model...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `x-ai/grok-4-fast` |
| **Fenêtre de contexte** | 2M tokens |
| **Max tokens en sortie** | 30K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Grok |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $0.500 / 1M tokens |
| **Cache read** | $0.050 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-09-30 |
| **Date d'ajout** | 2025-09-19 |

**Paramètres supportés :** `include_reasoning`, `logprobs`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`...

---

#### `x-ai/grok-4.1-fast`

**xAI: Grok 4.1 Fast**

> Grok 4.1 Fast is xAI's best agentic tool calling model that shines in real-world use cases like customer support and deep research. 2M context window. Reasoning can be enabled/disabled using...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `x-ai/grok-4.1-fast` |
| **Fenêtre de contexte** | 2M tokens |
| **Max tokens en sortie** | 30K tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Grok |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $0.500 / 1M tokens |
| **Cache read** | $0.050 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Date d'ajout** | 2025-11-19 |

**Paramètres supportés :** `include_reasoning`, `logprobs`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`...

---

#### `x-ai/grok-4.20`

**xAI: Grok 4.20**

> Grok 4.20 is xAI's newest flagship model with industry-leading speed and agentic tool calling capabilities. It combines the lowest hallucination rate on the market with strict prompt adherance, delivering consistently...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `x-ai/grok-4.20` |
| **Fenêtre de contexte** | 2M tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Grok |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $6.00 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-09-01 |
| **Date d'ajout** | 2026-03-31 |

**Paramètres supportés :** `include_reasoning`, `logprobs`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`...

---

#### `x-ai/grok-4.20-multi-agent`

**xAI: Grok 4.20 Multi-Agent**

> Grok 4.20 Multi-Agent is a variant of xAI’s Grok 4.20 designed for collaborative, agent-based workflows. Multiple agents operate in parallel to conduct deep research, coordinate tool use, and synthesize information...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `x-ai/grok-4.20-multi-agent` |
| **Fenêtre de contexte** | 2M tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Grok |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $6.00 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-09-01 |
| **Date d'ajout** | 2026-03-31 |

**Paramètres supportés :** `include_reasoning`, `logprobs`, `max_tokens`, `reasoning`, `response_format`, `seed`, `structured_outputs`, `temperature`...

---

#### `x-ai/grok-code-fast-1`

**xAI: Grok Code Fast 1**

> Grok Code Fast 1 is a speedy and economical reasoning model that excels at agentic coding. With reasoning traces visible in the response, developers can steer Grok Code for high-quality...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `x-ai/grok-code-fast-1` |
| **Fenêtre de contexte** | 256K tokens |
| **Max tokens en sortie** | 10K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Grok |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $1.50 / 1M tokens |
| **Cache read** | $0.020 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-09-30 |
| **Date d'ajout** | 2025-08-26 |

**Paramètres supportés :** `include_reasoning`, `logprobs`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `structured_outputs`...

---


### Minimax (8 modèles) {#minimax}

#### `minimax/minimax-m1`

**MiniMax: MiniMax M1**

> MiniMax-M1 is a large-scale, open-weight reasoning model designed for extended context and high-efficiency inference. It leverages a hybrid Mixture-of-Experts (MoE) architecture paired with a custom "lightning attention" mechanism, allowing it...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `minimax/minimax-m1` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 40K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.400 / 1M tokens |
| **Prix complétion** | $2.20 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-06-17 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `seed`, `stop`...

---

#### `minimax/minimax-m2`

**MiniMax: MiniMax M2**

> MiniMax-M2 is a compact, high-efficiency large language model optimized for end-to-end coding and agentic workflows. With 10 billion activated parameters (230 billion total), it delivers near-frontier intelligence across general reasoning,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `minimax/minimax-m2` |
| **Fenêtre de contexte** | 196K tokens |
| **Max tokens en sortie** | 196K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.255 / 1M tokens |
| **Prix complétion** | $1.00 / 1M tokens |
| **Cache read** | $0.030 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-10-23 |
| **HuggingFace ID** | [`MiniMaxAI/MiniMax-M2`](https://huggingface.co/MiniMaxAI/MiniMax-M2) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `minimax/minimax-m2-her`

**MiniMax: MiniMax M2-her**

> MiniMax M2-her is a dialogue-first large language model built for immersive roleplay, character-driven chat, and expressive multi-turn conversations. Designed to stay consistent in tone and personality, it supports rich message...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `minimax/minimax-m2-her` |
| **Fenêtre de contexte** | 65K tokens |
| **Max tokens en sortie** | 2K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $1.20 / 1M tokens |
| **Cache read** | $0.030 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-01-23 |

**Paramètres supportés :** `max_tokens`, `temperature`, `top_p`

---

#### `minimax/minimax-m2.1`

**MiniMax: MiniMax M2.1**

> MiniMax-M2.1 is a lightweight, state-of-the-art large language model optimized for coding, agentic workflows, and modern application development. With only 10 billion activated parameters, it delivers a major jump in real-world...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `minimax/minimax-m2.1` |
| **Fenêtre de contexte** | 196K tokens |
| **Max tokens en sortie** | 196K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.290 / 1M tokens |
| **Prix complétion** | $0.950 / 1M tokens |
| **Cache read** | $0.030 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-23 |
| **HuggingFace ID** | [`MiniMaxAI/MiniMax-M2.1`](https://huggingface.co/MiniMaxAI/MiniMax-M2.1) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `minimax/minimax-m2.5`

**MiniMax: MiniMax M2.5**

> MiniMax-M2.5 is a SOTA large language model designed for real-world productivity. Trained in a diverse range of complex real-world digital working environments, M2.5 builds upon the coding expertise of M2.1...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `minimax/minimax-m2.5` |
| **Fenêtre de contexte** | 196K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.118 / 1M tokens |
| **Prix complétion** | $0.990 / 1M tokens |
| **Cache read** | $0.059 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-12 |
| **HuggingFace ID** | [`MiniMaxAI/MiniMax-M2.5`](https://huggingface.co/MiniMaxAI/MiniMax-M2.5) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `parallel_tool_calls`, `presence_penalty`...

---

#### `minimax/minimax-m2.5:free`

**MiniMax: MiniMax M2.5 (free)**

> MiniMax-M2.5 is a SOTA large language model designed for real-world productivity. Trained in a diverse range of complex real-world digital working environments, M2.5 builds upon the coding expertise of M2.1...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `minimax/minimax-m2.5:free` |
| **Fenêtre de contexte** | 196K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Oui |
| **Date d'ajout** | 2026-02-12 |
| **HuggingFace ID** | [`MiniMaxAI/MiniMax-M2.5`](https://huggingface.co/MiniMaxAI/MiniMax-M2.5) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `seed`, `stop`, `temperature`, `tools`

---

#### `minimax/minimax-m2.7`

**MiniMax: MiniMax M2.7**

> MiniMax-M2.7 is a next-generation large language model designed for autonomous, real-world productivity and continuous improvement. Built to actively participate in its own evolution, M2.7 integrates advanced agentic capabilities through multi-agent...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `minimax/minimax-m2.7` |
| **Fenêtre de contexte** | 196K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $1.20 / 1M tokens |
| **Cache read** | $0.059 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-18 |
| **HuggingFace ID** | [`MiniMaxAI/MiniMax-M2.7`](https://huggingface.co/MiniMaxAI/MiniMax-M2.7) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`...

---

#### `minimax/minimax-01`

**MiniMax: MiniMax-01**

> MiniMax-01 is a combines MiniMax-Text-01 for text generation and MiniMax-VL-01 for image understanding. It has 456 billion parameters, with 45.9 billion parameters activated per inference, and can handle a context...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `minimax/minimax-01` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 1M tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $1.10 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-03-31 |
| **Date d'ajout** | 2025-01-15 |
| **HuggingFace ID** | [`MiniMaxAI/MiniMax-Text-01`](https://huggingface.co/MiniMaxAI/MiniMax-Text-01) |

**Paramètres supportés :** `max_tokens`, `temperature`, `top_p`

---


### Arcee-Ai (7 modèles) {#arceeai}

#### `arcee-ai/coder-large`

**Arcee AI: Coder Large**

> Coder‑Large is a 32 B‑parameter offspring of Qwen 2.5‑Instruct that has been further trained on permissively‑licensed GitHub, CodeSearchNet and synthetic bug‑fix corpora. It supports a 32k context window, enabling multi‑file...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `arcee-ai/coder-large` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.500 / 1M tokens |
| **Prix complétion** | $0.800 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-05-05 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `stop`, `temperature`...

---

#### `arcee-ai/maestro-reasoning`

**Arcee AI: Maestro Reasoning**

> Maestro Reasoning is Arcee's flagship analysis model: a 32 B‑parameter derivative of Qwen 2.5‑32 B tuned with DPO and chain‑of‑thought RL for step‑by‑step logic. Compared to the earlier 7 B...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `arcee-ai/maestro-reasoning` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.900 / 1M tokens |
| **Prix complétion** | $3.30 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-05-05 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `stop`, `temperature`...

---

#### `arcee-ai/spotlight`

**Arcee AI: Spotlight**

> Spotlight is a 7‑billion‑parameter vision‑language model derived from Qwen 2.5‑VL and fine‑tuned by Arcee AI for tight image‑text grounding tasks. It offers a 32 k‑token context window, enabling rich multimodal...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `arcee-ai/spotlight` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.180 / 1M tokens |
| **Prix complétion** | $0.180 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-05-05 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `stop`, `temperature`...

---

#### `arcee-ai/trinity-large-preview:free`

**Arcee AI: Trinity Large Preview (free)**

> Trinity-Large-Preview is a frontier-scale open-weight language model from Arcee, built as a 400B-parameter sparse Mixture-of-Experts with 13B active parameters per token using 4-of-256 expert routing. It excels in creative writing,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `arcee-ai/trinity-large-preview:free` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-01-27 |
| **Expiration** | 2026-04-22 |
| **HuggingFace ID** | [`arcee-ai/Trinity-Large-Preview`](https://huggingface.co/arcee-ai/Trinity-Large-Preview) |

**Paramètres supportés :** `max_tokens`, `response_format`, `structured_outputs`, `temperature`, `tools`, `top_k`, `top_p`

---

#### `arcee-ai/trinity-large-thinking`

**Arcee AI: Trinity Large Thinking**

> Trinity Large Thinking is a powerful open source reasoning model from the team at Arcee AI. It shows strong performance in PinchBench, agentic workloads, and reasoning tasks. Launch video: https://youtu.be/Gc82AXLa0Rg?si=4RLn6WBz33qT--B7

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `arcee-ai/trinity-large-thinking` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 262K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.220 / 1M tokens |
| **Prix complétion** | $0.850 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-04-01 |
| **HuggingFace ID** | [`arcee-ai/Trinity-Large-Thinking`](https://huggingface.co/arcee-ai/Trinity-Large-Thinking) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `arcee-ai/trinity-mini`

**Arcee AI: Trinity Mini**

> Trinity Mini is a 26B-parameter (3B active) sparse mixture-of-experts language model featuring 128 experts with 8 active per token. Engineered for efficient reasoning over long contexts (131k) with robust function...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `arcee-ai/trinity-mini` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.045 / 1M tokens |
| **Prix complétion** | $0.150 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-01 |
| **HuggingFace ID** | [`arcee-ai/Trinity-Mini`](https://huggingface.co/arcee-ai/Trinity-Mini) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`, `tool_choice`...

---

#### `arcee-ai/virtuoso-large`

**Arcee AI: Virtuoso Large**

> Virtuoso‑Large is Arcee's top‑tier general‑purpose LLM at 72 B parameters, tuned to tackle cross‑domain reasoning, creative writing and enterprise QA. Unlike many 70 B peers, it retains the 128 k...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `arcee-ai/virtuoso-large` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 64K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.750 / 1M tokens |
| **Prix complétion** | $1.20 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-05-05 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `stop`, `temperature`...

---


### Nousresearch (6 modèles) {#nousresearch}

#### `nousresearch/hermes-3-llama-3.1-405b`

**Nous: Hermes 3 405B Instruct**

> Hermes 3 is a generalist language model with many improvements over Hermes 2, including advanced agentic capabilities, much better roleplaying, reasoning, multi-turn conversation, long context coherence, and improvements across the...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nousresearch/hermes-3-llama-3.1-405b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $1.00 / 1M tokens |
| **Prix complétion** | $1.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-08-16 |
| **HuggingFace ID** | [`NousResearch/Hermes-3-Llama-3.1-405B`](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-405B) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `nousresearch/hermes-3-llama-3.1-405b:free`

**Nous: Hermes 3 405B Instruct (free)**

> Hermes 3 is a generalist language model with many improvements over Hermes 2, including advanced agentic capabilities, much better roleplaying, reasoning, multi-turn conversation, long context coherence, and improvements across the...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nousresearch/hermes-3-llama-3.1-405b:free` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-08-16 |
| **HuggingFace ID** | [`NousResearch/Hermes-3-Llama-3.1-405B`](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-405B) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `stop`, `temperature`, `top_k`, `top_p`

---

#### `nousresearch/hermes-3-llama-3.1-70b`

**Nous: Hermes 3 70B Instruct**

> Hermes 3 is a generalist language model with many improvements over [Hermes 2](/models/nousresearch/nous-hermes-2-mistral-7b-dpo), including advanced agentic capabilities, much better roleplaying, reasoning, multi-turn conversation, long context coherence, and improvements across the...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nousresearch/hermes-3-llama-3.1-70b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $0.300 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-08-18 |
| **HuggingFace ID** | [`NousResearch/Hermes-3-Llama-3.1-70B`](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `nousresearch/hermes-4-405b`

**Nous: Hermes 4 405B**

> Hermes 4 is a large-scale reasoning model built on Meta-Llama-3.1-405B and released by Nous Research. It introduces a hybrid reasoning mode, where the model can choose to deliberate internally with...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nousresearch/hermes-4-405b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $1.00 / 1M tokens |
| **Prix complétion** | $3.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-08-26 |
| **HuggingFace ID** | [`NousResearch/Hermes-4-405B`](https://huggingface.co/NousResearch/Hermes-4-405B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`, `temperature`...

---

#### `nousresearch/hermes-4-70b`

**Nous: Hermes 4 70B**

> Hermes 4 70B is a hybrid reasoning model from Nous Research, built on Meta-Llama-3.1-70B. It introduces the same hybrid mode as the larger 405B release, allowing the model to either...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nousresearch/hermes-4-70b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.130 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-08-26 |
| **HuggingFace ID** | [`NousResearch/Hermes-4-70B`](https://huggingface.co/NousResearch/Hermes-4-70B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`, `temperature`...

---

#### `nousresearch/hermes-2-pro-llama-3-8b`

**NousResearch: Hermes 2 Pro - Llama-3 8B**

> Hermes 2 Pro is an upgraded, retrained version of Nous Hermes 2, consisting of an updated and cleaned version of the OpenHermes 2.5 Dataset, as well as a newly introduced...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nousresearch/hermes-2-pro-llama-3-8b` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.140 / 1M tokens |
| **Prix complétion** | $0.140 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-05-27 |
| **HuggingFace ID** | [`NousResearch/Hermes-2-Pro-Llama-3-8B`](https://huggingface.co/NousResearch/Hermes-2-Pro-Llama-3-8B) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`...

---


### Amazon (5 modèles) {#amazon}

#### `amazon/nova-2-lite-v1`

**Amazon: Nova 2 Lite**

> Nova 2 Lite is a fast, cost-effective reasoning model for everyday workloads that can process text, images, and videos to generate text. Nova 2 Lite demonstrates standout capabilities in processing...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `amazon/nova-2-lite-v1` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image`, `video`, `file` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Nova |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $2.50 / 1M tokens |
| **Modération** | Oui |
| **Date d'ajout** | 2025-12-02 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `stop`, `temperature`, `tool_choice`, `tools`, `top_k`...

---

#### `amazon/nova-lite-v1`

**Amazon: Nova Lite 1.0**

> Amazon Nova Lite 1.0 is a very low-cost multimodal model from Amazon that focused on fast processing of image, video, and text inputs to generate text output. Amazon Nova Lite...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `amazon/nova-lite-v1` |
| **Fenêtre de contexte** | 300K tokens |
| **Max tokens en sortie** | 5K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Nova |
| **Prix prompt** | $0.060 / 1M tokens |
| **Prix complétion** | $0.240 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-10-31 |
| **Date d'ajout** | 2024-12-05 |

**Paramètres supportés :** `max_tokens`, `stop`, `temperature`, `tools`, `top_k`, `top_p`

---

#### `amazon/nova-micro-v1`

**Amazon: Nova Micro 1.0**

> Amazon Nova Micro 1.0 is a text-only model that delivers the lowest latency responses in the Amazon Nova family of models at a very low cost. With a context length...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `amazon/nova-micro-v1` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 5K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Nova |
| **Prix prompt** | $0.035 / 1M tokens |
| **Prix complétion** | $0.140 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-10-31 |
| **Date d'ajout** | 2024-12-05 |

**Paramètres supportés :** `max_tokens`, `stop`, `temperature`, `tools`, `top_k`, `top_p`

---

#### `amazon/nova-premier-v1`

**Amazon: Nova Premier 1.0**

> Amazon Nova Premier is the most capable of Amazon’s multimodal models for complex reasoning tasks and for use as the best teacher for distilling custom models.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `amazon/nova-premier-v1` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Nova |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $12.50 / 1M tokens |
| **Cache read** | $0.625 / 1M tokens |
| **Modération** | Oui |
| **Date d'ajout** | 2025-10-31 |

**Paramètres supportés :** `max_tokens`, `stop`, `temperature`, `tools`, `top_k`, `top_p`

---

#### `amazon/nova-pro-v1`

**Amazon: Nova Pro 1.0**

> Amazon Nova Pro 1.0 is a capable multimodal model from Amazon focused on providing a combination of accuracy, speed, and cost for a wide range of tasks. As of December...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `amazon/nova-pro-v1` |
| **Fenêtre de contexte** | 300K tokens |
| **Max tokens en sortie** | 5K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Nova |
| **Prix prompt** | $0.800 / 1M tokens |
| **Prix complétion** | $3.20 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-10-31 |
| **Date d'ajout** | 2024-12-05 |

**Paramètres supportés :** `max_tokens`, `stop`, `temperature`, `tools`, `top_k`, `top_p`

---


### Perplexity (5 modèles) {#perplexity}

#### `perplexity/sonar`

**Perplexity: Sonar**

> Sonar is lightweight, affordable, fast, and simple to use — now featuring citations and the ability to customize sources. It is designed for companies seeking to integrate lightweight question-and-answer features...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `perplexity/sonar` |
| **Fenêtre de contexte** | 127K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $1.00 / 1M tokens |
| **Prix complétion** | $1.00 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Date d'ajout** | 2025-01-27 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `temperature`, `top_k`, `top_p`, `web_search_options`

---

#### `perplexity/sonar-deep-research`

**Perplexity: Sonar Deep Research**

> Sonar Deep Research is a research-focused model designed for multi-step retrieval, synthesis, and reasoning across complex topics. It autonomously searches, reads, and evaluates sources, refining its approach as it gathers...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `perplexity/sonar-deep-research` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $8.00 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Date d'ajout** | 2025-03-07 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `temperature`, `top_k`, `top_p`...

---

#### `perplexity/sonar-pro`

**Perplexity: Sonar Pro**

> Note: Sonar Pro pricing includes Perplexity search pricing. See [details here](https://docs.perplexity.ai/guides/pricing#detailed-pricing-breakdown-for-sonar-reasoning-pro-and-sonar-pro) For enterprises seeking more advanced capabilities, the Sonar Pro API can handle in-depth, multi-step queries with added extensibility, like...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `perplexity/sonar-pro` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Date d'ajout** | 2025-03-07 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `temperature`, `top_k`, `top_p`, `web_search_options`

---

#### `perplexity/sonar-pro-search`

**Perplexity: Sonar Pro Search**

> Exclusively available on the OpenRouter API, Sonar Pro's new Pro Search mode is Perplexity's most advanced agentic search system. It is designed for deeper reasoning and analysis. Pricing is based...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `perplexity/sonar-pro-search` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $15.00 / 1M tokens |
| **Web search** | $0.0180 / requête |
| **Modération** | Non |
| **Date d'ajout** | 2025-10-30 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `structured_outputs`, `temperature`, `top_k`...

---

#### `perplexity/sonar-reasoning-pro`

**Perplexity: Sonar Reasoning Pro**

> Note: Sonar Pro pricing includes Perplexity search pricing. See [details here](https://docs.perplexity.ai/guides/pricing#detailed-pricing-breakdown-for-sonar-reasoning-pro-and-sonar-pro) Sonar Reasoning Pro is a premier reasoning model powered by DeepSeek R1 with Chain of Thought (CoT). Designed for...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `perplexity/sonar-reasoning-pro` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $8.00 / 1M tokens |
| **Web search** | $0.0050 / requête |
| **Modération** | Non |
| **Date d'ajout** | 2025-03-07 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `temperature`, `top_k`, `top_p`...

---


### Baidu (5 modèles) {#baidu}

#### `baidu/ernie-4.5-21b-a3b`

**Baidu: ERNIE 4.5 21B A3B**

> A sophisticated text-based Mixture-of-Experts (MoE) model featuring 21B total parameters with 3B activated per token, delivering exceptional multimodal understanding and generation through heterogeneous MoE structures and modality-isolated routing. Supporting an...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `baidu/ernie-4.5-21b-a3b` |
| **Fenêtre de contexte** | 120K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.070 / 1M tokens |
| **Prix complétion** | $0.280 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-08-12 |
| **HuggingFace ID** | [`baidu/ERNIE-4.5-21B-A3B-PT`](https://huggingface.co/baidu/ERNIE-4.5-21B-A3B-PT) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `stop`, `temperature`, `tool_choice`...

---

#### `baidu/ernie-4.5-21b-a3b-thinking`

**Baidu: ERNIE 4.5 21B A3B Thinking**

> ERNIE-4.5-21B-A3B-Thinking is Baidu's upgraded lightweight MoE model, refined to boost reasoning depth and quality for top-tier performance in logical puzzles, math, science, coding, text generation, and expert-level academic benchmarks.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `baidu/ernie-4.5-21b-a3b-thinking` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.070 / 1M tokens |
| **Prix complétion** | $0.280 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-10-09 |
| **HuggingFace ID** | [`baidu/ERNIE-4.5-21B-A3B-Thinking`](https://huggingface.co/baidu/ERNIE-4.5-21B-A3B-Thinking) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `seed`, `stop`...

---

#### `baidu/ernie-4.5-300b-a47b`

**Baidu: ERNIE 4.5 300B A47B **

> ERNIE-4.5-300B-A47B is a 300B parameter Mixture-of-Experts (MoE) language model developed by Baidu as part of the ERNIE 4.5 series. It activates 47B parameters per token and supports text generation in...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `baidu/ernie-4.5-300b-a47b` |
| **Fenêtre de contexte** | 123K tokens |
| **Max tokens en sortie** | 12K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.280 / 1M tokens |
| **Prix complétion** | $1.10 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-06-30 |
| **HuggingFace ID** | [`baidu/ERNIE-4.5-300B-A47B-PT`](https://huggingface.co/baidu/ERNIE-4.5-300B-A47B-PT) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`...

---

#### `baidu/ernie-4.5-vl-28b-a3b`

**Baidu: ERNIE 4.5 VL 28B A3B**

> A powerful multimodal Mixture-of-Experts chat model featuring 28B total parameters with 3B activated per token, delivering exceptional text and vision understanding through its innovative heterogeneous MoE structure with modality-isolated routing....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `baidu/ernie-4.5-vl-28b-a3b` |
| **Fenêtre de contexte** | 30K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.140 / 1M tokens |
| **Prix complétion** | $0.560 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-08-12 |
| **HuggingFace ID** | [`baidu/ERNIE-4.5-VL-28B-A3B-PT`](https://huggingface.co/baidu/ERNIE-4.5-VL-28B-A3B-PT) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `seed`, `stop`...

---

#### `baidu/ernie-4.5-vl-424b-a47b`

**Baidu: ERNIE 4.5 VL 424B A47B **

> ERNIE-4.5-VL-424B-A47B is a multimodal Mixture-of-Experts (MoE) model from Baidu’s ERNIE 4.5 series, featuring 424B total parameters with 47B active per token. It is trained jointly on text and image data...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `baidu/ernie-4.5-vl-424b-a47b` |
| **Fenêtre de contexte** | 123K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.420 / 1M tokens |
| **Prix complétion** | $1.25 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-06-30 |
| **HuggingFace ID** | [`baidu/ERNIE-4.5-VL-424B-A47B-PT`](https://huggingface.co/baidu/ERNIE-4.5-VL-424B-A47B-PT) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `seed`, `stop`...

---


### Sao10K (5 modèles) {#sao10k}

#### `sao10k/l3-lunaris-8b`

**Sao10K: Llama 3 8B Lunaris**

> Lunaris 8B is a versatile generalist and roleplaying model based on Llama 3. It's a strategic merge of multiple models, designed to balance creativity with improved logic and general knowledge....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `sao10k/l3-lunaris-8b` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.040 / 1M tokens |
| **Prix complétion** | $0.050 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-08-13 |
| **HuggingFace ID** | [`Sao10K/L3-8B-Lunaris-v1`](https://huggingface.co/Sao10K/L3-8B-Lunaris-v1) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `sao10k/l3.1-70b-hanami-x1`

**Sao10K: Llama 3.1 70B Hanami x1**

> This is [Sao10K](/sao10k)'s experiment over [Euryale v2.2](/sao10k/l3.1-euryale-70b).

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `sao10k/l3.1-70b-hanami-x1` |
| **Fenêtre de contexte** | 16K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $3.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2025-01-08 |
| **HuggingFace ID** | [`Sao10K/L3.1-70B-Hanami-x1`](https://huggingface.co/Sao10K/L3.1-70B-Hanami-x1) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `seed`, `stop`...

---

#### `sao10k/l3.1-euryale-70b`

**Sao10K: Llama 3.1 Euryale 70B v2.2**

> Euryale L3.1 70B v2.2 is a model focused on creative roleplay from [Sao10k](https://ko-fi.com/sao10k). It is the successor of [Euryale L3 70B v2.1](/models/sao10k/l3-euryale-70b).

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `sao10k/l3.1-euryale-70b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.850 / 1M tokens |
| **Prix complétion** | $0.850 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-08-28 |
| **HuggingFace ID** | [`Sao10K/L3.1-70B-Euryale-v2.2`](https://huggingface.co/Sao10K/L3.1-70B-Euryale-v2.2) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---

#### `sao10k/l3.3-euryale-70b`

**Sao10K: Llama 3.3 Euryale 70B**

> Euryale L3.3 70B is a model focused on creative roleplay from [Sao10k](https://ko-fi.com/sao10k). It is the successor of [Euryale L3 70B v2.2](/models/sao10k/l3-euryale-70b).

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `sao10k/l3.3-euryale-70b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $0.650 / 1M tokens |
| **Prix complétion** | $0.750 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-12-18 |
| **HuggingFace ID** | [`Sao10K/L3.3-70B-Euryale-v2.3`](https://huggingface.co/Sao10K/L3.3-70B-Euryale-v2.3) |

**Paramètres supportés :** `frequency_penalty`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `sao10k/l3-euryale-70b`

**Sao10k: Llama 3 Euryale 70B v2.1**

> Euryale 70B v2.1 is a model focused on creative roleplay from [Sao10k](https://ko-fi.com/sao10k). - Better prompt adherence. - Better anatomy / spatial awareness. - Adapts much better to unique and custom...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `sao10k/l3-euryale-70b` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama3 |
| **Prix prompt** | $1.48 / 1M tokens |
| **Prix complétion** | $1.48 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2024-06-18 |
| **HuggingFace ID** | [`Sao10K/L3-70B-Euryale-v2.1`](https://huggingface.co/Sao10K/L3-70B-Euryale-v2.1) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `stop`, `temperature`, `tool_choice`...

---


### Bytedance-Seed (4 modèles) {#bytedanceseed}

#### `bytedance-seed/seed-1.6`

**ByteDance Seed: Seed 1.6**

> Seed 1.6 is a general-purpose model released by the ByteDance Seed team. It incorporates multimodal capabilities and adaptive deep thinking with a 256K context window.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `bytedance-seed/seed-1.6` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.250 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-23 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`...

---

#### `bytedance-seed/seed-1.6-flash`

**ByteDance Seed: Seed 1.6 Flash**

> Seed 1.6 Flash is an ultra-fast multimodal deep thinking model by ByteDance Seed, supporting both text and visual understanding. It features a 256k context window and can generate outputs of...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `bytedance-seed/seed-1.6-flash` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.075 / 1M tokens |
| **Prix complétion** | $0.300 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-23 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`...

---

#### `bytedance-seed/seed-2.0-lite`

**ByteDance Seed: Seed-2.0-Lite**

> Seed-2.0-Lite is a versatile, cost‑efficient enterprise workhorse that delivers strong multimodal and agent capabilities while offering noticeably lower latency, making it a practical default choice for most production workloads across...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `bytedance-seed/seed-2.0-lite` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text`, `image`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.250 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-10 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`...

---

#### `bytedance-seed/seed-2.0-mini`

**ByteDance Seed: Seed-2.0-Mini**

> Seed-2.0-mini targets latency-sensitive, high-concurrency, and cost-sensitive scenarios, emphasizing fast response and flexible inference deployment. It delivers performance comparable to ByteDance-Seed-1.6, supports 256k context, four reasoning effort modes (minimal/low/medium/high), multimodal understanding,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `bytedance-seed/seed-2.0-mini` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text`, `image`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-26 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`...

---


### Aion-Labs (4 modèles) {#aionlabs}

#### `aion-labs/aion-1.0`

**AionLabs: Aion-1.0**

> Aion-1.0 is a multi-model system designed for high performance across various tasks, including reasoning and coding. It is built on DeepSeek-R1, augmented with additional models and techniques such as Tree...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `aion-labs/aion-1.0` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $4.00 / 1M tokens |
| **Prix complétion** | $8.00 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-02-04 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `temperature`, `top_p`

---

#### `aion-labs/aion-1.0-mini`

**AionLabs: Aion-1.0-Mini**

> Aion-1.0-Mini 32B parameter model is a distilled version of the DeepSeek-R1 model, designed for strong performance in reasoning domains such as mathematics, coding, and logic. It is a modified variant...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `aion-labs/aion-1.0-mini` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.700 / 1M tokens |
| **Prix complétion** | $1.40 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-02-04 |
| **HuggingFace ID** | [`FuseAI/FuseO1-DeepSeekR1-QwQ-SkyT1-32B-Preview`](https://huggingface.co/FuseAI/FuseO1-DeepSeekR1-QwQ-SkyT1-32B-Preview) |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `temperature`, `top_p`

---

#### `aion-labs/aion-2.0`

**AionLabs: Aion-2.0**

> Aion-2.0 is a variant of DeepSeek V3.2 optimized for immersive roleplaying and storytelling. It is particularly strong at introducing tension, crises, and conflict into stories, making narratives feel more engaging....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `aion-labs/aion-2.0` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.800 / 1M tokens |
| **Prix complétion** | $1.60 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-23 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `temperature`, `top_p`

---

#### `aion-labs/aion-rp-llama-3.1-8b`

**AionLabs: Aion-RP 1.0 (8B)**

> Aion-RP-Llama-3.1-8B ranks the highest in the character evaluation portion of the RPBench-Auto benchmark, a roleplaying-specific variant of Arena-Hard-Auto, where LLMs evaluate each other’s responses. It is a fine-tuned base model...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `aion-labs/aion-rp-llama-3.1-8b` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.800 / 1M tokens |
| **Prix complétion** | $1.60 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2025-02-04 |

**Paramètres supportés :** `max_tokens`, `temperature`, `top_p`

---


### Moonshotai (4 modèles) {#moonshotai}

#### `moonshotai/kimi-k2`

**MoonshotAI: Kimi K2 0711**

> Kimi K2 Instruct is a large-scale Mixture-of-Experts (MoE) language model developed by Moonshot AI, featuring 1 trillion total parameters with 32 billion active per forward pass. It is optimized for...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `moonshotai/kimi-k2` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.570 / 1M tokens |
| **Prix complétion** | $2.30 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-12-31 |
| **Date d'ajout** | 2025-07-11 |
| **HuggingFace ID** | [`moonshotai/Kimi-K2-Instruct`](https://huggingface.co/moonshotai/Kimi-K2-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `stop`, `temperature`, `tool_choice`...

---

#### `moonshotai/kimi-k2-0905`

**MoonshotAI: Kimi K2 0905**

> Kimi K2 0905 is the September update of [Kimi K2 0711](moonshotai/kimi-k2). It is a large-scale Mixture-of-Experts (MoE) language model developed by Moonshot AI, featuring 1 trillion total parameters with 32...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `moonshotai/kimi-k2-0905` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 262K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.400 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-12-31 |
| **Date d'ajout** | 2025-09-04 |
| **HuggingFace ID** | [`moonshotai/Kimi-K2-Instruct-0905`](https://huggingface.co/moonshotai/Kimi-K2-Instruct-0905) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `moonshotai/kimi-k2-thinking`

**MoonshotAI: Kimi K2 Thinking**

> Kimi K2 Thinking is Moonshot AI’s most advanced open reasoning model to date, extending the K2 series into agentic, long-horizon reasoning. Built on the trillion-parameter Mixture-of-Experts (MoE) architecture introduced in...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `moonshotai/kimi-k2-thinking` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.600 / 1M tokens |
| **Prix complétion** | $2.50 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-11-06 |
| **HuggingFace ID** | [`moonshotai/Kimi-K2-Thinking`](https://huggingface.co/moonshotai/Kimi-K2-Thinking) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `moonshotai/kimi-k2.5`

**MoonshotAI: Kimi K2.5**

> Kimi K2.5 is Moonshot AI's native multimodal model, delivering state-of-the-art visual coding capability and a self-directed agent swarm paradigm. Built on Kimi K2 with continued pretraining over approximately 15T mixed...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `moonshotai/kimi-k2.5` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.383 / 1M tokens |
| **Prix complétion** | $1.72 / 1M tokens |
| **Cache read** | $0.191 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-01-27 |
| **HuggingFace ID** | [`moonshotai/Kimi-K2.5`](https://huggingface.co/moonshotai/Kimi-K2.5) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `parallel_tool_calls`, `presence_penalty`...

---


### Thedrummer (4 modèles) {#thedrummer}

#### `thedrummer/cydonia-24b-v4.1`

**TheDrummer: Cydonia 24B V4.1**

> Uncensored and creative writing model based on Mistral Small 3.2 24B with good recall, prompt adherence, and intelligence.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `thedrummer/cydonia-24b-v4.1` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $0.500 / 1M tokens |
| **Cache read** | $0.150 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-04-30 |
| **Date d'ajout** | 2025-09-27 |
| **HuggingFace ID** | [`thedrummer/cydonia-24b-v4.1`](https://huggingface.co/thedrummer/cydonia-24b-v4.1) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `stop`, `temperature`...

---

#### `thedrummer/rocinante-12b`

**TheDrummer: Rocinante 12B**

> Rocinante 12B is designed for engaging storytelling and rich prose. Early testers have reported: - Expanded vocabulary with unique and expressive word choices - Enhanced creativity for vivid narratives -...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `thedrummer/rocinante-12b` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $0.170 / 1M tokens |
| **Prix complétion** | $0.430 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-04-30 |
| **Date d'ajout** | 2024-09-30 |
| **HuggingFace ID** | [`TheDrummer/Rocinante-12B-v1.1`](https://huggingface.co/TheDrummer/Rocinante-12B-v1.1) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`...

---

#### `thedrummer/skyfall-36b-v2`

**TheDrummer: Skyfall 36B V2**

> Skyfall 36B v2 is an enhanced iteration of Mistral Small 2501, specifically fine-tuned for improved creativity, nuanced writing, role-playing, and coherent storytelling.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `thedrummer/skyfall-36b-v2` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.550 / 1M tokens |
| **Prix complétion** | $0.800 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-03-10 |
| **HuggingFace ID** | [`TheDrummer/Skyfall-36B-v2`](https://huggingface.co/TheDrummer/Skyfall-36B-v2) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `stop`, `temperature`...

---

#### `thedrummer/unslopnemo-12b`

**TheDrummer: UnslopNemo 12B**

> UnslopNemo v4.1 is the latest addition from the creator of Rocinante, designed for adventure writing and role-play scenarios.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `thedrummer/unslopnemo-12b` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.400 / 1M tokens |
| **Prix complétion** | $0.400 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-04-30 |
| **Date d'ajout** | 2024-11-08 |
| **HuggingFace ID** | [`TheDrummer/UnslopNemo-12B-v4.1`](https://huggingface.co/TheDrummer/UnslopNemo-12B-v4.1) |

**Paramètres supportés :** `frequency_penalty`, `logprobs`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---


### Cohere (4 modèles) {#cohere}

#### `cohere/command-a`

**Cohere: Command A**

> Command A is an open-weights 111B parameter model with a 256k context window focused on delivering great performance across agentic, multilingual, and coding use cases. Compared to other leading proprietary...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `cohere/command-a` |
| **Fenêtre de contexte** | 256K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-03-13 |
| **HuggingFace ID** | [`CohereForAI/c4ai-command-a-03-2025`](https://huggingface.co/CohereForAI/c4ai-command-a-03-2025) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `cohere/command-r-08-2024`

**Cohere: Command R (08-2024)**

> command-r-08-2024 is an update of the [Command R](/models/cohere/command-r) with improved performance for multilingual retrieval-augmented generation (RAG) and tool use. More broadly, it is better at math, code and reasoning and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `cohere/command-r-08-2024` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Cohere |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.600 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-03-31 |
| **Date d'ajout** | 2024-08-30 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `cohere/command-r-plus-08-2024`

**Cohere: Command R+ (08-2024)**

> command-r-plus-08-2024 is an update of the [Command R+](/models/cohere/command-r-plus) with roughly 50% higher throughput and 25% lower latencies as compared to the previous Command R+ version, while keeping the hardware footprint...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `cohere/command-r-plus-08-2024` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Cohere |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-03-31 |
| **Date d'ajout** | 2024-08-30 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---

#### `cohere/command-r7b-12-2024`

**Cohere: Command R7B (12-2024)**

> Command R7B (12-2024) is a small, fast update of the Command R+ model, delivered in December 2024. It excels at RAG, tool use, agents, and similar tasks requiring complex reasoning...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `cohere/command-r7b-12-2024` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Cohere |
| **Prix prompt** | $0.037 / 1M tokens |
| **Prix complétion** | $0.150 / 1M tokens |
| **Modération** | Oui |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2024-12-14 |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `seed`, `stop`, `structured_outputs`, `temperature`...

---


### Xiaomi (3 modèles) {#xiaomi}

#### `xiaomi/mimo-v2-flash`

**Xiaomi: MiMo-V2-Flash**

> MiMo-V2-Flash is an open-source foundation language model developed by Xiaomi. It is a Mixture-of-Experts model with 309B total parameters and 15B active parameters, adopting hybrid attention architecture. MiMo-V2-Flash supports a...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `xiaomi/mimo-v2-flash` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.090 / 1M tokens |
| **Prix complétion** | $0.290 / 1M tokens |
| **Cache read** | $0.045 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-14 |
| **HuggingFace ID** | [`XiaomiMiMo/MiMo-V2-Flash`](https://huggingface.co/XiaomiMiMo/MiMo-V2-Flash) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---

#### `xiaomi/mimo-v2-omni`

**Xiaomi: MiMo-V2-Omni**

> MiMo-V2-Omni is a frontier omni-modal model that natively processes image, video, and audio inputs within a unified architecture. It combines strong multimodal perception with agentic capability - visual grounding, multi-step...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `xiaomi/mimo-v2-omni` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text`, `audio`, `image`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.400 / 1M tokens |
| **Prix complétion** | $2.00 / 1M tokens |
| **Cache read** | $0.080 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-18 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`, `stop`, `temperature`...

---

#### `xiaomi/mimo-v2-pro`

**Xiaomi: MiMo-V2-Pro**

> MiMo-V2-Pro is Xiaomi's flagship foundation model, featuring over 1T total parameters and a 1M context length, deeply optimized for agentic scenarios. It is highly adaptable to general agent frameworks like...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `xiaomi/mimo-v2-pro` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $1.00 / 1M tokens |
| **Prix complétion** | $3.00 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-18 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `response_format`, `stop`, `temperature`...

---


### Inception (3 modèles) {#inception}

#### `inception/mercury`

**Inception: Mercury**

> Mercury is the first diffusion large language model (dLLM). Applying a breakthrough discrete diffusion approach, the model runs 5-10x faster than even speed optimized models like GPT-4.1 Nano and Claude...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `inception/mercury` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.250 / 1M tokens |
| **Prix complétion** | $0.750 / 1M tokens |
| **Cache read** | $0.025 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-06-26 |
| **Expiration** | 2026-04-15 |

**Paramètres supportés :** `max_tokens`, `response_format`, `stop`, `structured_outputs`, `temperature`, `tool_choice`, `tools`

---

#### `inception/mercury-2`

**Inception: Mercury 2**

> Mercury 2 is an extremely fast reasoning LLM, and the first reasoning diffusion LLM (dLLM). Instead of generating tokens sequentially, Mercury 2 produces and refines multiple tokens in parallel, achieving...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `inception/mercury-2` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 50K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.250 / 1M tokens |
| **Prix complétion** | $0.750 / 1M tokens |
| **Cache read** | $0.025 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-04 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `stop`, `structured_outputs`, `temperature`, `tool_choice`...

---

#### `inception/mercury-coder`

**Inception: Mercury Coder**

> Mercury Coder is the first diffusion large language model (dLLM). Applying a breakthrough discrete diffusion approach, the model runs 5-10x faster than even speed optimized models like Claude 3.5 Haiku...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `inception/mercury-coder` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 32K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.250 / 1M tokens |
| **Prix complétion** | $0.750 / 1M tokens |
| **Cache read** | $0.025 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-04-30 |
| **Expiration** | 2026-04-15 |

**Paramètres supportés :** `max_tokens`, `response_format`, `stop`, `structured_outputs`, `temperature`, `tool_choice`, `tools`

---


### Liquid (3 modèles) {#liquid}

#### `liquid/lfm-2-24b-a2b`

**LiquidAI: LFM2-24B-A2B**

> LFM2-24B-A2B is the largest model in the LFM2 family of hybrid architectures designed for efficient on-device deployment. Built as a 24B parameter Mixture-of-Experts model with only 2B active parameters per...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `liquid/lfm-2-24b-a2b` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.030 / 1M tokens |
| **Prix complétion** | $0.120 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-25 |
| **HuggingFace ID** | [`LiquidAI/LFM2-24B-A2B`](https://huggingface.co/LiquidAI/LFM2-24B-A2B) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `stop`, `temperature`...

---

#### `liquid/lfm-2.5-1.2b-instruct:free`

**LiquidAI: LFM2.5-1.2B-Instruct (free)**

> LFM2.5-1.2B-Instruct is a compact, high-performance instruction-tuned model built for fast on-device AI. It delivers strong chat quality in a 1.2B parameter footprint, with efficient edge inference and broad runtime support.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `liquid/lfm-2.5-1.2b-instruct:free` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-01-20 |
| **HuggingFace ID** | [`LiquidAI/LFM2.5-1.2B-Instruct`](https://huggingface.co/LiquidAI/LFM2.5-1.2B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `seed`, `stop`, `temperature`...

---

#### `liquid/lfm-2.5-1.2b-thinking:free`

**LiquidAI: LFM2.5-1.2B-Thinking (free)**

> LFM2.5-1.2B-Thinking is a lightweight reasoning-focused model optimized for agentic tasks, data extraction, and RAG—while still running comfortably on edge devices. It supports long context (up to 32K tokens) and is...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `liquid/lfm-2.5-1.2b-thinking:free` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-01-20 |
| **HuggingFace ID** | [`LiquidAI/LFM2.5-1.2B-Thinking`](https://huggingface.co/LiquidAI/LFM2.5-1.2B-Thinking) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`, `seed`...

---


### Openrouter (3 modèles) {#openrouter}

#### `openrouter/auto`

**Auto Router**

> Your prompt will be processed by a meta-model and routed to one of dozens of models (see below), optimizing for the best possible output. To see which model was used,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openrouter/auto` |
| **Fenêtre de contexte** | 2M tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image`, `audio`, `file`, `video` |
| **Modalités sortie** | `text`, `image` |
| **Tokenizer** | Router |
| **Prix prompt** | $-1000000.0000 / 1M tokens |
| **Prix complétion** | $-1000000.0000 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2023-11-08 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `logprobs`, `max_completion_tokens`, `max_tokens`, `min_p`, `presence_penalty`...

---

#### `openrouter/bodybuilder`

**Body Builder (beta)**

> Transform your natural language requests into structured OpenRouter API request objects. Describe what you want to accomplish with AI models, and Body Builder will construct the appropriate API calls. Example:...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openrouter/bodybuilder` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Router |
| **Prix prompt** | $-1000000.0000 / 1M tokens |
| **Prix complétion** | $-1000000.0000 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-05 |

---

#### `openrouter/free`

**Free Models Router**

> The simplest way to get free inference. openrouter/free is a router that selects free models at random from the models available on OpenRouter. The router smartly filters for models that...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `openrouter/free` |
| **Fenêtre de contexte** | 200K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text`, `image` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Router |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-02-01 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---


### Allenai (3 modèles) {#allenai}

#### `allenai/olmo-2-0325-32b-instruct`

**AllenAI: Olmo 2 32B Instruct**

> OLMo-2 32B Instruct is a supervised instruction-finetuned variant of the OLMo-2 32B March 2025 base model. It excels in complex reasoning and instruction-following tasks across diverse benchmarks such as GSM8K,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `allenai/olmo-2-0325-32b-instruct` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.050 / 1M tokens |
| **Prix complétion** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-10-31 |
| **Date d'ajout** | 2025-03-14 |
| **HuggingFace ID** | [`allenai/OLMo-2-0325-32B-Instruct`](https://huggingface.co/allenai/OLMo-2-0325-32B-Instruct) |

---

#### `allenai/olmo-3-32b-think`

**AllenAI: Olmo 3 32B Think**

> Olmo 3 32B Think is a large-scale, 32-billion-parameter model purpose-built for deep reasoning, complex logic chains and advanced instruction-following scenarios. Its capacity enables strong performance on demanding evaluation tasks and...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `allenai/olmo-3-32b-think` |
| **Fenêtre de contexte** | 65K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.500 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-11-21 |
| **HuggingFace ID** | [`allenai/Olmo-3-32B-Think`](https://huggingface.co/allenai/Olmo-3-32B-Think) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---

#### `allenai/olmo-3.1-32b-instruct`

**AllenAI: Olmo 3.1 32B Instruct**

> Olmo 3.1 32B Instruct is a large-scale, 32-billion-parameter instruction-tuned language model engineered for high-performance conversational AI, multi-turn dialogue, and practical instruction following. As part of the Olmo 3.1 family, this...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `allenai/olmo-3.1-32b-instruct` |
| **Fenêtre de contexte** | 65K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $0.600 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-01-06 |
| **HuggingFace ID** | [`allenai/Olmo-3.1-32B-Instruct`](https://huggingface.co/allenai/Olmo-3.1-32B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`, `stop`...

---


### Rekaai (2 modèles) {#rekaai}

#### `rekaai/reka-edge`

**Reka Edge**

> Reka Edge is an extremely efficient 7B multimodal vision-language model that accepts image/video+text inputs and generates text outputs. This model is optimized specifically to deliver industry-leading performance in image understanding,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `rekaai/reka-edge` |
| **Fenêtre de contexte** | 16K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `image`, `text`, `video` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.100 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-20 |
| **HuggingFace ID** | [`RekaAI/reka-edge-2603`](https://huggingface.co/RekaAI/reka-edge-2603) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `seed`, `stop`, `structured_outputs`, `temperature`, `tool_choice`...

---

#### `rekaai/reka-flash-3`

**Reka Flash 3**

> Reka Flash 3 is a general-purpose, instruction-tuned large language model with 21 billion parameters, developed by Reka. It excels at general chat, coding tasks, instruction-following, and function calling. Featuring a...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `rekaai/reka-flash-3` |
| **Fenêtre de contexte** | 65K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-03-12 |
| **HuggingFace ID** | [`RekaAI/reka-flash-3`](https://huggingface.co/RekaAI/reka-flash-3) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `seed`, `stop`, `temperature`...

---


### Relace (2 modèles) {#relace}

#### `relace/relace-apply-3`

**Relace: Relace Apply 3**

> Relace Apply 3 is a specialized code-patching LLM that merges AI-suggested edits straight into your source files. It can apply updates from GPT-4o, Claude, and others into your files at...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `relace/relace-apply-3` |
| **Fenêtre de contexte** | 256K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.850 / 1M tokens |
| **Prix complétion** | $1.25 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-09-26 |

**Paramètres supportés :** `max_tokens`, `seed`, `stop`

---

#### `relace/relace-search`

**Relace: Relace Search**

> The relace-search model uses 4-12 `view_file` and `grep` tools in parallel to explore a codebase and return relevant files to the user request. In contrast to RAG, relace-search performs agentic...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `relace/relace-search` |
| **Fenêtre de contexte** | 256K tokens |
| **Max tokens en sortie** | 128K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $1.00 / 1M tokens |
| **Prix complétion** | $3.00 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-08 |

**Paramètres supportés :** `max_tokens`, `seed`, `stop`, `temperature`, `tool_choice`, `tools`, `top_p`

---


### Morph (2 modèles) {#morph}

#### `morph/morph-v3-fast`

**Morph: Morph V3 Fast**

> Morph's fastest apply model for code edits. ~10,500 tokens/sec with 96% accuracy for rapid code transformations. The model requires the prompt to be in the following format: <instruction>{instruction}</instruction> <code>{initial_code}</code> <update>{edit_snippet}</update>...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `morph/morph-v3-fast` |
| **Fenêtre de contexte** | 81K tokens |
| **Max tokens en sortie** | 38K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.800 / 1M tokens |
| **Prix complétion** | $1.20 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-07-07 |

**Paramètres supportés :** `max_tokens`, `stop`, `temperature`

---

#### `morph/morph-v3-large`

**Morph: Morph V3 Large**

> Morph's high-accuracy apply model for complex code edits. ~4,500 tokens/sec with 98% accuracy for precise code transformations. The model requires the prompt to be in the following format: <instruction>{instruction}</instruction> <code>{initial_code}</code>...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `morph/morph-v3-large` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.900 / 1M tokens |
| **Prix complétion** | $1.90 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-07-07 |

**Paramètres supportés :** `max_tokens`, `stop`, `temperature`

---


### Microsoft (2 modèles) {#microsoft}

#### `microsoft/phi-4`

**Microsoft: Phi 4**

> [Microsoft Research](/microsoft) Phi-4 is designed to perform well in complex reasoning tasks and can operate efficiently in situations with limited memory or where quick responses are needed. At 14 billion...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `microsoft/phi-4` |
| **Fenêtre de contexte** | 16K tokens |
| **Max tokens en sortie** | 16K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.065 / 1M tokens |
| **Prix complétion** | $0.140 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2025-01-10 |
| **HuggingFace ID** | [`microsoft/phi-4`](https://huggingface.co/microsoft/phi-4) |

**Paramètres supportés :** `frequency_penalty`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---

#### `microsoft/wizardlm-2-8x22b`

**WizardLM-2 8x22B**

> WizardLM-2 8x22B is Microsoft AI's most advanced Wizard model. It demonstrates highly competitive performance compared to leading proprietary models, and it consistently outperforms all existing state-of-the-art opensource models. It is...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `microsoft/wizardlm-2-8x22b` |
| **Fenêtre de contexte** | 65K tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Mistral |
| **Prix prompt** | $0.620 / 1M tokens |
| **Prix complétion** | $0.620 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-04-30 |
| **Date d'ajout** | 2024-04-16 |
| **HuggingFace ID** | [`microsoft/WizardLM-2-8x22B`](https://huggingface.co/microsoft/WizardLM-2-8x22B) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `stop`, `temperature`, `top_k`...

---


### Inflection (2 modèles) {#inflection}

#### `inflection/inflection-3-pi`

**Inflection: Inflection 3 Pi**

> Inflection 3 Pi powers Inflection's [Pi](https://pi.ai) chatbot, including backstory, emotional intelligence, productivity, and safety. It has access to recent news, and excels in scenarios like customer support and roleplay. Pi...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `inflection/inflection-3-pi` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 1K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-10-31 |
| **Date d'ajout** | 2024-10-11 |

**Paramètres supportés :** `max_tokens`, `stop`, `temperature`, `top_p`

---

#### `inflection/inflection-3-productivity`

**Inflection: Inflection 3 Productivity**

> Inflection 3 Productivity is optimized for following instructions. It is better for tasks requiring JSON output or precise adherence to provided guidelines. It has access to recent news. For emotional...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `inflection/inflection-3-productivity` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 1K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $2.50 / 1M tokens |
| **Prix complétion** | $10.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-10-31 |
| **Date d'ajout** | 2024-10-11 |

**Paramètres supportés :** `max_tokens`, `stop`, `temperature`, `top_p`

---


### Kwaipilot (1 modèles) {#kwaipilot}

#### `kwaipilot/kat-coder-pro-v2`

**Kwaipilot: KAT-Coder-Pro V2**

> KAT-Coder-Pro V2 is the latest high-performance model in KwaiKAT’s KAT-Coder series, designed for complex enterprise-grade software engineering and SaaS integration. It builds on the agentic coding strengths of earlier versions,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `kwaipilot/kat-coder-pro-v2` |
| **Fenêtre de contexte** | 256K tokens |
| **Max tokens en sortie** | 80K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $1.20 / 1M tokens |
| **Cache read** | $0.060 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-03-27 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---


### Stepfun (1 modèles) {#stepfun}

#### `stepfun/step-3.5-flash`

**StepFun: Step 3.5 Flash**

> Step 3.5 Flash is StepFun's most capable open-source foundation model. Built on a sparse Mixture of Experts (MoE) architecture, it selectively activates only 11B of its 196B parameters per token....

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `stepfun/step-3.5-flash` |
| **Fenêtre de contexte** | 262K tokens |
| **Max tokens en sortie** | 65K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.300 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-01-29 |
| **HuggingFace ID** | [`stepfun-ai/Step-3.5-Flash`](https://huggingface.co/stepfun-ai/Step-3.5-Flash) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`...

---


### Upstage (1 modèles) {#upstage}

#### `upstage/solar-pro-3`

**Upstage: Solar Pro 3**

> Solar Pro 3 is Upstage's powerful Mixture-of-Experts (MoE) language model. With 102B total parameters and 12B active parameters per forward pass, it delivers exceptional performance while maintaining computational efficiency. Optimized...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `upstage/solar-pro-3` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.600 / 1M tokens |
| **Cache read** | $0.015 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2026-01-27 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `response_format`, `structured_outputs`, `temperature`, `tool_choice`, `tools`

---


### Writer (1 modèles) {#writer}

#### `writer/palmyra-x5`

**Writer: Palmyra X5**

> Palmyra X5 is Writer's most advanced model, purpose-built for building and scaling AI agents across the enterprise. It delivers industry-leading speed and efficiency on context windows up to 1 million...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `writer/palmyra-x5` |
| **Fenêtre de contexte** | 1M tokens |
| **Max tokens en sortie** | 8K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.600 / 1M tokens |
| **Prix complétion** | $6.00 / 1M tokens |
| **Modération** | Oui |
| **Date d'ajout** | 2026-01-21 |

**Paramètres supportés :** `max_tokens`, `stop`, `temperature`, `top_k`, `top_p`

---


### Nex-Agi (1 modèles) {#nexagi}

#### `nex-agi/deepseek-v3.1-nex-n1`

**Nex AGI: DeepSeek V3.1 Nex N1**

> DeepSeek V3.1 Nex-N1 is the flagship release of the Nex-N1 series — a post-trained model designed to highlight agent autonomy, tool use, and real-world productivity. Nex-N1 demonstrates competitive performance across...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `nex-agi/deepseek-v3.1-nex-n1` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 163K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | DeepSeek |
| **Prix prompt** | $0.135 / 1M tokens |
| **Prix complétion** | $0.500 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-08 |
| **HuggingFace ID** | [`nex-agi/DeepSeek-V3.1-Nex-N1`](https://huggingface.co/nex-agi/DeepSeek-V3.1-Nex-N1) |

**Paramètres supportés :** `frequency_penalty`, `response_format`, `structured_outputs`, `temperature`, `tool_choice`, `tools`, `top_k`, `top_p`

---


### Essentialai (1 modèles) {#essentialai}

#### `essentialai/rnj-1-instruct`

**EssentialAI: Rnj 1 Instruct**

> Rnj-1 is an 8B-parameter, dense, open-weight model family developed by Essential AI and trained from scratch with a focus on programming, math, and scientific reasoning. The model demonstrates strong performance...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `essentialai/rnj-1-instruct` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.150 / 1M tokens |
| **Prix complétion** | $0.150 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-12-07 |
| **HuggingFace ID** | [`EssentialAI/rnj-1-instruct`](https://huggingface.co/EssentialAI/rnj-1-instruct) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `stop`...

---


### Prime-Intellect (1 modèles) {#primeintellect}

#### `prime-intellect/intellect-3`

**Prime Intellect: INTELLECT-3**

> INTELLECT-3 is a 106B-parameter Mixture-of-Experts model (12B active) post-trained from GLM-4.5-Air-Base using supervised fine-tuning (SFT) followed by large-scale reinforcement learning (RL). It offers state-of-the-art performance for its size across math,...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `prime-intellect/intellect-3` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $1.10 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-11-27 |
| **HuggingFace ID** | [`PrimeIntellect/INTELLECT-3-FP8`](https://huggingface.co/PrimeIntellect/INTELLECT-3-FP8) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`, `structured_outputs`...

---


### Deepcogito (1 modèles) {#deepcogito}

#### `deepcogito/cogito-v2.1-671b`

**Deep Cogito: Cogito v2.1 671B**

> Cogito v2.1 671B MoE represents one of the strongest open models globally, matching performance of frontier closed and open models. This model is trained using self play with reinforcement learning...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `deepcogito/cogito-v2.1-671b` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $1.25 / 1M tokens |
| **Prix complétion** | $1.25 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-11-13 |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---


### Ibm-Granite (1 modèles) {#ibmgranite}

#### `ibm-granite/granite-4.0-h-micro`

**IBM: Granite 4.0 Micro**

> Granite-4.0-H-Micro is a 3B parameter from the Granite 4 family of models. These models are the latest in a series of models released by IBM. They are fine-tuned for long...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `ibm-granite/granite-4.0-h-micro` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.017 / 1M tokens |
| **Prix complétion** | $0.110 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-10-20 |
| **HuggingFace ID** | [`ibm-granite/granite-4.0-h-micro`](https://huggingface.co/ibm-granite/granite-4.0-h-micro) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `temperature`, `top_k`, `top_p`

---


### Alibaba (1 modèles) {#alibaba}

#### `alibaba/tongyi-deepresearch-30b-a3b`

**Tongyi DeepResearch 30B A3B**

> Tongyi DeepResearch is an agentic large language model developed by Tongyi Lab, with 30 billion total parameters activating only 3 billion per token. It's optimized for long-horizon, deep information-seeking tasks...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `alibaba/tongyi-deepresearch-30b-a3b` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.090 / 1M tokens |
| **Prix complétion** | $0.450 / 1M tokens |
| **Cache read** | $0.090 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-09-18 |
| **HuggingFace ID** | [`Alibaba-NLP/Tongyi-DeepResearch-30B-A3B`](https://huggingface.co/Alibaba-NLP/Tongyi-DeepResearch-30B-A3B) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `reasoning`, `repetition_penalty`...

---


### Meituan (1 modèles) {#meituan}

#### `meituan/longcat-flash-chat`

**Meituan: LongCat Flash Chat**

> LongCat-Flash-Chat is a large-scale Mixture-of-Experts (MoE) model with 560B total parameters, of which 18.6B–31.3B (≈27B on average) are dynamically activated per input. It introduces a shortcut-connected MoE design to reduce...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `meituan/longcat-flash-chat` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.200 / 1M tokens |
| **Prix complétion** | $0.800 / 1M tokens |
| **Cache read** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-09-09 |
| **HuggingFace ID** | [`meituan-longcat/LongCat-Flash-Chat`](https://huggingface.co/meituan-longcat/LongCat-Flash-Chat) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`, `seed`...

---


### Ai21 (1 modèles) {#ai21}

#### `ai21/jamba-large-1.7`

**AI21: Jamba Large 1.7**

> Jamba Large 1.7 is the latest model in the Jamba open family, offering improvements in grounding, instruction-following, and overall efficiency. Built on a hybrid SSM-Transformer architecture with a 256K context...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `ai21/jamba-large-1.7` |
| **Fenêtre de contexte** | 256K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $2.00 / 1M tokens |
| **Prix complétion** | $8.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-08-31 |
| **Date d'ajout** | 2025-08-08 |
| **HuggingFace ID** | [`ai21labs/AI21-Jamba-Large-1.7`](https://huggingface.co/ai21labs/AI21-Jamba-Large-1.7) |

**Paramètres supportés :** `max_tokens`, `response_format`, `stop`, `temperature`, `tool_choice`, `tools`, `top_p`

---


### Bytedance (1 modèles) {#bytedance}

#### `bytedance/ui-tars-1.5-7b`

**ByteDance: UI-TARS 7B **

> UI-TARS-1.5 is a multimodal vision-language agent optimized for GUI-based environments, including desktop interfaces, web browsers, mobile systems, and games. Built by ByteDance, it builds upon the UI-TARS framework with reinforcement...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `bytedance/ui-tars-1.5-7b` |
| **Fenêtre de contexte** | 128K tokens |
| **Max tokens en sortie** | 2K tokens |
| **Modalités entrée** | `image`, `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.100 / 1M tokens |
| **Prix complétion** | $0.200 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-01-31 |
| **Date d'ajout** | 2025-07-22 |
| **HuggingFace ID** | [`ByteDance-Seed/UI-TARS-1.5-7B`](https://huggingface.co/ByteDance-Seed/UI-TARS-1.5-7B) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `max_tokens`, `presence_penalty`, `repetition_penalty`, `seed`, `stop`, `temperature`...

---


### Switchpoint (1 modèles) {#switchpoint}

#### `switchpoint/router`

**Switchpoint Router**

> Switchpoint AI's router instantly analyzes your request and directs it to the optimal AI from an ever-evolving library. As the world of LLMs advances, our router gets smarter, ensuring you...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `switchpoint/router` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.850 / 1M tokens |
| **Prix complétion** | $3.40 / 1M tokens |
| **Modération** | Non |
| **Date d'ajout** | 2025-07-11 |

**Paramètres supportés :** `include_reasoning`, `max_tokens`, `reasoning`, `seed`, `stop`, `temperature`, `top_k`, `top_p`

---


### Cognitivecomputations (1 modèles) {#cognitivecomputations}

#### `cognitivecomputations/dolphin-mistral-24b-venice-edition:free`

**Venice: Uncensored (free)**

> Venice Uncensored Dolphin Mistral 24B Venice Edition is a fine-tuned variant of Mistral-Small-24B-Instruct-2501, developed by dphn.ai in collaboration with Venice.ai. This model is designed as an “uncensored” instruct-tuned LLM, preserving...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `cognitivecomputations/dolphin-mistral-24b-venice-edition:free` |
| **Fenêtre de contexte** | 32K tokens |
| **Max tokens en sortie** | — tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | Gratuit / 1M tokens |
| **Prix complétion** | Gratuit / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-04-30 |
| **Date d'ajout** | 2025-07-09 |
| **HuggingFace ID** | [`cognitivecomputations/Dolphin-Mistral-24B-Venice-Edition`](https://huggingface.co/cognitivecomputations/Dolphin-Mistral-24B-Venice-Edition) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `presence_penalty`, `response_format`, `stop`, `structured_outputs`, `temperature`, `top_k`...

---


### Tencent (1 modèles) {#tencent}

#### `tencent/hunyuan-a13b-instruct`

**Tencent: Hunyuan A13B Instruct**

> Hunyuan-A13B is a 13B active parameter Mixture-of-Experts (MoE) language model developed by Tencent, with a total parameter count of 80B and support for reasoning via Chain-of-Thought. It offers competitive benchmark...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `tencent/hunyuan-a13b-instruct` |
| **Fenêtre de contexte** | 131K tokens |
| **Max tokens en sortie** | 131K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.140 / 1M tokens |
| **Prix complétion** | $0.570 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2025-03-31 |
| **Date d'ajout** | 2025-07-08 |
| **HuggingFace ID** | [`tencent/Hunyuan-A13B-Instruct`](https://huggingface.co/tencent/Hunyuan-A13B-Instruct) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `reasoning`, `response_format`, `structured_outputs`, `temperature`, `top_k`, `top_p`

---


### Tngtech (1 modèles) {#tngtech}

#### `tngtech/deepseek-r1t2-chimera`

**TNG: DeepSeek R1T2 Chimera**

> DeepSeek-TNG-R1T2-Chimera is the second-generation Chimera model from TNG Tech. It is a 671 B-parameter mixture-of-experts text-generation model assembled from DeepSeek-AI’s R1-0528, R1, and V3-0324 checkpoints with an Assembly-of-Experts merge. The...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `tngtech/deepseek-r1t2-chimera` |
| **Fenêtre de contexte** | 163K tokens |
| **Max tokens en sortie** | 163K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | DeepSeek |
| **Prix prompt** | $0.300 / 1M tokens |
| **Prix complétion** | $1.10 / 1M tokens |
| **Cache read** | $0.150 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-07-31 |
| **Date d'ajout** | 2025-07-08 |
| **HuggingFace ID** | [`tngtech/DeepSeek-TNG-R1T2-Chimera`](https://huggingface.co/tngtech/DeepSeek-TNG-R1T2-Chimera) |

**Paramètres supportés :** `frequency_penalty`, `include_reasoning`, `max_tokens`, `presence_penalty`, `reasoning`, `repetition_penalty`, `response_format`, `seed`...

---


### Alfredpros (1 modèles) {#alfredpros}

#### `alfredpros/codellama-7b-instruct-solidity`

**AlfredPros: CodeLLaMa 7B Instruct Solidity**

> A finetuned 7 billion parameters Code LLaMA - Instruct model to generate Solidity smart contract using 4-bit QLoRA finetuning provided by PEFT library.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `alfredpros/codellama-7b-instruct-solidity` |
| **Fenêtre de contexte** | 4K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Other |
| **Prix prompt** | $0.800 / 1M tokens |
| **Prix complétion** | $1.20 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-06-30 |
| **Date d'ajout** | 2025-04-14 |
| **HuggingFace ID** | [`AlfredPros/CodeLlama-7b-Instruct-Solidity`](https://huggingface.co/AlfredPros/CodeLlama-7b-Instruct-Solidity) |

**Paramètres supportés :** `frequency_penalty`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `seed`, `stop`, `temperature`...

---


### Anthracite-Org (1 modèles) {#anthraciteorg}

#### `anthracite-org/magnum-v4-72b`

**Magnum v4 72B**

> This is a series of models designed to replicate the prose quality of the Claude 3 models, specifically Sonnet(https://openrouter.ai/anthropic/claude-3.5-sonnet) and Opus(https://openrouter.ai/anthropic/claude-3-opus).  The model is fine-tuned on top of [Qwen2.5 72B](https://openrouter.ai/qwen/qwen-2.5-72b-instruct).

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `anthracite-org/magnum-v4-72b` |
| **Fenêtre de contexte** | 16K tokens |
| **Max tokens en sortie** | 2K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Qwen |
| **Prix prompt** | $3.00 / 1M tokens |
| **Prix complétion** | $5.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2024-06-30 |
| **Date d'ajout** | 2024-10-22 |
| **HuggingFace ID** | [`anthracite-org/magnum-v4-72b`](https://huggingface.co/anthracite-org/magnum-v4-72b) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`...

---


### Alpindale (1 modèles) {#alpindale}

#### `alpindale/goliath-120b`

**Goliath 120B**

> A large LLM created by combining two fine-tuned Llama 70B models into one 120B model. Combines Xwin and Euryale. Credits to - [@chargoddard](https://huggingface.co/chargoddard) for developing the framework used to merge...

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `alpindale/goliath-120b` |
| **Fenêtre de contexte** | 6K tokens |
| **Max tokens en sortie** | 1K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama2 |
| **Prix prompt** | $3.75 / 1M tokens |
| **Prix complétion** | $7.50 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-12-31 |
| **Date d'ajout** | 2023-11-10 |
| **HuggingFace ID** | [`alpindale/goliath-120b`](https://huggingface.co/alpindale/goliath-120b) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`...

---


### Mancer (1 modèles) {#mancer}

#### `mancer/weaver`

**Mancer: Weaver (alpha)**

> An attempt to recreate Claude-style verbosity, but don't expect the same level of coherence or memory. Meant for use in roleplay/narrative situations.

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `mancer/weaver` |
| **Fenêtre de contexte** | 8K tokens |
| **Max tokens en sortie** | 2K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama2 |
| **Prix prompt** | $0.750 / 1M tokens |
| **Prix complétion** | $1.00 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-06-30 |
| **Date d'ajout** | 2023-08-02 |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`...

---


### Undi95 (1 modèles) {#undi95}

#### `undi95/remm-slerp-l2-13b`

**ReMM SLERP 13B**

> A recreation trial of the original MythoMax-L2-B13 but with updated models. #merge

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `undi95/remm-slerp-l2-13b` |
| **Fenêtre de contexte** | 6K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama2 |
| **Prix prompt** | $0.450 / 1M tokens |
| **Prix complétion** | $0.650 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-06-30 |
| **Date d'ajout** | 2023-07-22 |
| **HuggingFace ID** | [`Undi95/ReMM-SLERP-L2-13B`](https://huggingface.co/Undi95/ReMM-SLERP-L2-13B) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`...

---


### Gryphe (1 modèles) {#gryphe}

#### `gryphe/mythomax-l2-13b`

**MythoMax 13B**

> One of the highest performing and most popular fine-tunes of Llama 2 13B, with rich descriptions and roleplay. #merge

| Spécification | Valeur |
|---|---|
| **ID OpenRouter** | `gryphe/mythomax-l2-13b` |
| **Fenêtre de contexte** | 4K tokens |
| **Max tokens en sortie** | 4K tokens |
| **Modalités entrée** | `text` |
| **Modalités sortie** | `text` |
| **Tokenizer** | Llama2 |
| **Prix prompt** | $0.060 / 1M tokens |
| **Prix complétion** | $0.060 / 1M tokens |
| **Modération** | Non |
| **Knowledge cutoff** | 2023-06-30 |
| **Date d'ajout** | 2023-07-02 |
| **HuggingFace ID** | [`Gryphe/MythoMax-L2-13b`](https://huggingface.co/Gryphe/MythoMax-L2-13b) |

**Paramètres supportés :** `frequency_penalty`, `logit_bias`, `logprobs`, `max_tokens`, `min_p`, `presence_penalty`, `repetition_penalty`, `response_format`...

---


## Références

- [API OpenRouter — Liste des modèles](https://openrouter.ai/api/v1/models)
- [Documentation OpenRouter](https://openrouter.ai/docs)
- [Page des modèles OpenRouter](https://openrouter.ai/models)

*Document généré automatiquement le 13 April 2026 à 05:36 UTC via l'API OpenRouter.*
