---
show: true
group: Projects
width: 12
date: 2026-10-03 00:01:00 +0800
---

<div class="p-4">
    <h2>MiMo-V2.6 Inference Acceleration on SGLang</h2>
    <hr />
    <p class="text-muted">Sep. 2026 – present</p>
    <p>
        MegaMoE did not yet support MiMo's MXFP4 weight format or its gate/up layout.
        On H100 the fallback was Marlin W4A16, so expert compute and communication stayed separate.
        QKV preprocessing and NCCL launches also added startup and sync cost on small-batch decode.
    </p>
    <p>
        I wired MiMo-V2.6 onto the SM90 W4A8 MegaMoE path in SGLang.
        At load time, packed weights and scales are rearranged into an interleaved gate/up layout.
        The forward pass sends FP8 activations through symmetric memory, then DeepGEMM runs expert GEMM, SwiGLU, and combine in-kernel.
        A JIT CUDA kernel fuses RoPE, V scaling, and Q contiguous into one launch and writes contiguous Q, K, and V.
        On the attention tensor-parallel boundary I added an SM90 all-gather / reduce-scatter operator.
    </p>
    <p class="mb-0">
        Under TP8/EP8, the combined path reaches 1.61× the end-to-end throughput of Marlin,
        and another 11.3% over MegaMoE alone, without a drop in accuracy.
    </p>
</div>
