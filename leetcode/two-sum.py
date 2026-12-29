"""LeetCode 1 - Two Sum.

Return indices of the two numbers that add up to target.
Time: O(n), Space: O(n).
"""


def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []
