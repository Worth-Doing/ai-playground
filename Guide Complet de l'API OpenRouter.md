# Guide Complet de l'API OpenRouter

> **OpenRouter** est une passerelle API unifiée qui donne accès à des centaines de modèles d'intelligence artificielle — LLM, modèles multimodaux, modèles d'embedding, de reranking et d'audio — via un seul point de terminaison compatible avec l'API OpenAI.

---

## Table des matières

1. [Présentation générale](#1-présentation-générale)
2. [Authentification et configuration](#2-authentification-et-configuration)
3. [LLM — Requête standard (Non-Streaming)](#3-llm--requête-standard-non-streaming)
4. [LLM — Requête en Streaming](#4-llm--requête-en-streaming)
5. [Paramètres LLM disponibles](#5-paramètres-llm-disponibles)
6. [Embeddings](#6-embeddings)
7. [Génération d'images](#7-génération-dimages)
8. [Reranking](#8-reranking)
9. [Audio](#9-audio)
10. [Gestion des erreurs](#10-gestion-des-erreurs)
11. [Références](#11-références)

---

## 1. Présentation générale

OpenRouter normalise les schémas de requête et de réponse pour correspondre à l'API de chat d'OpenAI, ce qui permet d'utiliser une seule interface pour tous les modèles et fournisseurs [1]. L'URL de base de l'API est :

```
https://openrouter.ai/api/v1
```

La plateforme gère automatiquement les solutions de repli (*fallbacks*) entre fournisseurs en cas d'erreur 5xx ou de limitation de débit, et sélectionne les GPU les moins coûteux disponibles pour chaque requête.

| Fonctionnalité | Endpoint | Description |
|---|---|---|
| Chat / LLM | `/api/v1/chat/completions` | Génération de texte, streaming, vision, audio |
| Embeddings | `/api/v1/embeddings` | Vectorisation de texte et d'images |
| Reranking | `/api/v1/rerank` | Réordonnancement de documents par pertinence |
| Génération d'images | `/api/v1/chat/completions` | Génération d'images via `modalities` |
| Audio (output) | `/api/v1/chat/completions` | Réponses audio via `modalities` |
| Statistiques | `/api/v1/generation?id=...` | Coût et statistiques d'une génération |

---

## 2. Authentification et configuration

L'API utilise des tokens **Bearer** pour l'authentification. Vous devez créer une clé API sur [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys) [2].

> **Important :** Les clés API OpenRouter sont plus puissantes que les clés directes des fournisseurs. Elles permettent de définir des limites de crédit par application et peuvent être utilisées dans des flux OAuth. Ne les exposez jamais dans des dépôts publics.

OpenRouter est un partenaire de détection de secrets GitHub. Si une clé est compromise, vous recevrez une notification par e-mail et devrez immédiatement la révoquer.

### Méthodes d'utilisation

**Avec le SDK OpenAI (Python) — recommandé pour la compatibilité :**

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key="VOTRE_CLE_API_OPENROUTER",
)
```

**Avec des requêtes HTTP directes (Python) :**

```python
import requests

headers = {
    "Authorization": "Bearer VOTRE_CLE_API_OPENROUTER",
    "Content-Type": "application/json",
    # Headers optionnels pour l'attribution sur openrouter.ai
    "HTTP-Referer": "https://votre-site.com",
    "X-OpenRouter-Title": "Nom de votre application",
}
```

**Avec le SDK officiel OpenRouter (TypeScript) :**

```typescript
import { OpenRouter } from '@openrouter/sdk';

const openRouter = new OpenRouter({
  apiKey: 'VOTRE_CLE_API_OPENROUTER',
  defaultHeaders: {
    'HTTP-Referer': 'https://votre-site.com',
    'X-OpenRouter-Title': 'Nom de votre application',
  },
});
```

---

## 3. LLM — Requête standard (Non-Streaming)

Dans une requête standard, le modèle génère la réponse complète avant de la renvoyer en une seule réponse JSON. Ce mode est adapté aux traitements en arrière-plan où la latence d'affichage n'est pas critique [1].

Le point de terminaison est `POST /api/v1/chat/completions` avec `stream: false` (valeur par défaut).

### Format de la requête

```json
{
  "model": "openai/gpt-4o",
  "messages": [
    {"role": "system", "content": "Vous êtes un assistant expert en programmation."},
    {"role": "user", "content": "Explique le concept de récursivité en Python."}
  ],
  "temperature": 0.7,
  "max_tokens": 512
}
```

### Exemple complet en Python

```python
import requests
import json

url = "https://openrouter.ai/api/v1/chat/completions"
headers = {
    "Authorization": "Bearer VOTRE_CLE_API_OPENROUTER",
    "Content-Type": "application/json"
}

payload = {
    "model": "openai/gpt-4o",
    "messages": [
        {"role": "system", "content": "Vous êtes un assistant expert en programmation."},
        {"role": "user", "content": "Explique le concept de récursivité en Python."}
    ],
    "temperature": 0.7,
    "max_tokens": 512
}

response = requests.post(url, headers=headers, json=payload)
result = response.json()

# Accéder au contenu de la réponse
print(result["choices"][0]["message"]["content"])

# Accéder aux statistiques d'utilisation
usage = result.get("usage", {})
print(f"Tokens utilisés : {usage.get('total_tokens')}")
print(f"Coût estimé : {usage.get('cost')} crédits")
```

### Format de la réponse

```json
{
  "id": "gen-xxxxxxxxxxxxxx",
  "choices": [
    {
      "finish_reason": "stop",
      "native_finish_reason": "stop",
      "message": {
        "role": "assistant",
        "content": "La récursivité est une technique..."
      }
    }
  ],
  "usage": {
    "prompt_tokens": 42,
    "completion_tokens": 280,
    "total_tokens": 322,
    "cost": 0.00014
  },
  "model": "openai/gpt-4o"
}
```

Les valeurs normalisées de `finish_reason` sont : `tool_calls`, `stop`, `length`, `content_filter`, `error`. La valeur brute du fournisseur est disponible via `native_finish_reason` [1].

---

## 4. LLM — Requête en Streaming

Le streaming permet de recevoir la réponse du modèle morceau par morceau (*chunks*) au fur et à mesure de sa génération, via le protocole **Server-Sent Events (SSE)**. Ce mode est essentiel pour les interfaces de chat afin d'offrir une expérience utilisateur réactive [3].

Pour activer le streaming, ajoutez `"stream": true` dans le corps de la requête.

> **Note :** OpenRouter envoie occasionnellement des commentaires SSE de la forme `: OPENROUTER PROCESSING` pour éviter les timeouts de connexion. Ces commentaires doivent être ignorés lors du traitement des événements.

### Exemple en Python

```python
import requests
import json

url = "https://openrouter.ai/api/v1/chat/completions"
headers = {
    "Authorization": "Bearer VOTRE_CLE_API_OPENROUTER",
    "Content-Type": "application/json"
}

payload = {
    "model": "openai/gpt-4o",
    "messages": [{"role": "user", "content": "Raconte-moi une courte histoire."}],
    "stream": True
}

response = requests.post(url, headers=headers, json=payload, stream=True)

full_response = ""

for line in response.iter_lines():
    if not line:
        continue
    line = line.decode("utf-8")
    # Ignorer les commentaires SSE (ex: ": OPENROUTER PROCESSING")
    if line.startswith(":"):
        continue
    if line.startswith("data: "):
        data = line[6:]
        if data.strip() == "[DONE]":
            break
        try:
            chunk = json.loads(data)
            if chunk.get("choices"):
                delta = chunk["choices"][0].get("delta", {})
                content = delta.get("content", "")
                if content:
                    print(content, end="", flush=True)
                    full_response += content
            # Le dernier chunk contient les statistiques d'usage
            if chunk.get("usage"):
                print(f"\n\nUsage : {chunk['usage']}")
        except json.JSONDecodeError:
            continue

print()  # Nouvelle ligne finale
```

### Format d'un chunk SSE

Chaque chunk de streaming contient un objet `delta` au lieu d'un objet `message` :

```json
{
  "id": "gen-xxxxxxxxxxxxxx",
  "object": "chat.completion.chunk",
  "choices": [
    {
      "finish_reason": null,
      "delta": {
        "role": "assistant",
        "content": "Il était une fois"
      }
    }
  ]
}
```

Le dernier chunk avant `[DONE]` contient les statistiques d'usage avec un tableau `choices` vide.

### Annulation d'un stream

Il est possible d'annuler un stream en cours en abandonnant la connexion. Pour les fournisseurs qui le supportent, cela arrête immédiatement le traitement et la facturation [3].

```python
import threading
import requests

# Créer la requête dans un thread séparé
def stream_request():
    response = requests.post(url, headers=headers, json=payload, stream=True)
    for line in response.iter_lines():
        # Traitement des chunks...
        pass

thread = threading.Thread(target=stream_request)
thread.start()

# Pour annuler : fermer la connexion en interrompant le thread
# ou en utilisant un AbortController dans TypeScript/JavaScript
```

---

## 5. Paramètres LLM disponibles

OpenRouter accepte les paramètres d'échantillonnage suivants pour contrôler la génération de texte [4]. Les paramètres non supportés par un modèle sont simplement ignorés.

| Paramètre | Type | Plage | Défaut | Description |
|---|---|---|---|---|
| `temperature` | float | 0.0 – 2.0 | 1.0 | Contrôle la diversité des réponses. 0 = déterministe, 2 = très créatif. |
| `top_p` | float | 0.0 – 1.0 | 1.0 | Noyau de probabilité : seuls les tokens dont les probabilités cumulées atteignent P sont considérés. |
| `top_k` | integer | ≥ 0 | 0 | Limite le choix aux K tokens les plus probables. 0 = désactivé. |
| `frequency_penalty` | float | -2.0 – 2.0 | 0.0 | Pénalise les tokens en fonction de leur fréquence d'apparition dans la réponse. |
| `presence_penalty` | float | -2.0 – 2.0 | 0.0 | Pénalise les tokens déjà présents dans la réponse, indépendamment de la fréquence. |
| `repetition_penalty` | float | 0.0 – 2.0 | 1.0 | Réduit la répétition des tokens de l'entrée. |
| `min_p` | float | 0.0 – 1.0 | 0.0 | Probabilité minimale relative au token le plus probable. |
| `top_a` | float | 0.0 – 1.0 | 0.0 | Top-P dynamique basé sur la probabilité maximale. |
| `seed` | integer | — | — | Graine pour la reproductibilité (non garanti pour tous les modèles). |
| `max_tokens` | integer | ≥ 1 | — | Nombre maximum de tokens à générer. |
| `stop` | string / array | — | — | Séquences d'arrêt : la génération s'arrête dès qu'un token de la liste est rencontré. |
| `response_format` | object | — | — | Force un format de sortie JSON (`json_object` ou `json_schema`). |
| `tools` | array | — | — | Définition des outils pour le *tool calling* (appel de fonctions). |
| `tool_choice` | string / object | — | `auto` | Contrôle quel outil est appelé (`none`, `auto`, `required`, ou un outil spécifique). |

---

## 6. Embeddings

Les embeddings sont des représentations vectorielles numériques de texte (ou d'images) qui capturent leur signification sémantique. Des textes sémantiquement proches auront des vecteurs proches dans l'espace vectoriel [5].

### Cas d'usage principaux

OpenRouter offre un accès unifié aux modèles d'embedding de plusieurs fournisseurs. Les embeddings sont utilisés pour la **recherche sémantique**, le **RAG** (Retrieval-Augmented Generation), les **systèmes de recommandation**, la **classification de documents** et la **détection de doublons**.

### Requête de base

Le point de terminaison est `POST /api/v1/embeddings`.

```python
import requests

response = requests.post(
    "https://openrouter.ai/api/v1/embeddings",
    headers={
        "Authorization": "Bearer VOTRE_CLE_API_OPENROUTER",
        "Content-Type": "application/json"
    },
    json={
        "model": "openai/text-embedding-3-small",
        "input": "Le machine learning est un sous-domaine de l'IA."
    }
)

data = response.json()
embedding = data["data"][0]["embedding"]
print(f"Dimension du vecteur : {len(embedding)}")
```

### Traitement par lot (Batch)

Pour traiter plusieurs textes en une seule requête, passez une liste de chaînes :

```python
import requests

response = requests.post(
    "https://openrouter.ai/api/v1/embeddings",
    headers={
        "Authorization": "Bearer VOTRE_CLE_API_OPENROUTER",
        "Content-Type": "application/json"
    },
    json={
        "model": "openai/text-embedding-3-small",
        "input": [
            "Le machine learning est un sous-domaine de l'IA.",
            "Les réseaux de neurones sont utilisés en deep learning.",
            "Le traitement du langage naturel permet aux machines de comprendre le texte."
        ]
    }
)

data = response.json()
for i, item in enumerate(data["data"]):
    print(f"Embedding {i} : {len(item['embedding'])} dimensions")
```

### Embeddings multimodaux (texte + image)

Certains modèles comme `nvidia/llama-nemotron-embed-vl-1b-v2` supportent des entrées multimodales combinant texte et images [5] :

```python
import requests

response = requests.post(
    "https://openrouter.ai/api/v1/embeddings",
    headers={
        "Authorization": "Bearer VOTRE_CLE_API_OPENROUTER",
        "Content-Type": "application/json"
    },
    json={
        "model": "nvidia/llama-nemotron-embed-vl-1b-v2",
        "input": [
            {
                "content": [
                    {"type": "text", "text": "Un coucher de soleil sur les montagnes"},
                    {"type": "image_url", "image_url": {"url": "https://exemple.com/coucher-soleil.jpg"}}
                ]
            }
        ],
        "encoding_format": "float"
    }
)

data = response.json()
embedding = data["data"][0]["embedding"]
print(f"Dimension du vecteur multimodal : {len(embedding)}")
```

### Exemple : Recherche sémantique

```python
import requests
import numpy as np

def cosine_similarity(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

documents = [
    "Le chat est assis sur le tapis.",
    "Les chiens sont des compagnons fidèles.",
    "Python est un langage de programmation.",
    "Le deep learning utilise des réseaux de neurones.",
    "Il fait beau aujourd'hui."
]

query = "animaux de compagnie"

# Générer les embeddings pour la requête et les documents
response = requests.post(
    "https://openrouter.ai/api/v1/embeddings",
    headers={"Authorization": "Bearer VOTRE_CLE_API_OPENROUTER"},
    json={
        "model": "openai/text-embedding-3-small",
        "input": [query] + documents
    }
)

data = response.json()
query_embedding = data["data"][0]["embedding"]
doc_embeddings = [item["embedding"] for item in data["data"][1:]]

# Calculer les similarités et trier
results = sorted(
    [(doc, cosine_similarity(query_embedding, emb)) for doc, emb in zip(documents, doc_embeddings)],
    key=lambda x: x[1], reverse=True
)

print("Résultats de la recherche sémantique :")
for doc, score in results:
    print(f"  [{score:.4f}] {doc}")
```

### Bonnes pratiques pour les embeddings

Les embeddings pour un même texte sont **déterministes** (ils ne changent pas). Il est donc recommandé de les mettre en cache dans une base de données vectorielle pour éviter de les régénérer. Lors de la comparaison, préférez la **similarité cosinus** à la distance euclidienne, car elle est invariante à l'échelle. Pour les documents longs, découpez-les en segments sémantiquement cohérents (paragraphes, sections) plutôt qu'en tronçons de taille fixe [5].

---

## 7. Génération d'images

OpenRouter permet de générer des images via des modèles qui ont `"image"` dans leurs modalités de sortie. La génération d'images utilise le même point de terminaison que le chat : `POST /api/v1/chat/completions` [6].

### Découverte des modèles disponibles

```bash
# Lister les modèles de génération d'images
curl "https://openrouter.ai/api/v1/models?output_modalities=image"

# Lister les modèles supportant texte ET image en sortie
curl "https://openrouter.ai/api/v1/models?output_modalities=text,image"
```

### Génération d'image de base

Le paramètre `modalities` détermine les types de sortie attendus :
- `["image", "text"]` pour les modèles qui génèrent texte et image (ex: Gemini)
- `["image"]` pour les modèles qui ne génèrent que des images (ex: Flux, Sourceful)

```python
import requests
import base64

response = requests.post(
    "https://openrouter.ai/api/v1/chat/completions",
    headers={
        "Authorization": "Bearer VOTRE_CLE_API_OPENROUTER",
        "Content-Type": "application/json"
    },
    json={
        "model": "google/gemini-2.5-flash-image",
        "messages": [
            {"role": "user", "content": "Génère une image d'un chat astronaute explorant Mars."}
        ],
        "modalities": ["image", "text"]
    }
)

result = response.json()
if result.get("choices"):
    message = result["choices"][0]["message"]
    # Texte accompagnant l'image
    if message.get("content"):
        print(f"Description : {message['content']}")
    # Images générées (encodées en base64)
    if message.get("images"):
        for i, image in enumerate(message["images"]):
            image_data_url = image["image_url"]["url"]  # "data:image/png;base64,..."
            # Sauvegarder l'image
            image_bytes = base64.b64decode(image_data_url.split(",")[1])
            with open(f"image_{i+1}.png", "wb") as f:
                f.write(image_bytes)
            print(f"Image {i+1} sauvegardée.")
```

### Configuration avancée de l'image

Le paramètre `image_config` permet de contrôler le ratio d'aspect et la résolution :

```python
payload = {
    "model": "google/gemini-3-pro-image-preview",
    "messages": [
        {"role": "user", "content": "Crée une bannière panoramique pour un site de voyage."}
    ],
    "modalities": ["image", "text"],
    "image_config": {
        "aspect_ratio": "16:9",  # Ratio d'aspect souhaité
        "image_size": "4K"       # Résolution : "0.5K", "1K", "2K", "4K"
    }
}
```

Les ratios d'aspect supportés incluent `1:1`, `16:9`, `9:16`, `4:3`, `3:2`, `21:9` et d'autres selon le modèle [6].

### Génération d'images en streaming

La génération d'images supporte également le streaming SSE :

```python
import requests
import json

payload = {
    "model": "google/gemini-2.5-flash-image",
    "messages": [{"role": "user", "content": "Dessine une ville futuriste."}],
    "modalities": ["image", "text"],
    "stream": True
}

response = requests.post(url, headers=headers, json=payload, stream=True)

for line in response.iter_lines():
    if line and line.decode("utf-8").startswith("data: "):
        data = line.decode("utf-8")[6:]
        if data != "[DONE]":
            try:
                chunk = json.loads(data)
                if chunk.get("choices"):
                    delta = chunk["choices"][0].get("delta", {})
                    if delta.get("images"):
                        print("Image reçue dans le stream !")
            except json.JSONDecodeError:
                continue
```

---

## 8. Reranking

Le reranking (réordonnancement) est une technique utilisée pour améliorer la pertinence des résultats de recherche. À partir d'une requête et d'une liste de documents candidats, le modèle de reranking attribue un score de pertinence à chaque document et les retourne triés [7].

Le point de terminaison est `POST /api/v1/rerank`.

### Paramètres de la requête

| Paramètre | Type | Requis | Description |
|---|---|---|---|
| `model` | string | Oui | Le modèle de reranking à utiliser (ex: `cohere/rerank-v3.5`) |
| `query` | string | Oui | La requête de recherche |
| `documents` | array | Oui | La liste des documents à réordonner |
| `top_n` | integer | Non | Nombre de documents les plus pertinents à retourner |
| `provider` | object | Non | Préférences de routage du fournisseur |

### Exemple complet en Python

```python
import requests

response = requests.post(
    "https://openrouter.ai/api/v1/rerank",
    headers={
        "Authorization": "Bearer VOTRE_CLE_API_OPENROUTER",
        "Content-Type": "application/json"
    },
    json={
        "model": "cohere/rerank-v3.5",
        "query": "Quelle est la capitale de la France ?",
        "documents": [
            "Berlin est la capitale de l'Allemagne.",
            "Paris est la capitale de la France et une ville mondialement connue.",
            "La France est un pays d'Europe occidentale.",
            "La Tour Eiffel est le monument le plus visité de Paris.",
            "Madrid est la capitale de l'Espagne."
        ],
        "top_n": 3
    }
)

result = response.json()

print(f"Modèle utilisé : {result['model']}")
print(f"Fournisseur : {result.get('provider')}")
print("\nRésultats classés par pertinence :")

for item in result["results"]:
    print(f"  Index {item['index']} | Score : {item['relevance_score']:.4f}")
    print(f"  Texte : {item['document']['text']}")
    print()
```

### Format de la réponse

```json
{
  "model": "cohere/rerank-v3.5",
  "results": [
    {
      "document": {"text": "Paris est la capitale de la France..."},
      "index": 1,
      "relevance_score": 0.98
    },
    {
      "document": {"text": "La Tour Eiffel est le monument..."},
      "index": 3,
      "relevance_score": 0.72
    }
  ],
  "id": "gen-rerank-1234567890-abc",
  "usage": {
    "search_units": 1,
    "total_tokens": 150
  }
}
```

Le champ `relevance_score` est un score compris entre 0 et 1 indiquant la pertinence du document par rapport à la requête. Les résultats sont déjà triés par ordre décroissant de pertinence.

---

## 9. Audio

OpenRouter supporte deux modes d'utilisation de l'audio : l'envoi de fichiers audio en entrée pour transcription ou analyse, et la réception de réponses audio générées par le modèle [8].

### 9.1. Audio en entrée (Input)

Les fichiers audio doivent être **encodés en base64** et envoyés via le type de contenu `input_audio`. Les URLs directes ne sont pas supportées pour l'audio.

**Formats supportés :** `wav`, `mp3`, `aiff`, `aac`, `ogg`, `flac`, `m4a`, `pcm16`, `pcm24` (varie selon le modèle).

```python
import requests
import base64

# Lire et encoder le fichier audio en base64
with open("chemin/vers/audio.wav", "rb") as audio_file:
    base64_audio = base64.b64encode(audio_file.read()).decode("utf-8")

response = requests.post(
    "https://openrouter.ai/api/v1/chat/completions",
    headers={
        "Authorization": "Bearer VOTRE_CLE_API_OPENROUTER",
        "Content-Type": "application/json"
    },
    json={
        "model": "google/gemini-2.5-flash",  # Modèle supportant l'audio en entrée
        "messages": [
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": "Veuillez transcrire cet enregistrement audio."},
                    {
                        "type": "input_audio",
                        "input_audio": {
                            "data": base64_audio,
                            "format": "wav"
                        }
                    }
                ]
            }
        ]
    }
)

result = response.json()
print(result["choices"][0]["message"]["content"])
```

### 9.2. Audio en sortie (Output)

Pour recevoir une réponse audio, vous devez obligatoirement utiliser le **streaming** (`stream: True`). Spécifiez `["text", "audio"]` dans les `modalities` et configurez la voix et le format dans le paramètre `audio`.

**Options de configuration audio :**

| Option | Description | Valeurs exemples |
|---|---|---|
| `voice` | Voix pour la synthèse vocale | `alloy`, `echo`, `fable`, `onyx`, `nova`, `shimmer` |
| `format` | Format de l'audio de sortie | `wav`, `mp3`, `flac`, `opus`, `pcm16` |

```python
import requests
import json
import base64

url = "https://openrouter.ai/api/v1/chat/completions"
headers = {
    "Authorization": "Bearer VOTRE_CLE_API_OPENROUTER",
    "Content-Type": "application/json"
}

payload = {
    "model": "openai/gpt-4o-audio-preview",
    "messages": [{"role": "user", "content": "Dis bonjour en français de manière amicale."}],
    "modalities": ["text", "audio"],
    "audio": {
        "voice": "alloy",
        "format": "wav"
    },
    "stream": True
}

response = requests.post(url, headers=headers, json=payload, stream=True)

audio_chunks = []
transcript_parts = []

for line in response.iter_lines():
    if not line:
        continue
    decoded = line.decode("utf-8")
    if not decoded.startswith("data: "):
        continue
    data = decoded[6:]
    if data.strip() == "[DONE]":
        break
    try:
        chunk = json.loads(data)
        delta = chunk["choices"][0].get("delta", {})
        audio = delta.get("audio", {})
        if audio.get("data"):
            audio_chunks.append(audio["data"])
        if audio.get("transcript"):
            transcript_parts.append(audio["transcript"])
    except (json.JSONDecodeError, KeyError):
        continue

# Reconstituer la transcription
transcript = "".join(transcript_parts)
print(f"Transcription : {transcript}")

# Reconstituer et sauvegarder l'audio
if audio_chunks:
    full_audio_b64 = "".join(audio_chunks)
    audio_bytes = base64.b64decode(full_audio_b64)
    with open("reponse_audio.wav", "wb") as f:
        f.write(audio_bytes)
    print("Audio sauvegardé dans 'reponse_audio.wav'.")
```

### Format d'un chunk audio SSE

```json
{
  "choices": [
    {
      "delta": {
        "audio": {
          "data": "<chunk base64 de l'audio>",
          "transcript": "Bonjour"
        }
      }
    }
  ]
}
```

---

## 10. Gestion des erreurs

OpenRouter gère les erreurs différemment selon le moment où elles surviennent [1].

### Codes d'erreur HTTP

| Code | Signification | Cause courante |
|---|---|---|
| `400` | Bad Request | Paramètres invalides ou format incorrect |
| `401` | Unauthorized | Clé API invalide ou manquante |
| `402` | Payment Required | Crédits insuffisants |
| `404` | Not Found | Modèle inexistant ou non disponible |
| `429` | Too Many Requests | Limite de débit dépassée |
| `500` | Internal Server Error | Erreur interne d'OpenRouter |
| `502` | Bad Gateway | Erreur du fournisseur |
| `503` | Service Unavailable | Aucun fournisseur disponible |
| `529` | Provider Overloaded | Fournisseur temporairement surchargé |

### Erreurs avant le streaming

Si une erreur survient avant l'envoi de tokens, OpenRouter retourne un JSON standard :

```json
{
  "error": {
    "code": 400,
    "message": "Invalid model specified"
  }
}
```

### Erreurs en cours de streaming (Mid-Stream)

Si une erreur survient après que des tokens ont déjà été envoyés, elle est transmise comme un événement SSE avec `finish_reason: "error"` :

```json
{
  "id": "cmpl-abc123",
  "object": "chat.completion.chunk",
  "choices": [
    {
      "index": 0,
      "delta": {"content": ""},
      "finish_reason": "error"
    }
  ],
  "error": {
    "code": "server_error",
    "message": "Le fournisseur s'est déconnecté de manière inattendue."
  }
}
```

### Exemple de gestion robuste des erreurs

```python
import requests
import json

def appel_llm_robuste(prompt, model="openai/gpt-4o"):
    url = "https://openrouter.ai/api/v1/chat/completions"
    headers = {"Authorization": "Bearer VOTRE_CLE_API_OPENROUTER"}
    payload = {
        "model": model,
        "messages": [{"role": "user", "content": prompt}],
        "stream": True
    }

    try:
        response = requests.post(url, headers=headers, json=payload, stream=True)
        response.raise_for_status()  # Lève une exception pour les codes 4xx/5xx

        for line in response.iter_lines():
            if not line:
                continue
            decoded = line.decode("utf-8")
            if decoded.startswith(":"):
                continue  # Ignorer les commentaires SSE
            if decoded.startswith("data: "):
                data = decoded[6:]
                if data.strip() == "[DONE]":
                    break
                try:
                    chunk = json.loads(data)
                    # Vérifier les erreurs mid-stream
                    if "error" in chunk:
                        print(f"Erreur mid-stream : {chunk['error']['message']}")
                        return
                    if chunk.get("choices"):
                        delta = chunk["choices"][0].get("delta", {})
                        if delta.get("content"):
                            print(delta["content"], end="", flush=True)
                except json.JSONDecodeError:
                    continue

    except requests.exceptions.HTTPError as e:
        print(f"Erreur HTTP : {e.response.status_code} - {e.response.text}")
    except requests.exceptions.ConnectionError:
        print("Erreur de connexion. Vérifiez votre réseau.")
    except requests.exceptions.Timeout:
        print("La requête a expiré.")
```

---

## 11. Références

[1] [OpenRouter API Reference | Complete API Documentation](https://openrouter.ai/docs/api/reference/overview)

[2] [API Authentication | OpenRouter OAuth and API Keys](https://openrouter.ai/docs/api/reference/authentication)

[3] [API Streaming | Real-time Model Responses in OpenRouter](https://openrouter.ai/docs/api/reference/streaming)

[4] [API Parameters | Configure OpenRouter API Requests](https://openrouter.ai/docs/api/reference/parameters)

[5] [Embeddings API | Convert Text and Images to Vector Representations with OpenRouter](https://openrouter.ai/docs/api/reference/embeddings)

[6] [OpenRouter Image Generation | Complete Documentation](https://openrouter.ai/docs/guides/overview/multimodal/image-generation)

[7] [Submit a rerank request | OpenRouter | Documentation](https://openrouter.ai/docs/api/api-reference/rerank/create-rerank)

[8] [OpenRouter Audio | Complete Documentation](https://openrouter.ai/docs/guides/overview/multimodal/audio)

[9] [OpenRouter Quickstart Guide | Developer Documentation](https://openrouter.ai/docs/quickstart)
