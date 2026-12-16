/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isValidBST = function(root) {
    function check(node, min, max) {

        // Empty node is valid
        if (node === null) {
            return true;
        }

        // Check current node's range
        if (node.val <= min || node.val >= max) {
            return false;
        }

        // Left subtree: values must be smaller
        // Right subtree: values must be greater
        return (
            check(node.left, min, node.val) &&
            check(node.right, node.val, max)
        );
    }

    return check(root, -Infinity, Infinity);
};