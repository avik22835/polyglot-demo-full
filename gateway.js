// gateway.js — entry point
// Orchestrates the full polyglot pipeline via MetaCall:
//   ranker.rs  -> fast_rank  (Rust)
//   engine.py  -> analyze_data, summarize (Python)
//   styler.rb  -> format_output (Ruby)
//
// No server.listen() here — MetaCall loads this file and calls exports directly.

const { metacall } = require('metacall');

function handle_request(values) {
    const ranked   = metacall('fast_rank', values);        // Rust
    const analysis = metacall('analyze_data', ranked);     // Python
    const summary  = metacall('summarize', analysis);      // Python
    const output   = metacall('format_output', summary);   // Ruby
    return output;
}

function process_batch(batches) {
    return batches.map(b => handle_request(b));
}

module.exports = { handle_request, process_batch };
