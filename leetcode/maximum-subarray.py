"""LeetCode 53 - Maximum Subarray (Kadane algorithm).

Time: O(n), Space: O(1).
"""


def max_sub_array(nums: list[int]) -> int:
    best = current = nums[0]
    for num in nums[1:]:
        current = max(num, current + num)
        best = max(best, current)
    return best
