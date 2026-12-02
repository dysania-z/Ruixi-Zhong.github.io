---
show: true
group: Projects
width: 12
date: 2026-10-02 00:01:00 +0800
---

<div class="p-4">
    <h2><span class="lang-en">Hybrid Attention and Speculative Decoding for Qwen3.5</span><span class="lang-zh">Qwen3.5 的混合注意力与投机解码</span></h2>
    <hr />
    <p class="text-muted"><span class="lang-en">Oct. 2026 – present</span><span class="lang-zh">2026.10 – 至今</span></p>
    <div class="lang-en">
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
    <div class="lang-zh">
        <p>
            原版 nano-vLLM 只支持稠密全注意力。Qwen3.5 把 Gated DeltaNet 和全注意力混在一起，因此每条请求都要维护自己的循环状态；投机解码拒绝草稿时，状态还要回滚到接受位置。
        </p>
        <p>
            我在引擎里接入了这套混合注意力：为每条请求维护 Gated DeltaNet 状态，并保留全注意力。多 token 预测在一次目标模型前向里并行验证多个草稿，再按接受长度写回状态。
        </p>
        <p class="mb-0">
            在单卡 RTX 3090 上，9B BF16 解码达到 41.4 token/s，带宽利用率 83%。投机解码相对贪心解码提速 1.6–2.0 倍。
        </p>
    </div>
</div>
