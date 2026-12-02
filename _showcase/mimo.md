---
show: true
group: Projects
width: 12
date: 2026-10-03 00:01:00 +0800
---

<div class="p-4">
    <h2><span class="lang-en">MiMo-V2.6 Inference Acceleration on SGLang</span><span class="lang-zh">MiMo-V2.6 在 SGLang 上的推理加速</span></h2>
    <hr />
    <p class="text-muted"><span class="lang-en">Sep. 2026 – present</span><span class="lang-zh">2026.09 – 至今</span></p>
    <div class="lang-en">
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
    <div class="lang-zh">
        <p>
            原有 MegaMoE 尚未适配 MiMo 的 MXFP4 权重格式和 Gate/Up 布局。受限于 H100，只能走 Marlin W4A16，专家计算与通信没有融合。QKV 预处理和 NCCL 通信的启动与同步开销，也限制了小批量解码性能。
        </p>
        <p>
            我在 SGLang 中接入了 MiMo-V2.6 的 SM90 W4A8 MegaMoE 路径。加载时把已打包的权重和 scale 重排成交错的 gate/up 布局；前向经对称内存做 FP8 激活和预分发，再由 DeepGEMM 在核内完成专家 GEMM、SwiGLU 与 combine。另外用一个 JIT CUDA kernel 把 RoPE、V scale 和 Q contiguous 合成一次启动，并直接写出连续的 Q、K、V。在注意力张量并行边界，我实现了 SM90 的 all-gather / reduce-scatter。
        </p>
        <p class="mb-0">
            在 TP8/EP8 下，组合方案的端到端吞吐达到 Marlin 的 1.61 倍，比单独接入 MegaMoE 再高 11.3%，精度没有下降。
        </p>
    </div>
</div>
