"""LeetCode 238 - Product of Array Except Self.

Time: O(n), Space: O(1) extra.
"""


def product_except_self(nums: list[int]) -> list[int]:
    result = [1] * len(nums)
    prefix = 1
    for i, num in enumerate(nums):
        result[i] = prefix
        prefix *= num
    suffix = 1
    for i in range(len(nums) - 1, -1, -1):
        result[i] *= suffix
        suffix *= nums[i]
    return result
