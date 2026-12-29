"""LeetCode 49 - Group Anagrams.

Time: O(n * k log k), Space: O(n * k).
"""

from collections import defaultdict


def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    for word in strs:
        groups[tuple(sorted(word))].append(word)
    return list(groups.values())
