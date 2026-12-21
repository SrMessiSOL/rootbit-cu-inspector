# Rootbit CU Inspector

**Code Olympics Winter Championship 2026 · Sprint · SrMessi SOL**

Which Solana build uses fewer compute units **for the calls you actually make**?

## Run

[Download the build](https://github.com/SrMessiSOL/rootbit-cu-inspector/archive/refs/heads/main.zip),
unzip and open **index.html** in a modern browser. No installation, server, wallet or network required.
The entire application is one readable HTML file with embedded CSS and vanilla JavaScript.

## Try this in 30 seconds

1. The measured sample compares Crust against Rootbit Range on 140,000 accepted cases in LiteSVM.
   Range uses 9.44% fewer CU on average. Operation 07 accounts for about 43% of the net gap.
2. Choose **Hidden regression**. The candidate costs 295,000 extra CU, mostly from Swap.
3. Click **Equal calls**. Now it saves 560 CU. Set Swap to 8 and press Enter. The savings disappear.
   At 7 swaps it saves 20 CU. At 8 it costs 70 extra. A release decision can flip just from traffic.
4. Swap builds to reverse the comparison or export JSON for review.

## Bring your own measurements

Paste CSV, then press Compare builds, or import a file. Example:

```csv
operation,Before,After,calls
Deposit,1500,1100,1
Swap,800,890,8
Claim,1200,950,1
```

Use distinct build labels and unique operation names. Simple unquoted CSV only. Up to 500 operations,
200 KB per uploaded file, 0–10 million CU per call (up to four decimals), 0–100 million calls per row.
Commit edited counts with Enter or by leaving the field. At least one call is required.
Reset restores the selected sample. Editing calls or swapping builds replaces uncommitted CSV edits.

## Decisions and limits

Each bar encodes (candidate mean minus baseline mean) times calls, scaled to the largest absolute impact.
Negative means cheaper. The percentage uses total baseline CU as denominator and shows N/A for zero.
Integer ten-thousandths and BigInt preserve exact accumulation before conversion to display numbers.
Means hide tail latency and worst cases. Compare the same inputs and environment. This is a measurement
viewer, not a simulator, fee calculator, or certificate of behavioral equivalence.

Only the example numbers predate the event. [Source data](https://github.com/SrMessiSOL/rootbit/blob/b78b2a954b25d2167f8cccd33ccf21e82f547dc3/compare/range35.json)
uses accepted.crust.operations and accepted.rootbit.operations, seed 350035, 10,000 calls each.
No compiler or external source code is bundled. The other sample is synthetic.

## Tests and AI disclosure

Optional: run `node test.cjs` from this directory with Node 20+ (built-ins only).
All application and test code was created during the competition window. OpenAI Codex generated the
implementation, examples, tests and documentation from the founder's project direction and ran checks.
No AI runs in the app. Count index.html including its markup and styles. Tests and docs are separate.
