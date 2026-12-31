"""LeetCode 242 - Valid Anagram.

Time: O(n), Space: O(n).
"""

from collections import Counter


def is_anagram(s: str, t: str) -> bool:
    return Counter(s) == Counter(t)
