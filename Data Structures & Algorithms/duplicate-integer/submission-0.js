class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const set = new Set(nums);
        return set.size !== nums.length;
    }
}
/* class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    /* hasDuplicate(nums) {
        // create obj Map
        const numsMap = {}
        // loop nums array
        for(let i = 0; i < nums.length; i++) {
            // if a number appears more than once return true
            if(Object.hasOwn(numsMap, nums[i])) {
                return true
            }
            // add to map
            numsMap[nums[i]] = i
            console.log(numsMap)
        }
        // no match found return false
        return false
    }
} */
