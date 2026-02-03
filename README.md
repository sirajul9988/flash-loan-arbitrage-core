# Flash Loan Arbitrage Core

A professional-grade starter for MEV (Maximal Extractable Value) enthusiasts and DeFi developers. This contract allows you to borrow millions in liquidity without collateral, provided you pay it back within the same block.

### The Arbitrage Loop
1. **Borrow:** Request a specific asset from Aave V3.
2. **Execute:** - Buy the asset on Exchange A (low price).
    - Sell the asset on Exchange B (high price).
3. **Repay:** Return the principal + 0.05% premium to Aave.
4. **Profit:** Keep the remaining surplus in the contract.



### Safety Features
* **Atomic Execution:** If the trade isn't profitable enough to cover the fee, the entire transaction reverts, and you only lose gas.
* **Access Control:** Only the contract owner can trigger the loan to prevent front-running.
* **Withdrawal:** Simple functions to retrieve profits (ETH or ERC20).
