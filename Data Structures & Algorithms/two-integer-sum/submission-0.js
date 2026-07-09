class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        //object to hold num integers
        const numsMap = {}
        // loop nums array
        for(let i = 0; i < nums.length; i++) {
            // target - nums[i]
            const complement = target - nums[i]
            console.log('complement', numsMap)
            console.log('numsMap', Object.hasOwn(numsMap, complement))
            // check if restante is in the obj
            if(!!Object.hasOwn(numsMap, complement)) {
                return [numsMap[complement], i]
            }
            // if not add to obj
            numsMap[nums[i]] = i
        }
        return [-1, -1]
    }
}
