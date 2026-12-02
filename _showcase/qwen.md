---
show: true
group: Projects
width: 12
date: 2026-10-02 00:01:00 +0800
---

<div class="p-4">
    <h2>Hybrid Attention and Speculative Decoding for Qwen3.5</h2>
    <hr />
    <p class="text-muted">Oct. 2026 – present</p>
    <p>
        The original nano-vLLM engine only runs dense full attention.
        Qwen3.5 mixes Gated DeltaNet with full attention, so each request needs its own recurrent state,
        and that state has to roll back to the accepted position when speculative tokens are rejected.
    </p>
    <p>
        I added the hybrid stack to the engine: per-request Gated DeltaNet state, plus full attention.
        Multi-token prediction verifies several draft tokens in one target forward and writes the state back by the accepted length.
    </p>
    <p class="mb-0">
        On one RTX 3090, 9B BF16 decode runs at 41.4 tokens/s with 83% bandwidth utilization.
        Speculative decoding is 1.6–2.0× greedy decoding.
    </p>
</div>
