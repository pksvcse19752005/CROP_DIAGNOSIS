import json
import os

# load schemes data from JSON file
SCHEMES_PATH = os.path.join(os.path.dirname(__file__), "schemes.json")
with open(SCHEMES_PATH, "r", encoding="utf-8") as f:
    SCHEMES = json.load(f)


def search_schemes(query: str, lang: str = "en-IN"):
    """Return list of schemes matching query (case-insensitive)"""
    if not query:
        return SCHEMES
    q = query.lower()
    results = []
    for s in SCHEMES:
        # keywords
        for k in s.get("keywords", []):
            if q in k.lower():
                results.append(s)
                break
        else:
            # name match
            if q in s.get("name", "").lower():
                results.append(s)
                continue
            # fullName match
            fn = s.get("fullName")
            if isinstance(fn, dict):
                if q in fn.get(lang, "").lower():
                    results.append(s)
                    continue
            elif isinstance(fn, str) and q in fn.lower():
                results.append(s)
                continue
    return results
