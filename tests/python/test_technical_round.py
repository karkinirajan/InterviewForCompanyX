"""Check the curated bank and executable Python solutions."""
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "src/data/technical-problems.ts"
ENTRY = re.compile(r'\{title:"([^"]+)",topic:"([^"]+)",language:"(Python|TypeScript)".*?code:`(.*?)`\}', re.S)


def test_question_counts_and_no_duplicates():
    theory = json.loads((ROOT / "src/data/technical-theory.json").read_text())
    assert Counter(x["topic"] for x in theory) == {
        "Backend & Python": 60, "Frontend: React, Next.js & TypeScript": 50,
        "Full-stack development": 40, "DevOps, cloud & security": 60,
        "Databases & DBMS": 25, "LLMs, RAG & AI engineering": 15,
        "Project architecture & system design": 20,
    }
    assert all(x["question"] and x["answer"] for x in theory)
    source = (ROOT / "content/technical-round/theory.txt").read_text().splitlines()
    rows = [line.split("|", 1) for line in source if "|" in line]
    assert rows == [[x["question"], x["answer"]] for x in theory]
    entries = ENTRY.findall(SOURCE.read_text())
    assert Counter(e[2] for e in entries) == {"Python": 100, "TypeScript": 20}
    assert len({(e[0], e[2]) for e in entries}) == len(entries)
    for title, _, language, code in entries:
        if language == "Python":
            compile(code, title, "exec")


def test_selected_python_examples():
    namespace = {}
    for title, _, language, code in ENTRY.findall(SOURCE.read_text()):
        if language == "Python":
            exec(compile(code, title, "exec"), namespace)  # noqa: S102
    assert namespace["two_sum"]([2, 7, 11], 9) == (0, 1)
    assert namespace["three_sum"]([-1, 0, 1, 2, -1, -4]) == [[-1, -1, 2], [-1, 0, 1]]
    assert namespace["trap_water"]([0, 1, 0, 2]) == 1
    assert namespace["search_rotated"]([4, 5, 6, 7, 0, 1, 2], 0) == 4
    assert namespace["longest_unique"]("abba") == 2
    assert namespace["min_subarray_len"](7, [2, 3, 1, 2, 4, 3]) == 2
    assert namespace["find_duplicate"]([1, 3, 4, 2, 2]) == 2
    assert namespace["eval_rpn"](["-7", "3", "/"]) == -2
    assert namespace["product_except_self"]([1, 2, 0, 4]) == [0, 0, 8, 0]
    assert namespace["valid_parentheses"]("([])")
    assert not namespace["valid_parentheses"]("([)]")
    assert namespace["ship_capacity"]([1, 2, 3, 1, 1], 4) == 3
