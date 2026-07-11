class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const count = {}
        for (const num of nums) {
            count[num] = (count[num] || 0) + 1
        }

        const numbersArr = Object.entries(count).map(([num, freq]) =>[
            freq, parseInt(num),
        ])
        console.log('log', numbersArr)

        numbersArr.sort((a, b) => b[0] - a[0]);

        return numbersArr.slice(0, k).map((pair) => pair[1]);

    }
}
