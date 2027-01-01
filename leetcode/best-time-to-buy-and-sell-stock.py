"""LeetCode 121 - Best Time to Buy and Sell Stock.

Track the lowest price seen so far and the best profit from selling
at each subsequent price.

Time: O(n), Space: O(1).
"""


def max_profit(prices: list[int]) -> int:
    lowest = float("inf")
    best = 0
    for price in prices:
        lowest = min(lowest, price)
        best = max(best, price - lowest)
    return best
