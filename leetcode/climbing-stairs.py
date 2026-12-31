"""LeetCode 70 - Climbing Stairs.

Time: O(n), Space: O(1).
"""


def climb_stairs(n: int) -> int:
    a, b = 1, 1
    for _ in range(n):
        a, b = b, a + b
    return a
