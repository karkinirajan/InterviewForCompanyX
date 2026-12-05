export type Problem = { title: string; topic: string; language: "Python" | "TypeScript"; prompt: string; steps: string; code: string; complexity: string };
export const problems: Problem[] = [
{title:"Two Sum",topic:"Arrays & hashing",language:"Python",prompt:"Given integers and a target, return indices of two distinct entries whose sum equals the target, or None. Example: [2,7,11,15], 9 → (0,1).",steps:"Scan once; for each number look up its complement in a map of previously seen values.",complexity:"O(n) time and O(n) space.",code:`def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return (seen[target - x], i)
        seen[x] = i
    return None`},
{title:"Contains Duplicate",topic:"Arrays & hashing",language:"Python",prompt:"Return whether an array contains a repeated value. Example: [1,2,3,1] → true.",steps:"Put each value in a set. If it is already present, return true.",complexity:"O(n) expected time and O(n) space.",code:`def contains_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False`},
{title:"Valid Anagram",topic:"Arrays & hashing",language:"Python",prompt:"Determine whether two strings contain the same characters with the same counts. Example: listen, silent → true.",steps:"Count characters in each string and compare the counts.",complexity:"O(n + m) time and O(k) space for k distinct characters.",code:`from collections import Counter

def is_anagram(a, b):
    return Counter(a) == Counter(b)`},
{title:"Product Except Self",topic:"Arrays & hashing",language:"Python",prompt:"Return an array where position i contains the product of every input except nums[i], without division. Example: [1,2,3,4] → [24,12,8,6].",steps:"Store products to the left, then multiply by products accumulated from the right.",complexity:"O(n) time, O(1) auxiliary space excluding the output.",code:`def product_except_self(nums):
    out = [1] * len(nums)
    left = 1
    for i, x in enumerate(nums):
        out[i] = left
        left *= x
    right = 1
    for i in range(len(nums) - 1, -1, -1):
        out[i] *= right
        right *= nums[i]
    return out`},
{title:"Valid Palindrome",topic:"Two pointers",language:"Python",prompt:"Check whether a string is a palindrome considering only alphanumeric characters and ignoring case. Example: A man, a plan, a canal: Panama → true.",steps:"Move inward from both ends, skipping punctuation; reject the first unequal pair.",complexity:"O(n) time and O(1) auxiliary space.",code:`def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if not s[left].isalnum():
            left += 1
        elif not s[right].isalnum():
            right -= 1
        elif s[left].lower() != s[right].lower():
            return False
        else:
            left += 1
            right -= 1
    return True`},
{title:"Two Sum in Sorted Array",topic:"Two pointers",language:"Python",prompt:"Given a sorted array, find zero-based indices of two numbers that add to a target; return None if absent. Example: [1,2,4,8], 6 → (1,2).",steps:"Compare the outer pair with the target; move the left pointer up for a small sum, otherwise move the right down.",complexity:"O(n) time and O(1) space.",code:`def two_sum_sorted(nums, target):
    l, r = 0, len(nums) - 1
    while l < r:
        total = nums[l] + nums[r]
        if total == target:
            return (l, r)
        if total < target:
            l += 1
        else:
            r -= 1
    return None`},
{title:"Valid Parentheses",topic:"Stack",language:"Python",prompt:"Check whether a string of parentheses, brackets and braces is balanced and properly nested. Example: ([]) → true; ([)] → false.",steps:"Push opening characters; each closing character must match the top. The stack must end empty.",complexity:"O(n) time and O(n) space.",code:`def valid_parentheses(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in '([{':
            stack.append(ch)
        elif ch not in pairs or not stack or stack.pop() != pairs[ch]:
            return False
    return not stack`},
{title:"Binary Search",topic:"Binary search",language:"Python",prompt:"Find target in an ascending sorted array and return its index, or -1. Example: [1,3,8], 8 → 2.",steps:"Compare the middle element with the target, then discard the half that cannot contain it.",complexity:"O(log n) time and O(1) space.",code:`def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`},
{title:"Longest Substring Without Repeats",topic:"Sliding window",language:"Python",prompt:"Return the length of the longest contiguous substring containing no repeated character. Example: abba → 2.",steps:"Track each character's last position. Move the left edge past a repeated character when necessary.",complexity:"O(n) time and O(k) space for k distinct characters.",code:`def longest_unique(s):
    last = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last:
            left = max(left, last[ch] + 1)
        last[ch] = right
        best = max(best, right - left + 1)
    return best`},
{title:"Reverse Linked List",topic:"Linked list",language:"Python",prompt:"Reverse a singly linked list and return the new head. Each node has a next attribute. Example: 1 → 2 → 3 becomes 3 → 2 → 1.",steps:"Save the next node, reverse the current link, then advance both pointers.",complexity:"O(n) time and O(1) space.",code:`def reverse_list(head):
    previous = None
    while head:
        following = head.next
        head.next = previous
        previous, head = head, following
    return previous`},
{title:"Linked List Cycle",topic:"Linked list",language:"Python",prompt:"Determine whether a singly linked list has a cycle. Example: a node whose next link points to itself has a cycle.",steps:"Advance slow by one and fast by two; if they meet there is a cycle. Stop when fast reaches the end.",complexity:"O(n) time and O(1) space.",code:`def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`},
{title:"Maximum Depth of Binary Tree",topic:"Trees",language:"Python",prompt:"Return the maximum number of nodes on a root-to-leaf path. Nodes expose left and right. A single-node tree has depth 1.",steps:"An empty tree has depth zero; otherwise take one plus the greater child depth.",complexity:"O(n) time and O(h) call-stack space, where h is tree height.",code:`def max_depth(root):
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`},
{title:"Invert Binary Tree",topic:"Trees",language:"Python",prompt:"Swap every node's left and right children and return the root. Example: root 1 with children 2 and 3 becomes root 1 with children 3 and 2.",steps:"Recursively invert both subtrees, then swap them at the current node.",complexity:"O(n) time and O(h) call-stack space.",code:`def invert_tree(root):
    if root is None:
        return None
    root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root`},
{title:"Two Sum",topic:"Arrays & hashing",language:"TypeScript",prompt:"Return the indices of two distinct numbers summing to target, or null. Example: [2,7,11,15], 9 → [0,1].",steps:"Store each visited value and its index; check the complement before adding the current value.",complexity:"O(n) expected time and O(n) space.",code:`function twoSum(nums: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const j = seen.get(target - nums[i]);
    if (j !== undefined) return [j, i];
    seen.set(nums[i], i);
  }
  return null;
}`},
{title:"Binary Search",topic:"Binary search",language:"TypeScript",prompt:"Find a target in a sorted ascending array, or return -1. Example: [1,3,8], 8 → 2.",steps:"Compare the middle value and keep only the half that can contain the target.",complexity:"O(log n) time and O(1) space.",code:`function binarySearch(nums: number[], target: number): number {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`},
{title:"Best Time to Buy and Sell Stock",topic:"Arrays & hashing",language:"Python",prompt:"Given daily prices, return the largest profit from one buy followed by one sell. Return 0 if no profit is possible. Example: [7,1,5,3,6,4] → 5.",steps:"Track the smallest earlier price and update the best profit for each day.",complexity:"O(n) time and O(1) space.",code:`def max_profit(prices):
    low = float('inf')
    best = 0
    for price in prices:
        low = min(low, price)
        best = max(best, price - low)
    return best`},
{title:"Maximum Subarray",topic:"Arrays & hashing",language:"Python",prompt:"Given a nonempty integer array, return the maximum sum of any nonempty contiguous subarray. Example: [-2,1,-3,4,-1,2,1,-5,4] → 6.",steps:"At each position either extend the previous subarray or start a new one; retain the best sum seen.",complexity:"O(n) time and O(1) space.",code:`def max_subarray(nums):
    current = best = nums[0]
    for x in nums[1:]:
        current = max(x, current + x)
        best = max(best, current)
    return best`},
{title:"Missing Number",topic:"Arrays & hashing",language:"Python",prompt:"Given n distinct integers from 0 through n, return the missing value. Example: [3,0,1] → 2.",steps:"Subtract the sum of the array from the sum of 0 through n.",complexity:"O(n) time and O(1) auxiliary space.",code:`def missing_number(nums):
    n = len(nums)
    return n * (n + 1) // 2 - sum(nums)`},
{title:"Majority Element",topic:"Arrays & hashing",language:"Python",prompt:"A nonempty array has an element appearing more than half the time. Return that element. Example: [2,2,1,2] → 2.",steps:"Cancel different values in pairs. The guaranteed majority survives as the candidate.",complexity:"O(n) time and O(1) space.",code:`def majority_element(nums):
    candidate = None
    count = 0
    for x in nums:
        if count == 0:
            candidate = x
        count += 1 if x == candidate else -1
    return candidate`},
{title:"Move Zeroes",topic:"Two pointers",language:"Python",prompt:"Move zeroes to the end of an array in place while retaining the order of nonzero values. Return the array. Example: [0,1,0,3] → [1,3,0,0].",steps:"Write each nonzero value at the next available position, then fill the remainder with zeros.",complexity:"O(n) time and O(1) auxiliary space.",code:`def move_zeroes(nums):
    write = 0
    for x in nums:
        if x != 0:
            nums[write] = x
            write += 1
    while write < len(nums):
        nums[write] = 0
        write += 1
    return nums`},
{title:"Remove Duplicates from Sorted Array",topic:"Two pointers",language:"Python",prompt:"Given a sorted array, overwrite its prefix with distinct values and return the prefix length. Example: [1,1,2] → 2, with prefix [1,2].",steps:"Keep a write index and copy a value only when it differs from the last written value.",complexity:"O(n) time and O(1) space.",code:`def remove_duplicates(nums):
    write = 0
    for x in nums:
        if write == 0 or nums[write - 1] != x:
            nums[write] = x
            write += 1
    return write`},
{title:"Container With Most Water",topic:"Two pointers",language:"Python",prompt:"Given nonnegative heights, choose two lines maximizing width times the smaller height. Example: [1,8,6,2,5,4,8,3,7] → 49.",steps:"Start at both ends. Record the area, then move the shorter line inward since moving the taller one cannot improve that limiting height.",complexity:"O(n) time and O(1) space.",code:`def max_area(height):
    left, right, best = 0, len(height) - 1, 0
    while left < right:
        best = max(best, (right - left) * min(height[left], height[right]))
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best`},
{title:"Squares of a Sorted Array",topic:"Two pointers",language:"Python",prompt:"Return squares of a nondecreasing integer array in nondecreasing order. Example: [-4,-1,0,3,10] → [0,1,9,16,100].",steps:"The largest square is at one end. Fill the output from right to left, moving the chosen pointer.",complexity:"O(n) time and O(n) output space.",code:`def sorted_squares(nums):
    out = [0] * len(nums)
    left, right = 0, len(nums) - 1
    for i in range(len(nums) - 1, -1, -1):
        if abs(nums[left]) > abs(nums[right]):
            out[i] = nums[left] ** 2
            left += 1
        else:
            out[i] = nums[right] ** 2
            right -= 1
    return out`},
{title:"First Bad Version",topic:"Binary search",language:"Python",prompt:"Versions 1 through n are ordered: once a version is bad all later ones are bad. Given is_bad(v) and at least one bad version, return the first bad version.",steps:"Keep the first bad version within [lo, hi]. When mid is bad keep it; otherwise discard it and all earlier versions.",complexity:"O(log n) calls and O(1) space.",code:`def first_bad_version(n, is_bad):
    lo, hi = 1, n
    while lo < hi:
        mid = (lo + hi) // 2
        if is_bad(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`},
{title:"Search Insert Position",topic:"Binary search",language:"Python",prompt:"Given a sorted array of distinct integers and a target, return its index or the index where it should be inserted. Example: [1,3,5,6], 2 → 1.",steps:"Find the first position whose value is not less than target using a half-open search interval.",complexity:"O(log n) time and O(1) space.",code:`def search_insert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`},
{title:"Search a Rotated Sorted Array",topic:"Binary search",language:"Python",prompt:"An ascending array of distinct integers was rotated. Return the index of target or -1. Example: [4,5,6,7,0,1,2], 0 → 4.",steps:"At least one half is sorted. Determine whether target lies in that half, then discard the other half.",complexity:"O(log n) time and O(1) space.",code:`def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        elif nums[mid] < target <= nums[hi]:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`},
{title:"Find Minimum in Rotated Array",topic:"Binary search",language:"Python",prompt:"Return the minimum in a nonempty rotated ascending array of distinct values. Example: [3,4,5,1,2] → 1.",steps:"Compare the midpoint to the right endpoint; the minimum must lie in the half containing the rotation.",complexity:"O(log n) time and O(1) space.",code:`def find_min(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]`},
{title:"Daily Temperatures",topic:"Stack",language:"Python",prompt:"For each day's temperature return how many days until a warmer day, or 0. Example: [73,74,75,71,69,72,76,73] → [1,1,4,2,1,1,0,0].",steps:"Maintain indices of unresolved days in a decreasing stack. A warmer value resolves each smaller top.",complexity:"O(n) time and O(n) space.",code:`def daily_temperatures(temps):
    result = [0] * len(temps)
    stack = []
    for i, value in enumerate(temps):
        while stack and temps[stack[-1]] < value:
            j = stack.pop()
            result[j] = i - j
        stack.append(i)
    return result`},
{title:"Evaluate Reverse Polish Notation",topic:"Stack",language:"Python",prompt:"Evaluate valid postfix tokens containing integers and +, -, *, /. Integer division truncates toward zero. Example: [2,1,+,3,*] → 9.",steps:"Push integers; for an operator pop right then left, apply the operation and push the result.",complexity:"O(n) time and O(n) space.",code:`def eval_rpn(tokens):
    stack = []
    for token in tokens:
        if token not in ('+', '-', '*', '/'):
            stack.append(int(token))
            continue
        b, a = stack.pop(), stack.pop()
        if token == '+': stack.append(a + b)
        elif token == '-': stack.append(a - b)
        elif token == '*': stack.append(a * b)
        else:
            # Integer arithmetic avoids float rounding for large values.
            stack.append((abs(a) // abs(b)) * (-1 if (a < 0) != (b < 0) else 1))
    return stack[-1]`},
{title:"Maximum Sum Subarray of Size K",topic:"Sliding window",language:"Python",prompt:"Given integers and 1 ≤ k ≤ n, return the largest sum of any contiguous subarray of length k. Example: [2,1,5,1,3,2], 3 → 9.",steps:"Sum the first window, then subtract the departing value and add the entering value for each shift.",complexity:"O(n) time and O(1) auxiliary space.",code:`def max_window_sum(nums, k):
    current = sum(nums[i] for i in range(k))
    best = current
    for i in range(k, len(nums)):
        current += nums[i] - nums[i - k]
        best = max(best, current)
    return best`},
{title:"Minimum Size Subarray Sum",topic:"Sliding window",language:"Python",prompt:"Given positive integers and a positive target, return the shortest length of a contiguous subarray with sum at least target, or 0 if none. Example: 7, [2,3,1,2,4,3] → 2.",steps:"Expand the right edge; while the sum meets the target, record the length and shrink from the left.",complexity:"O(n) time and O(1) space.",code:`def min_subarray_len(target, nums):
    left = total = 0
    best = len(nums) + 1
    for right, x in enumerate(nums):
        total += x
        while total >= target:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return 0 if best > len(nums) else best`},
{title:"Diameter of Binary Tree",topic:"Trees",language:"Python",prompt:"Return the maximum number of edges on a path between any two nodes in a binary tree. Nodes have left and right attributes.",steps:"A postorder traversal returns height; the longest path through each node is its left height plus its right height.",complexity:"O(n) time and O(h) call-stack space.",code:`def diameter(root):
    best = 0
    def height(node):
        nonlocal best
        if node is None:
            return 0
        left, right = height(node.left), height(node.right)
        best = max(best, left + right)
        return 1 + max(left, right)
    height(root)
    return best`},
{title:"Same Binary Tree",topic:"Trees",language:"Python",prompt:"Return whether two binary trees have the same structure and node values. Nodes expose val, left and right.",steps:"Both empty nodes match; otherwise compare values and recursively compare corresponding children.",complexity:"O(n) time and O(h) call-stack space.",code:`def same_tree(a, b):
    if a is None or b is None:
        return a is b
    return a.val == b.val and same_tree(a.left, b.left) and same_tree(a.right, b.right)`},
{title:"Binary Tree Level Order",topic:"Trees",language:"Python",prompt:"Return a list of levels from top to bottom, each containing node values from left to right. Empty tree returns [].",steps:"Use a queue and process exactly the current queue length for each level.",complexity:"O(n) time and O(w) queue space, where w is maximum width.",code:`from collections import deque

def level_order(root):
    if root is None:
        return []
    queue, result = deque([root]), []
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
        result.append(level)
    return result`},
{title:"Validate Binary Search Tree",topic:"Trees",language:"Python",prompt:"Return whether every node of a binary tree satisfies strict BST ordering. Duplicate values are not allowed.",steps:"Pass an exclusive lower and upper bound down the tree, tightening a bound at each node.",complexity:"O(n) time and O(h) call-stack space.",code:`def is_valid_bst(root):
    def valid(node, low, high):
        if node is None: return True
        if not low < node.val < high: return False
        return valid(node.left, low, node.val) and valid(node.right, node.val, high)
    return valid(root, float('-inf'), float('inf'))`},
{title:"Contains Duplicate",topic:"Arrays & hashing",language:"TypeScript",prompt:"Return true if any integer appears twice. Example: [1,2,3,1] → true.",steps:"Compare array length with the number of distinct values in a Set.",complexity:"O(n) expected time and O(n) space.",code:`function containsDuplicate(nums: number[]): boolean {
  return new Set(nums).size !== nums.length;
}`},
{title:"Valid Anagram",topic:"Arrays & hashing",language:"TypeScript",prompt:"For lowercase English strings, return whether both contain the same letters with the same multiplicities. Example: anagram, nagaram → true.",steps:"Count each character in the first string; subtract counts for the second and reject a negative count.",complexity:"O(n + m) time and O(1) space for the fixed alphabet.",code:`function isAnagram(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const count = new Map<string, number>();
  for (const c of a) count.set(c, (count.get(c) ?? 0) + 1);
  for (const c of b) {
    const n = (count.get(c) ?? 0) - 1;
    if (n < 0) return false;
    count.set(c, n);
  }
  return true;
}`},
{title:"Valid Parentheses",topic:"Stack",language:"TypeScript",prompt:"Given a string containing only ()[]{} characters, determine if brackets are properly nested. Example: ()[]{} → true; ([)] → false.",steps:"Push opening brackets and verify that each closing bracket matches the top; require an empty stack at the end.",complexity:"O(n) time and O(n) space.",code:`function validParentheses(s: string): boolean {
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  const stack: string[] = [];
  for (const c of s) {
    if ('([{'.includes(c)) stack.push(c);
    else if (stack.pop() !== pairs[c]) return false;
  }
  return stack.length === 0;
}`},
{title:"Best Time to Buy and Sell Stock",topic:"Arrays & hashing",language:"TypeScript",prompt:"Given prices by day, return the best profit from one buy followed by one sale, or 0. Example: [7,1,5,3,6,4] → 5.",steps:"Track the minimum seen price and update the best profit each day.",complexity:"O(n) time and O(1) space.",code:`function maxProfit(prices: number[]): number {
  let low = Infinity, best = 0;
  for (const p of prices) {
    low = Math.min(low, p);
    best = Math.max(best, p - low);
  }
  return best;
}`},
{title:"Maximum Subarray",topic:"Arrays & hashing",language:"TypeScript",prompt:"Given a nonempty integer array, return the largest sum of a nonempty contiguous subarray. Example: [-2,1,-3,4,-1,2,1] → 6.",steps:"For each value, choose whether to start a subarray or extend the previous one.",complexity:"O(n) time and O(1) space.",code:`function maxSubarray(nums: number[]): number {
  let current = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}`},
{title:"Move Zeroes",topic:"Two pointers",language:"TypeScript",prompt:"Move all zeros to the end in place while preserving nonzero order. Return the array. Example: [0,1,0,3] → [1,3,0,0].",steps:"Write nonzero elements at the front, then fill the remaining positions with zeros.",complexity:"O(n) time and O(1) extra space.",code:`function moveZeroes(nums: number[]): number[] {
  let write = 0;
  for (const n of nums) if (n !== 0) nums[write++] = n;
  while (write < nums.length) nums[write++] = 0;
  return nums;
}`},
{title:"Remove Duplicates from Sorted Array",topic:"Two pointers",language:"TypeScript",prompt:"Overwrite a sorted array prefix with its distinct values and return the prefix length. Example: [1,1,2] → 2 with prefix [1,2].",steps:"Copy only values that differ from the previous written value.",complexity:"O(n) time and O(1) space.",code:`function removeDuplicates(nums: number[]): number {
  let write = 0;
  for (const n of nums) {
    if (write === 0 || nums[write - 1] !== n) nums[write++] = n;
  }
  return write;
}`},
{title:"Search Insert Position",topic:"Binary search",language:"TypeScript",prompt:"Return the index of a target in a sorted distinct array, or the position where it belongs. Example: [1,3,5,6], 2 → 1.",steps:"Find the first index with value at least target in a half-open interval.",complexity:"O(log n) time and O(1) space.",code:`function searchInsert(nums: number[], target: number): number {
  let lo = 0, hi = nums.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`},
{title:"Longest Substring Without Repeats",topic:"Sliding window",language:"TypeScript",prompt:"Return the length of the longest substring without repeating characters. Input consists of ASCII characters. Example: abba → 2.",steps:"Store the last index of each character and move the left boundary past repeats.",complexity:"O(n) time and O(k) space for k distinct characters.",code:`function longestUnique(s: string): number {
  const last = new Map<string, number>();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    left = Math.max(left, (last.get(s[right]) ?? -1) + 1);
    last.set(s[right], right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`},
{title:"Maximum Sum Window",topic:"Sliding window",language:"TypeScript",prompt:"Given integers and 1 ≤ k ≤ n, return the maximum sum of a contiguous window of length k. Example: [2,1,5,1,3,2], 3 → 9.",steps:"Sum the first window, then subtract the outgoing value and add the incoming one.",complexity:"O(n) time and O(1) auxiliary space.",code:`function maxWindowSum(nums: number[], k: number): number {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i-k];
    best = Math.max(best, sum);
  }
  return best;
}`},
{title:"Product Except Self",topic:"Arrays & hashing",language:"TypeScript",prompt:"Return products of all values except each index, without division. Example: [1,2,3,4] → [24,12,8,6].",steps:"Store prefix products, then multiply them by suffix products in a reverse pass.",complexity:"O(n) time and O(1) auxiliary space excluding output.",code:`function productExceptSelf(nums: number[]): number[] {
  const out = new Array<number>(nums.length).fill(1);
  let prefix = 1;
  for (let i = 0; i < nums.length; i++) { out[i] = prefix; prefix *= nums[i]; }
  let suffix = 1;
  for (let i = nums.length - 1; i >= 0; i--) { out[i] *= suffix; suffix *= nums[i]; }
  return out;
}`},
{title:"Missing Number",topic:"Arrays & hashing",language:"TypeScript",prompt:"Given n distinct integers in the range 0 through n, return the missing integer. Example: [3,0,1] → 2.",steps:"Subtract the sum of the input from n(n+1)/2. Assume values fit safely in JavaScript numbers.",complexity:"O(n) time and O(1) space.",code:`function missingNumber(nums: number[]): number {
  const n = nums.length;
  return n * (n + 1) / 2 - nums.reduce((a, b) => a + b, 0);
}`},
{title:"Two Sum in Sorted Array",topic:"Two pointers",language:"TypeScript",prompt:"Return zero-based indices of two distinct values summing to target in a sorted array, or null. Example: [1,2,4,8], 6 → [1,2].",steps:"Move the left pointer if the sum is too small, otherwise move the right pointer.",complexity:"O(n) time and O(1) space.",code:`function sortedTwoSum(nums: number[], target: number): [number, number] | null {
  let left = 0, right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) left++; else right--;
  }
  return null;
}`},
{title:"Container With Most Water",topic:"Two pointers",language:"TypeScript",prompt:"Given nonnegative heights, find the largest area between two lines. Example: [1,8,6,2,5,4,8,3,7] → 49.",steps:"Record the area at both ends and move the shorter line inward.",complexity:"O(n) time and O(1) space.",code:`function maxArea(height: number[]): number {
  let left = 0, right = height.length - 1, best = 0;
  while (left < right) {
    best = Math.max(best, (right-left) * Math.min(height[left], height[right]));
    if (height[left] < height[right]) left++; else right--;
  }
  return best;
}`},
{title:"First Bad Version",topic:"Binary search",language:"TypeScript",prompt:"Versions 1..n are ordered and at least one is bad; all versions after a bad one are bad. Given isBad, return the first bad version.",steps:"Binary-search the first true value, retaining the midpoint when it is bad.",complexity:"O(log n) calls and O(1) space.",code:`function firstBad(n: number, isBad: (version: number) => boolean): number {
  let lo = 1, hi = n;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (isBad(mid)) hi = mid; else lo = mid + 1;
  }
  return lo;
}`},
{title:"Reverse a Linked List",topic:"Linked list",language:"TypeScript",prompt:"Reverse a singly linked list and return its head. Example: 1 → 2 → 3 becomes 3 → 2 → 1.",steps:"Save the next link before reversing it; move the previous and current pointers forward.",complexity:"O(n) time and O(1) space.",code:`type ListNode = { val: number; next: ListNode | null };
function reverseList(head: ListNode | null): ListNode | null {
  let previous: ListNode | null = null;
  while (head) {
    const next: ListNode | null = head.next;
    head.next = previous;
    previous = head;
    head = next;
  }
  return previous;
}`},
{title:"Maximum Depth of Binary Tree",topic:"Trees",language:"TypeScript",prompt:"Return the maximum number of nodes in a root-to-leaf path. An empty tree has depth 0.",steps:"Recursively calculate each child's depth and add one for the current node.",complexity:"O(n) time and O(h) call-stack space.",code:`type TreeNode = { val: number; left: TreeNode | null; right: TreeNode | null };
function maxDepth(root: TreeNode | null): number {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`},
{title:"Invert Binary Tree",topic:"Trees",language:"TypeScript",prompt:"Swap the left and right children at every node and return the root.",steps:"Invert both child subtrees recursively and exchange them at the current node.",complexity:"O(n) time and O(h) call-stack space.",code:`type TreeNode = { val: number; left: TreeNode | null; right: TreeNode | null };
function invertTree(root: TreeNode | null): TreeNode | null {
  if (!root) return null;
  const left = invertTree(root.left);
  root.left = invertTree(root.right);
  root.right = left;
  return root;
}`},
{title:"Merge Two Sorted Lists",topic:"Linked list",language:"Python",prompt:"Given heads of two sorted linked lists, merge them into one sorted list using their existing nodes and return its head. Nodes have val and next.",steps:"Use a dummy head and repeatedly append the smaller front node; append the remaining list at the end.",complexity:"O(n+m) time and O(1) auxiliary space.",code:`def merge_lists(a, b):
    class Dummy:
        next = None
    dummy = tail = Dummy()
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next`},
{title:"Middle of Linked List",topic:"Linked list",language:"Python",prompt:"Return the middle node of a singly linked list; if there are two middles, return the second. Example: 1 → 2 → 3 → 4 returns node 3.",steps:"Move a slow pointer one step and a fast pointer two steps until fast reaches the end.",complexity:"O(n) time and O(1) space.",code:`def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`},
{title:"Remove Nth Node From End",topic:"Linked list",language:"Python",prompt:"Remove the nth node from the end of a singly linked list and return the head. Assume 1 ≤ n ≤ list length.",steps:"Advance a fast pointer n nodes ahead. Move both pointers until fast reaches the end; unlink the node after slow.",complexity:"O(n) time and O(1) space.",code:`def remove_nth(head, n):
    class Dummy:
        def __init__(self, next): self.next = next
    dummy = Dummy(head)
    slow = fast = dummy
    for _ in range(n): fast = fast.next
    while fast.next:
        slow, fast = slow.next, fast.next
    slow.next = slow.next.next
    return dummy.next`},
{title:"Intersection of Two Linked Lists",topic:"Linked list",language:"Python",prompt:"Return the shared node where two acyclic singly linked lists intersect, or None. Intersection means identical nodes, not equal values.",steps:"Switch each pointer to the other list's head after reaching its end; both traverse equal total distance.",complexity:"O(n+m) time and O(1) space.",code:`def intersection(a, b):
    p, q = a, b
    while p is not q:
        p = p.next if p else b
        q = q.next if q else a
    return p`},
{title:"Balanced Binary Tree",topic:"Trees",language:"Python",prompt:"Return whether each node's left and right subtree heights differ by at most one.",steps:"Return subtree height bottom-up; propagate -1 immediately when a subtree is unbalanced.",complexity:"O(n) time and O(h) call-stack space.",code:`def is_balanced(root):
    def height(node):
        if node is None: return 0
        left = height(node.left)
        right = height(node.right)
        if left < 0 or right < 0 or abs(left - right) > 1: return -1
        return 1 + max(left, right)
    return height(root) >= 0`},
{title:"Lowest Common Ancestor in BST",topic:"Trees",language:"Python",prompt:"Given a BST and two existing nodes p and q, return their lowest common ancestor. Values are distinct.",steps:"If both values are smaller move left; if both are larger move right; otherwise the current node is the split point.",complexity:"O(h) time and O(1) space.",code:`def bst_lca(root, p, q):
    while root:
        if p.val < root.val and q.val < root.val: root = root.left
        elif p.val > root.val and q.val > root.val: root = root.right
        else: return root
    return None`},
{title:"Binary Tree Inorder Traversal",topic:"Trees",language:"Python",prompt:"Return a binary tree's values in left, root, right order without recursion. An empty tree returns [].",steps:"Push the left spine, visit its last node, then follow its right child and repeat.",complexity:"O(n) time and O(h) stack space excluding output.",code:`def inorder(root):
    result, stack = [], []
    while root or stack:
        while root:
            stack.append(root)
            root = root.left
        root = stack.pop()
        result.append(root.val)
        root = root.right
    return result`},
{title:"Kth Smallest Element in a BST",topic:"Trees",language:"Python",prompt:"Given a BST with unique values and valid 1-indexed k, return the kth smallest node value.",steps:"Traverse in order, counting visited nodes until k reaches zero.",complexity:"O(h+k) time and O(h) space.",code:`def kth_smallest(root, k):
    stack = []
    while root or stack:
        while root:
            stack.append(root)
            root = root.left
        root = stack.pop()
        k -= 1
        if k == 0: return root.val
        root = root.right`},
{title:"Maximum Tree Path Sum",topic:"Trees",language:"Python",prompt:"Given a nonempty binary tree, return the maximum sum of a path between any two nodes. A path cannot reuse a node.",steps:"For each node, compute the best downward gain, ignoring negative child gains; update the best path through the node.",complexity:"O(n) time and O(h) stack space.",code:`def max_path_sum(root):
    best = float('-inf')
    def gain(node):
        nonlocal best
        if node is None: return 0
        left = max(0, gain(node.left))
        right = max(0, gain(node.right))
        best = max(best, node.val + left + right)
        return node.val + max(left, right)
    gain(root)
    return best`},
{title:"Count Good Nodes in Binary Tree",topic:"Trees",language:"Python",prompt:"A node is good if no earlier node on its root path has a larger value. Return the count; an empty tree has zero.",steps:"Carry the largest value seen along the current path and count nodes meeting it.",complexity:"O(n) time and O(h) stack space.",code:`def good_nodes(root):
    def visit(node, largest):
        if not node: return 0
        good = int(node.val >= largest)
        largest = max(largest, node.val)
        return good + visit(node.left, largest) + visit(node.right, largest)
    return visit(root, float('-inf'))`},
{title:"Invert Binary Tree Iteratively",topic:"Trees",language:"Python",prompt:"Invert a binary tree in place without recursion, swapping each node's children. Return the root.",steps:"Use an explicit stack and swap children as each node is visited.",complexity:"O(n) time and O(h) stack space for depth-first traversal.",code:`def invert_iterative(root):
    if not root: return None
    stack = [root]
    while stack:
        node = stack.pop()
        node.left, node.right = node.right, node.left
        if node.left: stack.append(node.left)
        if node.right: stack.append(node.right)
    return root`},
{title:"Group Anagrams",topic:"Arrays & hashing",language:"Python",prompt:"Group lowercase English words that are anagrams. Return groups in any order. Example: [eat,tea,tan,ate] groups eat/tea/ate together.",steps:"Use a 26-element character-count tuple as a key; collect each word in its matching group.",complexity:"O(total characters) time and O(total characters) output and map space.",code:`def group_anagrams(words):
    groups = {}
    for word in words:
        counts = [0] * 26
        for ch in word: counts[ord(ch) - ord('a')] += 1
        groups.setdefault(tuple(counts), []).append(word)
    return list(groups.values())`},
{title:"Longest Consecutive Sequence",topic:"Arrays & hashing",language:"Python",prompt:"Given integers, return the length of the longest sequence of consecutive values, regardless of original order. Example: [100,4,200,1,3,2] → 4.",steps:"Put values in a set; only start counting at values without a predecessor.",complexity:"O(n) expected time and O(n) space.",code:`def longest_consecutive(nums):
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 not in values:
            y = x
            while y in values: y += 1
            best = max(best, y - x)
    return best`},
{title:"Top K Frequent Elements",topic:"Arrays & hashing",language:"Python",prompt:"Given integers and valid k, return any k most frequent distinct values. Ties may be returned in any order.",steps:"Count frequencies and use a heap to select the k largest counts.",complexity:"O(n + u log k) time and O(u + k) space for u distinct values.",code:`from collections import Counter
import heapq

def top_k_frequent(nums, k):
    counts = Counter(nums)
    return heapq.nlargest(k, counts, key=counts.get)`},
{title:"Three Sum",topic:"Two pointers",language:"Python",prompt:"Return unique triplets of values summing to zero. Example: [-1,0,1,2,-1,-4] → [[-1,-1,2],[-1,0,1]].",steps:"Sort, fix one value and use two pointers on the remainder; skip equal values to avoid duplicate triplets.",complexity:"O(n²) time and O(n) sorting space in Python, excluding output.",code:`def three_sum(nums):
    nums = sorted(nums)
    result = []
    for i in range(len(nums) - 2):
        if i and nums[i] == nums[i - 1]: continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total < 0: left += 1
            elif total > 0: right -= 1
            else:
                result.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]: left += 1
                while left < right and nums[right] == nums[right + 1]: right -= 1
    return result`},
{title:"Longest Repeating Character Replacement",topic:"Sliding window",language:"Python",prompt:"Given uppercase letters and k replacements, return the longest substring that can be made of one repeated letter. Example: AABABBA, 1 → 4.",steps:"Maintain character counts and the largest frequency seen. Shrink when window length minus that frequency exceeds k.",complexity:"O(n) time and O(1) space for the fixed alphabet.",code:`def character_replacement(s, k):
    counts = {}
    left = most = best = 0
    for right, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        most = max(most, counts[ch])
        while right - left + 1 - most > k:
            counts[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`},
{title:"Find All Anagrams in a String",topic:"Sliding window",language:"Python",prompt:"Given strings s and nonempty p, return start indices of substrings of s that are anagrams of p. Example: cbaebabacd, abc → [0,6].",steps:"Keep a frequency counter for a window of p's length and compare it with the target counter.",complexity:"O(n × k) time using counter equality and O(k) space, for k distinct characters.",code:`from collections import Counter

def find_anagrams(s, p):
    need, window = Counter(p), Counter()
    result = []
    for i, ch in enumerate(s):
        window[ch] += 1
        if i >= len(p):
            old = s[i - len(p)]
            window[old] -= 1
            if window[old] == 0: del window[old]
        if window == need: result.append(i - len(p) + 1)
    return result`},
{title:"Find Peak Element",topic:"Binary search",language:"Python",prompt:"Return any index of a peak in a nonempty array whose adjacent values differ. A peak is larger than its existing neighbors.",steps:"Compare midpoint to the next value. A rising slope guarantees a peak to the right; otherwise retain the left half including mid.",complexity:"O(log n) time and O(1) space.",code:`def find_peak(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]: lo = mid + 1
        else: hi = mid
    return lo`},
{title:"Find First and Last Position",topic:"Binary search",language:"Python",prompt:"Given a sorted array, return the first and last indices of target, or [-1,-1]. Example: [5,7,7,8,8,10], 8 → [3,4].",steps:"Find the lower bound and the first position greater than target with two binary searches.",complexity:"O(log n) time and O(1) space.",code:`from bisect import bisect_left, bisect_right

def search_range(nums, target):
    left = bisect_left(nums, target)
    if left == len(nums) or nums[left] != target: return [-1, -1]
    return [left, bisect_right(nums, target) - 1]`},
{title:"Implement Queue Using Stacks",topic:"Stack",language:"Python",prompt:"Implement FIFO push, pop and peek using two stacks. Assume pop and peek are called only when the queue is nonempty.",steps:"Push onto the input stack. Transfer to the output stack only when it is empty, reversing order for removal.",complexity:"O(1) amortized time per operation and O(n) space.",code:`class MyQueue:
    def __init__(self):
        self.incoming, self.outgoing = [], []
    def push(self, value):
        self.incoming.append(value)
    def _refill(self):
        if not self.outgoing:
            while self.incoming: self.outgoing.append(self.incoming.pop())
    def pop(self):
        self._refill()
        return self.outgoing.pop()
    def peek(self):
        self._refill()
        return self.outgoing[-1]`},
{title:"Min Stack",topic:"Stack",language:"Python",prompt:"Design a stack supporting push, pop, top and get_min in constant time. Assume pop, top and get_min are called only when nonempty.",steps:"Store each value together with the smallest value at or below it.",complexity:"O(1) time per operation and O(n) space.",code:`class MinStack:
    def __init__(self): self.items = []
    def push(self, value):
        minimum = min(value, self.items[-1][1]) if self.items else value
        self.items.append((value, minimum))
    def pop(self): return self.items.pop()[0]
    def top(self): return self.items[-1][0]
    def get_min(self): return self.items[-1][1]`},
{title:"Valid Palindrome After One Deletion",topic:"Two pointers",language:"Python",prompt:"Return whether a string can be a palindrome after deleting at most one character. Example: abca → true.",steps:"Scan inward. At the first mismatch, check whether skipping either endpoint leaves a palindrome.",complexity:"O(n) time and O(n) space for slices in this implementation.",code:`def valid_palindrome_one_delete(s):
    left, right = 0, len(s) - 1
    while left < right and s[left] == s[right]:
        left += 1
        right -= 1
    a, b = s[left + 1:right + 1], s[left:right]
    return left >= right or a == a[::-1] or b == b[::-1]`},
{title:"Reverse String",topic:"Two pointers",language:"Python",prompt:"Reverse a list of characters in place. Example: [h,e,l,l,o] becomes [o,l,l,e,h].",steps:"Swap elements at both ends and move the pointers inward until they meet.",complexity:"O(n) time and O(1) space.",code:`def reverse_string(chars):
    left, right = 0, len(chars) - 1
    while left < right:
        chars[left], chars[right] = chars[right], chars[left]
        left += 1
        right -= 1
    return chars`},
{title:"Is Subsequence",topic:"Two pointers",language:"Python",prompt:"Return whether string s can be formed by deleting zero or more characters from t without reordering. Example: abc, ahbgdc → true.",steps:"Advance a pointer in s whenever the next matching character appears in t.",complexity:"O(len(t)) time and O(1) space.",code:`def is_subsequence(s, t):
    i = 0
    for ch in t:
        if i < len(s) and s[i] == ch: i += 1
    return i == len(s)`},
{title:"Intersection of Two Arrays",topic:"Arrays & hashing",language:"Python",prompt:"Return the distinct values present in both arrays in any order. Example: [1,2,2,1], [2,2] → [2].",steps:"Convert each array to a set and take their intersection.",complexity:"O(n+m) expected time and O(n+m) space.",code:`def intersection_values(a, b):
    return list(set(a) & set(b))`},
{title:"First Unique Character",topic:"Arrays & hashing",language:"Python",prompt:"Return the index of the first character occurring exactly once, or -1. Example: loveleetcode → 2.",steps:"Count all characters, then scan in original order for the first count of one.",complexity:"O(n) time and O(k) space for k distinct characters.",code:`from collections import Counter

def first_unique(s):
    counts = Counter(s)
    for i, ch in enumerate(s):
        if counts[ch] == 1: return i
    return -1`},
{title:"Ransom Note",topic:"Arrays & hashing",language:"Python",prompt:"Return whether the characters in note can be formed from magazine, using each magazine character at most once. Example: aa, aab → true.",steps:"Count each string and check every required count against the available count.",complexity:"O(n+m) time and O(k) space.",code:`from collections import Counter

def can_construct(note, magazine):
    need, have = Counter(note), Counter(magazine)
    return all(have[ch] >= count for ch, count in need.items())`},
{title:"Isomorphic Strings",topic:"Arrays & hashing",language:"Python",prompt:"Return whether two strings can be mapped character-by-character with a one-to-one mapping. Example: egg, add → true; foo, bar → false.",steps:"Maintain mappings in both directions and reject inconsistent pairs.",complexity:"O(n) time and O(k) space.",code:`def is_isomorphic(a, b):
    if len(a) != len(b): return False
    forward, backward = {}, {}
    for x, y in zip(a, b):
        if (x in forward and forward[x] != y) or (y in backward and backward[y] != x): return False
        forward[x], backward[y] = y, x
    return True`},
{title:"Word Pattern",topic:"Arrays & hashing",language:"Python",prompt:"Given a character pattern and space-separated words, determine if there is a bijection. Example: abba and 'dog cat cat dog' → true.",steps:"Split words and keep mappings in both directions, rejecting length or mapping mismatches.",complexity:"O(n) time and O(n) space, including split words.",code:`def word_pattern(pattern, text):
    words = text.split()
    if len(pattern) != len(words): return False
    forward, backward = {}, {}
    for ch, word in zip(pattern, words):
        if (ch in forward and forward[ch] != word) or (word in backward and backward[word] != ch): return False
        forward[ch], backward[word] = word, ch
    return True`},
{title:"Valid Sudoku",topic:"Arrays & hashing",language:"Python",prompt:"Given a 9×9 board containing digits 1–9 and dots, check that each row, column and 3×3 box contains no repeated digit. Completion is not required.",steps:"Track seen digits in row, column and box sets; reject any duplicate.",complexity:"O(81) time and space for a fixed 9×9 board.",code:`def valid_sudoku(board):
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    for r in range(9):
        for c in range(9):
            x = board[r][c]
            if x == '.': continue
            box = (r // 3) * 3 + c // 3
            if x in rows[r] or x in cols[c] or x in boxes[box]: return False
            rows[r].add(x); cols[c].add(x); boxes[box].add(x)
    return True`},
{title:"Find Duplicate Number",topic:"Two pointers",language:"Python",prompt:"An array of length n+1 contains integers 1..n with one duplicated value. Return the duplicate without modifying the array.",steps:"Treat values as next indices; Floyd's cycle detection locates the cycle entry, which is the duplicate.",complexity:"O(n) time and O(1) space.",code:`def find_duplicate(nums):
    slow = fast = nums[0]
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast: break
    finder = nums[0]
    while finder != slow:
        finder, slow = nums[finder], nums[slow]
    return finder`},
{title:"Find Pivot Index",topic:"Arrays & hashing",language:"Python",prompt:"Return the leftmost index whose left-side sum equals its right-side sum, or -1. Example: [1,7,3,6,5,6] → 3.",steps:"Compute the total, then maintain the left sum and compare it to total minus left minus the current value.",complexity:"O(n) time and O(1) space.",code:`def pivot_index(nums):
    total, left = sum(nums), 0
    for i, x in enumerate(nums):
        if left == total - left - x: return i
        left += x
    return -1`},
{title:"Range Sum Query",topic:"Arrays & hashing",language:"Python",prompt:"Build a structure supporting inclusive sum_range(left, right) on an immutable integer array. Assume valid indices.",steps:"Precompute prefix sums starting with zero; subtract the prefix before left from the prefix after right.",complexity:"O(n) preprocessing and space, O(1) per query.",code:`class NumArray:
    def __init__(self, nums):
        self.prefix = [0]
        for x in nums: self.prefix.append(self.prefix[-1] + x)
    def sum_range(self, left, right):
        return self.prefix[right + 1] - self.prefix[left]`},
{title:"Subarray Sum Equals K",topic:"Arrays & hashing",language:"Python",prompt:"Return the number of contiguous subarrays whose sum equals k. Example: [1,1,1], 2 → 2.",steps:"Count prior prefix sums; for each new prefix, earlier prefixes equal to current minus k form valid subarrays.",complexity:"O(n) expected time and O(n) space.",code:`def subarray_sum(nums, k):
    counts = {0: 1}
    total = result = 0
    for x in nums:
        total += x
        result += counts.get(total - k, 0)
        counts[total] = counts.get(total, 0) + 1
    return result`},
{title:"Running Sum of Array",topic:"Arrays & hashing",language:"Python",prompt:"Return an array whose ith element is the sum of input elements through i. Example: [1,2,3,4] → [1,3,6,10].",steps:"Accumulate a running total and append it for each input value.",complexity:"O(n) time and O(n) output space.",code:`def running_sum(nums):
    total, result = 0, []
    for x in nums:
        total += x
        result.append(total)
    return result`},
{title:"Find Minimum Common Value",topic:"Two pointers",language:"Python",prompt:"Given two sorted integer arrays, return their smallest common value, or -1 if none. Example: [1,2,3], [2,4] → 2.",steps:"Advance the pointer with the smaller value until both match or one array ends.",complexity:"O(n+m) time and O(1) space.",code:`def min_common(a, b):
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] == b[j]: return a[i]
        if a[i] < b[j]: i += 1
        else: j += 1
    return -1`},
{title:"Merge Sorted Arrays",topic:"Two pointers",language:"Python",prompt:"Merge two sorted integer arrays and return a new sorted array. Example: [1,3], [2,4] → [1,2,3,4].",steps:"Compare the current heads, append the smaller and then append any remaining tail.",complexity:"O(n+m) time and O(n+m) output space.",code:`def merge_arrays(a, b):
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]: out.append(a[i]); i += 1
        else: out.append(b[j]); j += 1
    out.extend(a[i:]); out.extend(b[j:])
    return out`},
{title:"Remove Element",topic:"Two pointers",language:"Python",prompt:"Remove all occurrences of val in place and return the length of the retained prefix; order may be preserved. Example: [3,2,2,3], 3 → 2.",steps:"Copy each value unequal to val to the next available position.",complexity:"O(n) time and O(1) space.",code:`def remove_element(nums, val):
    write = 0
    for x in nums:
        if x != val:
            nums[write] = x
            write += 1
    return write`},
{title:"Search a 2D Matrix",topic:"Binary search",language:"Python",prompt:"A rectangular matrix has sorted rows and each row starts after the previous row ends. Return whether target occurs; an empty matrix returns false.",steps:"Treat the matrix as a flattened sorted array and binary-search using division and remainder for row and column.",complexity:"O(log(mn)) time and O(1) space.",code:`def search_matrix(matrix, target):
    if not matrix or not matrix[0]: return False
    rows, cols = len(matrix), len(matrix[0])
    lo, hi = 0, rows * cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        value = matrix[mid // cols][mid % cols]
        if value == target: return True
        if value < target: lo = mid + 1
        else: hi = mid - 1
    return False`},
{title:"Integer Square Root",topic:"Binary search",language:"Python",prompt:"Given a nonnegative integer x, return floor(sqrt(x)) without floating-point arithmetic. Example: 8 → 2.",steps:"Binary-search the greatest integer whose square is at most x.",complexity:"O(log x) time and O(1) space, counting arithmetic operations.",code:`def integer_sqrt(x):
    lo, hi = 0, x
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * mid <= x: lo = mid + 1
        else: hi = mid - 1
    return hi`},
{title:"Sort Colors",topic:"Two pointers",language:"Python",prompt:"Sort an array containing only 0, 1 and 2 in place. Example: [2,0,2,1,1,0] → [0,0,1,1,2,2].",steps:"Maintain regions for zeros, ones and twos; inspect the unknown region and swap each value into its region.",complexity:"O(n) time and O(1) space.",code:`def sort_colors(nums):
    low = mid = 0
    high = len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1; mid += 1
        elif nums[mid] == 2:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
        else: mid += 1
    return nums`},
{title:"Trapping Rain Water",topic:"Two pointers",language:"Python",prompt:"Given nonnegative heights, return the units of water trapped after rain. Example: [0,1,0,2] → 1.",steps:"Track the maximum wall from both ends; process the side with the lower maximum because its water level is determined.",complexity:"O(n) time and O(1) space.",code:`def trap_water(height):
    left, right = 0, len(height) - 1
    left_max = right_max = total = 0
    while left <= right:
        if left_max <= right_max:
            left_max = max(left_max, height[left])
            total += left_max - height[left]
            left += 1
        else:
            right_max = max(right_max, height[right])
            total += right_max - height[right]
            right -= 1
    return total`},
{title:"Backspace String Compare",topic:"Stack",language:"Python",prompt:"Treat # as a backspace and compare the resulting strings. Example: ab#c and ad#c → true. Backspace on an empty string does nothing.",steps:"Build each resulting string using a stack, popping only when nonempty.",complexity:"O(n+m) time and O(n+m) space.",code:`def backspace_compare(a, b):
    def build(s):
        stack = []
        for ch in s:
            if ch == '#':
                if stack: stack.pop()
            else: stack.append(ch)
        return stack
    return build(a) == build(b)`},
{title:"Remove Adjacent Duplicates",topic:"Stack",language:"Python",prompt:"Repeatedly remove pairs of equal adjacent characters and return the remaining string. Example: abbaca → ca.",steps:"Push characters unless they match the top of the stack, in which case remove the top.",complexity:"O(n) time and O(n) space.",code:`def remove_adjacent_duplicates(s):
    stack = []
    for ch in s:
        if stack and stack[-1] == ch: stack.pop()
        else: stack.append(ch)
    return ''.join(stack)`},
{title:"Next Greater Element",topic:"Stack",language:"Python",prompt:"For each value in a list of distinct integers, return the next larger value to its right or -1. Example: [2,1,3] → [3,3,-1].",steps:"Maintain a stack of unresolved indices with decreasing values; a larger value resolves smaller stack tops.",complexity:"O(n) time and O(n) space.",code:`def next_greater(nums):
    result = [-1] * len(nums)
    stack = []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            result[stack.pop()] = x
        stack.append(i)
    return result`},
{title:"Valid Parenthesis String",topic:"Stack",language:"Python",prompt:"Given a string containing (, ) and *, return whether it can be valid if each * represents (, ) or empty. Example: (*) → true.",steps:"Track the minimum and maximum possible number of open brackets. Reject when even the maximum becomes negative.",complexity:"O(n) time and O(1) space.",code:`def valid_parenthesis_star(s):
    low = high = 0
    for ch in s:
        if ch == '(': low += 1; high += 1
        elif ch == ')': low -= 1; high -= 1
        else: low -= 1; high += 1
        if high < 0: return False
        low = max(0, low)
    return low == 0`},
{title:"Koko Eating Bananas",topic:"Binary search",language:"Python",prompt:"Given positive pile sizes and h hours, return the smallest integer speed that finishes all piles when each pile takes whole hours. Assume h is at least the pile count.",steps:"Binary-search the speed; compute required hours by ceiling division at each candidate.",complexity:"O(n log M) time and O(1) space, where M is the largest pile.",code:`def min_eating_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h: hi = mid
        else: lo = mid + 1
    return lo`},
{title:"Capacity to Ship Packages",topic:"Binary search",language:"Python",prompt:"Given positive package weights in fixed order and a number of days, return the smallest ship capacity that ships all packages within those days.",steps:"Binary-search capacity between the largest weight and the total; greedily count days required for each candidate.",complexity:"O(n log S) time and O(1) space, where S is total weight.",code:`def ship_capacity(weights, days):
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        cap = (lo + hi) // 2
        used, load = 1, 0
        for weight in weights:
            if load + weight > cap: used += 1; load = 0
            load += weight
        if used <= days: hi = cap
        else: lo = cap + 1
    return lo`},
{title:"Find Smallest Letter Greater Than Target",topic:"Binary search",language:"Python",prompt:"Given sorted letters and a target, return the smallest letter strictly greater than target, wrapping to the first if none exists. The list is nonempty.",steps:"Find the upper bound of target, then wrap the resulting index by the list length.",complexity:"O(log n) time and O(1) space.",code:`from bisect import bisect_right

def next_letter(letters, target):
    return letters[bisect_right(letters, target) % len(letters)]`},
{title:"Search in Rotated Array with Duplicates",topic:"Binary search",language:"Python",prompt:"Return whether target appears in a rotated sorted array that may contain duplicates. Example: [2,5,6,0,0,1,2], 0 → true.",steps:"Use sorted-half binary search; when endpoints and midpoint are equal, shrink both ends because the sorted half is ambiguous.",complexity:"O(n) worst-case time and O(1) space.",code:`def search_rotated_duplicates(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target: return True
        if nums[lo] == nums[mid] == nums[hi]: lo += 1; hi -= 1
        elif nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]: hi = mid - 1
            else: lo = mid + 1
        elif nums[mid] < target <= nums[hi]: lo = mid + 1
        else: hi = mid - 1
    return False`},
{title:"Permutation in String",topic:"Sliding window",language:"Python",prompt:"Return whether any substring of s2 is a permutation of nonempty s1. Example: ab, eidbaooo → true.",steps:"Compare character counters for each window of s1's length, removing zero-count entries.",complexity:"O(nk) worst-case time for counter comparisons and O(k) space, where k is distinct characters.",code:`from collections import Counter

def contains_permutation(s1, s2):
    need, window = Counter(s1), Counter()
    for i, ch in enumerate(s2):
        window[ch] += 1
        if i >= len(s1):
            old = s2[i - len(s1)]
            window[old] -= 1
            if window[old] == 0: del window[old]
        if window == need: return True
    return False`},
{title:"Longest Subarray with At Most K Zeroes",topic:"Sliding window",language:"Python",prompt:"Given a binary array and nonnegative k, return the longest contiguous subarray with at most k zeros. Example: [1,0,1,1,0], 1 → 4.",steps:"Expand the window, then move its left edge until it contains at most k zeros.",complexity:"O(n) time and O(1) space.",code:`def longest_ones(nums, k):
    left = zeros = best = 0
    for right, x in enumerate(nums):
        zeros += (x == 0)
        while zeros > k:
            zeros -= (nums[left] == 0)
            left += 1
        best = max(best, right - left + 1)
    return best`},
{title:"Longest Substring with At Most K Distinct Characters",topic:"Sliding window",language:"Python",prompt:"Return the longest substring with at most k distinct characters; k is nonnegative. Example: eceba, 2 → 3.",steps:"Count characters in a window and shrink its left edge until there are at most k distinct characters.",complexity:"O(n) time and O(k) space for the maintained window.",code:`def longest_k_distinct(s, k):
    counts = {}
    left = best = 0
    for right, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        while len(counts) > k:
            old = s[left]; left += 1
            counts[old] -= 1
            if counts[old] == 0: del counts[old]
        best = max(best, right - left + 1)
    return best`},
{title:"Delete Duplicates from Sorted List",topic:"Linked list",language:"Python",prompt:"Remove duplicate values from a sorted linked list in place, keeping one of each, and return its head.",steps:"Compare each node with its next node; bypass duplicates without advancing until the next value differs.",complexity:"O(n) time and O(1) space.",code:`def dedupe_list(head):
    current = head
    while current and current.next:
        if current.val == current.next.val: current.next = current.next.next
        else: current = current.next
    return head`},
{title:"Palindrome Linked List",topic:"Linked list",language:"Python",prompt:"Return whether a singly linked list is a palindrome. The list may be empty.",steps:"Store values while traversing, then compare the sequence with its reverse.",complexity:"O(n) time and O(n) space.",code:`def palindrome_list(head):
    values = []
    while head:
        values.append(head.val)
        head = head.next
    return values == values[::-1]`},
{title:"Odd Even Linked List",topic:"Linked list",language:"Python",prompt:"Reorder a linked list so nodes at odd positions precede nodes at even positions, preserving relative order within each group. Positions are 1-based.",steps:"Maintain odd and even tails, relink alternating nodes, then append the even chain after the odd chain.",complexity:"O(n) time and O(1) space.",code:`def odd_even_list(head):
    if not head: return None
    odd, even = head, head.next
    even_head = even
    while even and even.next:
        odd.next = even.next
        odd = odd.next
        even.next = odd.next
        even = even.next
    odd.next = even_head
    return head`},
{title:"Swap Nodes in Pairs",topic:"Linked list",language:"Python",prompt:"Swap each adjacent pair of nodes in a linked list and return the head. Do not swap node values.",steps:"Use a dummy predecessor and rewire each pair, then advance the predecessor to the pair's former first node.",complexity:"O(n) time and O(1) space.",code:`def swap_pairs(head):
    class Dummy:
        def __init__(self, next): self.next = next
    dummy = previous = Dummy(head)
    while previous.next and previous.next.next:
        first, second = previous.next, previous.next.next
        first.next = second.next
        second.next = first
        previous.next = second
        previous = first
    return dummy.next`},
{title:"Binary Tree Preorder Traversal",topic:"Trees",language:"Python",prompt:"Return node values in root, left, right order without recursion. An empty tree returns [].",steps:"Use a stack, pushing the right child before the left so the left is visited first.",complexity:"O(n) time and O(h) stack space excluding output.",code:`def preorder(root):
    if not root: return []
    stack, result = [root], []
    while stack:
        node = stack.pop()
        result.append(node.val)
        if node.right: stack.append(node.right)
        if node.left: stack.append(node.left)
    return result`},
{title:"Binary Tree Right Side View",topic:"Trees",language:"Python",prompt:"Return the value visible from the right side at each level of a binary tree. Empty tree returns [].",steps:"Traverse level by level and record the final node of each level.",complexity:"O(n) time and O(w) queue space.",code:`from collections import deque

def right_side_view(root):
    if not root: return []
    queue, result = deque([root]), []
    while queue:
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
        result.append(node.val)
    return result`},
{title:"Minimum Depth of Binary Tree",topic:"Trees",language:"Python",prompt:"Return the number of nodes on the shortest root-to-leaf path, or zero for an empty tree.",steps:"Breadth-first search reaches the shallowest leaf first; return its depth.",complexity:"O(n) time and O(w) queue space.",code:`from collections import deque

def min_depth(root):
    if not root: return 0
    queue = deque([(root, 1)])
    while queue:
        node, depth = queue.popleft()
        if not node.left and not node.right: return depth
        if node.left: queue.append((node.left, depth + 1))
        if node.right: queue.append((node.right, depth + 1))`},
{title:"Path Sum",topic:"Trees",language:"Python",prompt:"Return whether a root-to-leaf path has values summing to target. An empty tree returns false.",steps:"Subtract the current value and check the remaining target at a leaf; otherwise explore both children.",complexity:"O(n) time and O(h) call-stack space.",code:`def has_path_sum(root, target):
    if not root: return False
    target -= root.val
    if not root.left and not root.right: return target == 0
    return has_path_sum(root.left, target) or has_path_sum(root.right, target)`},
{title:"Symmetric Tree",topic:"Trees",language:"Python",prompt:"Return whether a binary tree is a mirror of itself around its center. An empty tree is symmetric.",steps:"Compare mirrored node pairs recursively: left of one against right of the other and vice versa.",complexity:"O(n) time and O(h) call-stack space.",code:`def is_symmetric(root):
    def mirror(a, b):
        if not a or not b: return a is b
        return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)
    return not root or mirror(root.left, root.right)`},
{title:"Subtree of Another Tree",topic:"Trees",language:"Python",prompt:"Return whether sub is structurally identical to a subtree of root. Treat an empty sub as a subtree of any tree.",steps:"At each root node compare the two trees; if they differ, search the left and right subtrees.",complexity:"O(nm) worst-case time and O(h) recursive search stack, plus comparison stack.",code:`def is_subtree(root, sub):
    def same(a, b):
        if not a or not b: return a is b
        return a.val == b.val and same(a.left, b.left) and same(a.right, b.right)
    if not sub: return True
    if not root: return False
    return same(root, sub) or is_subtree(root.left, sub) or is_subtree(root.right, sub)`},
{title:"Count Nodes in Binary Tree",topic:"Trees",language:"Python",prompt:"Return the number of nodes in a binary tree. Empty tree returns zero.",steps:"Count the current node plus the counts of both child subtrees.",complexity:"O(n) time and O(h) call-stack space.",code:`def count_nodes(root):
    if not root: return 0
    return 1 + count_nodes(root.left) + count_nodes(root.right)`},
{title:"Search in a Binary Search Tree",topic:"Trees",language:"Python",prompt:"Return the node with a target value in a BST, or None if absent. Values are distinct.",steps:"At each node move left for a smaller target, right for a larger one, or return the matching node.",complexity:"O(h) time and O(1) space.",code:`def search_bst(root, target):
    while root:
        if root.val == target: return root
        root = root.left if target < root.val else root.right
    return None`},
{title:"Lowest Common Ancestor in Binary Tree",topic:"Trees",language:"Python",prompt:"Given a binary tree and two distinct nodes guaranteed to exist, return their lowest common ancestor by node identity.",steps:"Return a target when found. If both subtrees return a node, the current root is their first shared ancestor.",complexity:"O(n) time and O(h) call-stack space.",code:`def lowest_common_ancestor(root, p, q):
    if root is None or root is p or root is q: return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    if left and right: return root
    return left or right`},
{title:"Binary Tree Level Averages",topic:"Trees",language:"Python",prompt:"Return the arithmetic mean of values at each level of a binary tree. Empty tree returns [].",steps:"Use breadth-first traversal, sum each level and divide by its node count.",complexity:"O(n) time and O(w) queue space.",code:`from collections import deque

def average_levels(root):
    if not root: return []
    queue, result = deque([root]), []
    while queue:
        size = len(queue)
        total = 0
        for _ in range(size):
            node = queue.popleft(); total += node.val
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
        result.append(total / size)
    return result`},
];
