var coinChange = function(coins, amount) {
    // Fill array with a value larger than any possible answer (amount + 1)
    const dp = new Array(amount + 1).fill(amount + 1);
    
    // Base case: 0 coins needed to make amount 0
    dp[0] = 0;

    // Build up solutions for every amount from 1 to 'amount'
    for (let i = 1; i <= amount; i++) {
        for (let coin of coins) {
            if (i - coin >= 0) {
                dp[i] = Math.min(dp[i], 1 + dp[i - coin]);
            }
        }
    }

    // If dp[amount] was never updated, it's impossible to make that amount
    return dp[amount] > amount ? -1 : dp[amount];
};


console.log(coinChange([1, 2, 5], 11)); // Output: 3