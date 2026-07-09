class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const orderedStrings = strs.map(str => str.split('').sort().join(''));
        const anagramGroups = {};
        orderedStrings.forEach((str, index) => {
            if(!anagramGroups[str]) {
                anagramGroups[str] = [];
            }
            anagramGroups[str].push(strs[index]);
        })

        return Object.values(anagramGroups)

    }
}
