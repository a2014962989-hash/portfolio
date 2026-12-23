"""Re-rank complete segments using both parts of each cue and phrase evidence."""
from collections import Counter
import re,math

def terms(text):
    words=re.findall(r'[一-鿿a-z0-9]+',text.lower())
    return {word[i:i+2] for word in words for i in range(len(word)-1)}

def rank(units,similarity,query):
    """Use the two subtitle fields together for lexical coverage, then add the semantic score."""
    cues=[terms(q)|terms(a) for start,end,q,a in units]
    count=Counter(t for row in cues for t in row)
    weights={t:math.log1p(len(units)/count[t]) for t in terms(query) if count[t]}
    total=sum(weights.values()) or 1
    result=[]
    for i,cue in enumerate(cues):
        coverage=sum(v for w,v in weights.items() if w in cue)/total
        result.append((round(.64*similarity[i]+.36*coverage,6),i))
    return sorted(result,reverse=True)


if __name__ == "__main__":
    # Replay the recorded similarities without downloading a model or sending a request.
    import json
    from pathlib import Path

    record = Path(__file__).with_name("record.js").read_text("utf-8")
    data = json.loads(record.split(" = ", 1)[1].split(";\nconst codeExamples", 1)[0])
    for example in data["examples"]:
        if "lines" not in example:
            continue
        units = example["lines"]
        for item in example["results"]:
            ranking = rank(units, item["semantic"], item["q"])
            score, selected = ranking[0]
            start, end = units[selected][:2]
            assert selected == item["unit"]
            assert item["range"] == {"startMs": round(1000*start), "endMs": round(1000*end)}
            print(item["q"], start, end, "seconds")
