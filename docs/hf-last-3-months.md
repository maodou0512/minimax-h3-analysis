# Hugging Face 近 3 个月 MiniMax H3 相关仓完整清单

> 覆盖窗口：**2026-08-30 → 2026-11-30**（滚动 3 个月；官方基座与 Comfy-Org 仓为锚点保留）。
> 收录：**1501** 个 HF 模型仓（Hub API 检索 + 关键词过滤）。
> `创建日` = `createdAt`；`下载量/Likes` 为抓取快照（2026-11-30），会随时间变化。
> 选型与硬件详解见 [community-versions.md](community-versions.md)；本页追求**近 3 个月全量索引**。
> 官方开源公告日：**2026-08-03**；图像模型 MiniMax-H3-Image 仓建于 2026-11-03。
> 检索方法沿用 2026-09-29 版：`search=` 关键词（MiniMax-H3 / minimax_h3 / FastH3 / H3-GGUF / H3-NVFP4 / H3-LoRA / H3-Turbo / H3-ControlNet / H3-MLX / H3-int8 / H3-fp8 / H3-SVDQuant / H3-Fun 等）+ `filter=` 标签（`minimax-h3`、`fasth3`、`base_model:*MiniMax-H3` 各关系）+ 重点作者复扫，全部分页到底；对旧版已收录但搜索漏检的仓逐个直连核验；排除同名非视频仓（如组蛋白 `H3K*`）。

## 自 2026-10-12 快照以来的变化

- 上一版 **1211** 仓（窗口 07-12 → 10-12）→ 本版 **1501** 仓（净增 **+290**）；窗口前移到 2026-08-30，**因 `createdAt` 早于 08-30 而移出 583 仓**（官方基座 `MiniMaxAI/MiniMax-H3` 与 `Comfy-Org/MiniMax-H3` 作为锚点仍保留）。
- 新收录 **901** 仓（含窗口内此前未命中/补录者）。
- 已删除/转私有（直连 API 返回 401，已剔除）**23** 仓，如 `Papina/MiniMax-H3-ref2va-int8`、`taurusduan/MiniMax-H3-Turbo-Lora`、`zerubroberts/MiniMax-H3-FastH3-v1-dense-datafree-ComfyUI`。
- 本次间隔 **7 周**（上一版为 10-12），因此增量远大于单周；分类增量列为「较 10-12」，已含窗口前移剔除的影响。
- **重大新增（官方）**：`MiniMaxAI/MiniMax-H3-Image` 图像模型（2026-11-03）及 `-PE` 提示扩写器、`Comfy-Org/MiniMax-H3-Image`；详见 [community-versions.md §15](community-versions.md#15-2026-11-30-周更新增代表性发行)。
- 值得关注（新仓，按下载量）：
  - [`MiniMaxAI/MiniMax-H3-Image`](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image)（2026-11-03，下载 1114256，Likes 2699）
  - [`Comfy-Org/MiniMax-H3-Image`](https://huggingface.co/Comfy-Org/MiniMax-H3-Image)（2026-11-08，下载 5238938，Likes 816）
  - [`MiniMaxAI/MiniMax-H3-Image-PE`](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image-PE)（2026-11-08，下载 6162，Likes 122）
  - [`FastVideo/FastH3-Omni-Comfy`](https://huggingface.co/FastVideo/FastH3-Omni-Comfy)（2026-10-20，下载 451858，Likes 212）
  - [`lightx2v/Minimax-H3-Turbo-Fusion`](https://huggingface.co/lightx2v/Minimax-H3-Turbo-Fusion)（2026-11-24，下载 27730，Likes 174）
  - [`Hearthscale/MiniMax-H3-Image-GGUF`](https://huggingface.co/Hearthscale/MiniMax-H3-Image-GGUF)（2026-11-10，下载 877337，Likes 24）
  - [`VideoRebirthAI/hyperflow-h3-flash`](https://huggingface.co/VideoRebirthAI/hyperflow-h3-flash)（2026-11-04，下载 1049856，Likes 378）
  - [`SulphurAI/Sulphur-3`](https://huggingface.co/SulphurAI/Sulphur-3)（2026-10-31，下载 888085，Likes 1519）
- 分类为关键词自动归类（旧仓沿用原分类），个别仓可能偏差，以卡页为准；同名非视频/非 H3 仓可能混入（如图像模型相关仓），以卡页为准。

## 分类统计

| 类别 | 数量 | 较 10-12 |
| --- | ---: | ---: |
| 01-官方基座 | 3 | +2 |
| 02-Comfy官方生态重打包 | 2 | +1 |
| 03-量化与剪枝权重 | 116 | -23 |
| 04-GGUF量化 | 84 | +25 |
| 05-Turbo少步加速 | 181 | +30 |
| 06-加速LoRA-Acc | 9 | -3 |
| 07-FastH3蒸馏 | 68 | +10 |
| 08-ControlNet控制 | 4 | -3 |
| 09-风格题材LoRA | 372 | +170 |
| 10-Apple-MLX | 44 | +7 |
| 11-组件-VAE-TE-提示器 | 67 | -4 |
| 12-题材角色LoRA含NSFW | 89 | -46 |
| 13-微调合并实验 | 51 | -19 |
| 14-工作流工具箱 | 23 | +0 |
| 15-镜像转载与其它 | 388 | +143 |
| **合计** | **1501** | **+290** |

## 完整分表

### 01-官方基座

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-07-28 | 5881643 | 7495 | [`MiniMaxAI/MiniMax-H3`](https://huggingface.co/MiniMaxAI/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-03 | 1114256 | 2699 | [`MiniMaxAI/MiniMax-H3-Image`](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-08 | 6162 | 122 | [`MiniMaxAI/MiniMax-H3-Image-PE`](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image-PE) | text-generation | transformers, qwen3_5, image-text-to-text, prompt-expansion, text-to-image, fp4 |

### 02-Comfy官方生态重打包

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-07-30 | 33647226 | 2910 | [`Comfy-Org/MiniMax-H3`](https://huggingface.co/Comfy-Org/MiniMax-H3) |  | comfyui, base_model:MiniMaxAI/MiniMax-H3, base_model:finetune:MiniMaxAI/MiniMax-H3, license:other |
| 2026-11-08 | 5238938 | 816 | [`Comfy-Org/MiniMax-H3-Image`](https://huggingface.co/Comfy-Org/MiniMax-H3-Image) | text-to-image | diffusion-single-file, comfyui, text-to-image, license:other |

### 03-量化与剪枝权重

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-09-22 | 432296 | 135 | [`Winnougan/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI`](https://huggingface.co/Winnougan/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI) | image-to-video | comfyui, video-generation, model-merge, quantization, int8, w4a8 |
| 2026-11-07 | 166959 | 51 | [`BennyDaBall/HyperFlow-H3-Flash-INT8-ComfyUI`](https://huggingface.co/BennyDaBall/HyperFlow-H3-Flash-INT8-ComfyUI) | image-text-to-video | hyperflow-h3, comfyui, int8, convrot, unofficial, reference-to-video |
| 2026-10-21 | 104940 | 38 | [`WAS/Minimax-h3_Singularity_v2_pruned`](https://huggingface.co/WAS/Minimax-h3_Singularity_v2_pruned) | image-to-video | comfyui, video-generation, reference-to-video, pruned, int8, w6a8 |
| 2026-09-05 | 77616 | 77 | [`drbaph/Viggle-Animate-ComfyUI`](https://huggingface.co/drbaph/Viggle-Animate-ComfyUI) | video-to-video | video-generation, character-replacement, viggle, comfyui, int8, convrot |
| 2026-09-10 | 39592 | 16 | [`jfar-z/MiniMax-H3-FL2VA-Ref2VA-Hybrid-NVFP4`](https://huggingface.co/jfar-z/MiniMax-H3-FL2VA-Ref2VA-Hybrid-NVFP4) | image-to-video | comfyui, nvfp4, video-generation, merge, hybrid, license:other |
| 2026-11-15 | 39081 | 46 | [`tuanlai001/H3-IMAGE-PE-HERETIC-NVFP4-COMFYUI`](https://huggingface.co/tuanlai001/H3-IMAGE-PE-HERETIC-NVFP4-COMFYUI) | text-generation | diffusion-single-file, prompt-expansion, text-to-image, fp4, sglang, text-generation |
| 2026-11-10 | 29043 | 16 | [`LSDJesus/MiniMax-H3-Image-fp8-nvfp4`](https://huggingface.co/LSDJesus/MiniMax-H3-Image-fp8-nvfp4) | text-to-image | diffusion-single-file, comfyui, fp8, nvfp4, text-to-image, image-editing |
| 2026-09-30 | 28423 | 11 | [`szwagros/SoL-Refiner-LTX-2.5-H3-int8-convrot`](https://huggingface.co/szwagros/SoL-Refiner-LTX-2.5-H3-int8-convrot) | video-to-video | video, upscaling, ltx-2.5, int8, convrot, license:other |
| 2026-11-10 | 25505 | 38 | [`unsloth/MiniMax-H3-Image-FP8`](https://huggingface.co/unsloth/MiniMax-H3-Image-FP8) | text-to-image | fp8, int8, unsloth, quantized, image-generation, image-editing |
| 2026-11-13 | 21065 | 10 | [`BennyDaBall/MiniMax-H3-Image-ComfyUI-NVFP4`](https://huggingface.co/BennyDaBall/MiniMax-H3-Image-ComfyUI-NVFP4) | text-to-image | diffusion-single-file, comfyui, nvfp4, quantized, image-editing, blackwell |
| 2026-10-22 | 20362 | 28 | [`Abiray/Minimax-h3-Singularity-V2-Pruned`](https://huggingface.co/Abiray/Minimax-h3-Singularity-V2-Pruned) | image-to-video | comfyui, int8, w4a8, quantized, license:other |
| 2026-09-16 | 18934 | 10 | [`sandpies/Minimax-H3-fl2va-ref2va-hybrid-unpruned-int8`](https://huggingface.co/sandpies/Minimax-H3-fl2va-ref2va-hybrid-unpruned-int8) |  | comfyui, minimax, video, audio, diffusion, hybrid |
| 2026-10-19 | 15194 | 3 | [`robertbschuette/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI`](https://huggingface.co/robertbschuette/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI) | image-to-video | comfyui, video-generation, model-merge, quantization, int8, w4a8 |
| 2026-09-04 | 13748 | 31 | [`drbaph/vdn-minimax-h3-int8-convrot-comfyui`](https://huggingface.co/drbaph/vdn-minimax-h3-int8-convrot-comfyui) |  | comfyui, video, int8, quantization, vdn, license:other |
| 2026-11-02 | 12484 | 1 | [`taurusduan/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI`](https://huggingface.co/taurusduan/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI) | image-to-video | comfyui, video-generation, model-merge, quantization, int8, w4a8 |
| 2026-09-30 | 11476 | 7 | [`binglingzhimeng/minimax_h3_hybrid_fl2va_ref2va_b25-49_w6a8`](https://huggingface.co/binglingzhimeng/minimax_h3_hybrid_fl2va_ref2va_b25-49_w6a8) | image-to-video | comfyui, hybrid, w6a8, int6, int8, quantized |
| 2026-09-28 | 9410 | 1 | [`binglingzhimeng/minimax_h3_hybrid_fl2va_ref2va_b25-49_w4a8_mixed`](https://huggingface.co/binglingzhimeng/minimax_h3_hybrid_fl2va_ref2va_b25-49_w4a8_mixed) | image-to-video | comfyui, hybrid, w4a8, int8, quantized, license:apache-2.0 |
| 2026-11-24 | 8663 | 6 | [`n3k0d3v/Sulphur3-INT8-ConvRot`](https://huggingface.co/n3k0d3v/Sulphur3-INT8-ConvRot) | text-to-video | sulphur-3, int8, convrot, comfyui, audio-video, quantized |
| 2026-11-01 | 8228 | 3 | [`Spectrallic/MiniMax-H3-DMAD-int8-convrot`](https://huggingface.co/Spectrallic/MiniMax-H3-DMAD-int8-convrot) | text-to-video | diffusion-single-file, int8, convrot, dmad, distillation, few-step |
| 2026-09-28 | 7460 | 37 | [`QuantFunc/Minimax-H3-Quantfunc-4bit`](https://huggingface.co/QuantFunc/Minimax-H3-Quantfunc-4bit) | text-to-video | custom_minimax_h3, video-generation, quantized, 4-bit, int4, svdquant |
| 2026-11-15 | 6631 | 3 | [`BennyDaBall/HyperFlow-H3-Flash-NVFP4-ComfyUI`](https://huggingface.co/BennyDaBall/HyperFlow-H3-Flash-NVFP4-ComfyUI) | text-to-video | diffusion-single-file, comfyui, nvfp4, quantized, audio, blackwell |
| 2026-11-11 | 5069 | 3 | [`online2311/MiniMax-H3-Image-PE-ComfyUI-NVFP4`](https://huggingface.co/online2311/MiniMax-H3-Image-PE-ComfyUI-NVFP4) | text-generation | comfyui, nvfp4, text-encoder, prompt-expansion, text-to-image, text-generation |
| 2026-10-22 | 4016 | 3 | [`indhic-ai/Minimax-h3_Singularity_v2_pruned`](https://huggingface.co/indhic-ai/Minimax-h3_Singularity_v2_pruned) | image-to-video | comfyui, int8, convrot, pruned, reference-to-video, license:apache-2.0 |
| 2026-10-14 | 3341 | 0 | [`intel-ai/MiniMax-H3-MXFP8-CT-AutoRound`](https://huggingface.co/intel-ai/MiniMax-H3-MXFP8-CT-AutoRound) | text-to-video | mxfp8, fp8, quantized, auto-round, vllm, license:other |
| 2026-11-12 | 3112 | 9 | [`yichengup/minimax_h3-tyc-zs05-ltxqnorm-int8-convrot`](https://huggingface.co/yichengup/minimax_h3-tyc-zs05-ltxqnorm-int8-convrot) | image-to-video | comfyui, int8, audio-video, license:other |
| 2026-11-20 | 3085 | 9 | [`H3-Tiny/MiniMax-H3-Tiny-17B-Pruned-FL2VA`](https://huggingface.co/H3-Tiny/MiniMax-H3-Tiny-17B-Pruned-FL2VA) | image-to-video | video-generation, audio-generation, first-last-frame, pruning, h3-tiny, license:other |
| 2026-11-10 | 3078 | 3 | [`taurusduan/MiniMax-H3-x-Z-Image-hybrid`](https://huggingface.co/taurusduan/MiniMax-H3-x-Z-Image-hybrid) | image-to-video | minimax, z-image, fl2va, ref2va, hybrid, bf16 |
| 2026-09-15 | 2956 | 1 | [`wukaikevin/MiniMax-H3-Singularity-Ref2VA-NVFP4`](https://huggingface.co/wukaikevin/MiniMax-H3-Singularity-Ref2VA-NVFP4) |  | nvfp4, quantization, video-generation, ref2va, license:apache-2.0 |
| 2026-09-07 | 2669 | 8 | [`xtanqn/MiniMax-H3-fl2va-ref2va-b25-49-r1024-r0`](https://huggingface.co/xtanqn/MiniMax-H3-fl2va-ref2va-b25-49-r1024-r0) |  | video-generation, hybrid, fp8, diffusion-models, license:other |
| 2026-10-21 | 1861 | 0 | [`cokeadrink/minimax-h3-fl2va-pruned-bf16`](https://huggingface.co/cokeadrink/minimax-h3-fl2va-pruned-bf16) | text-to-video | diffusion-single-file, comfyui, bf16, license:other |
| 2026-10-27 | 1594 | 0 | [`cokeadrink/minimax-h3-int8-base-ref2va`](https://huggingface.co/cokeadrink/minimax-h3-int8-base-ref2va) | text-to-video | comfyui, runpod, int8, reference-to-video, license:other |
| 2026-09-07 | 1299 | 0 | [`cccian091/MiniMax-H3-T2V-NVFP4`](https://huggingface.co/cccian091/MiniMax-H3-T2V-NVFP4) | text-to-video | comfyui, nvfp4, quantized, video, license:other |
| 2026-11-19 | 1211 | 4 | [`H3-Tiny/MiniMax-H3-Tiny-17B-Pruned-Ref2VA`](https://huggingface.co/H3-Tiny/MiniMax-H3-Tiny-17B-Pruned-Ref2VA) | text-to-video | video-generation, audio-generation, reference-to-video, pruning, h3-tiny, license:other |
| 2026-09-18 | 1109 | 1 | [`t8star/Meridian-Comfy`](https://huggingface.co/t8star/Meridian-Comfy) | video-to-video | comfyui, meridian, camera-control, int8, convrot, zh |
| 2026-11-10 | 1048 | 4 | [`tsolful/Minimax_H3_Image_INT6_INT4GPTQ`](https://huggingface.co/tsolful/Minimax_H3_Image_INT6_INT4GPTQ) | text-to-image | diffusion-single-file, text-to-image, comfyui, diffusion, minimax-h3-image, int4 |
| 2026-10-22 | 817 | 7 | [`Winnougan/MiniMax-H3-PTD-LoRAs-Quantized-ComfyUI`](https://huggingface.co/Winnougan/MiniMax-H3-PTD-LoRAs-Quantized-ComfyUI) |  | comfyui, video-generation, audio-video, few-step, distillation, pruned |
| 2026-11-01 | 687 | 5 | [`FastVideo/Pika-H3-Flex-NVFP4-QAD`](https://huggingface.co/FastVideo/Pika-H3-Flex-NVFP4-QAD) | image-to-video | video-generation, reference-to-video, fastvideo, pika-h3-flex, nvfp4, qad |
| 2026-11-16 | 624 | 1 | [`ibyteohdear/MiniMax-H3-Pruned-LightX8-hybrid-Fused`](https://huggingface.co/ibyteohdear/MiniMax-H3-Pruned-LightX8-hybrid-Fused) | image-to-video | audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-11-22 | 394 | 0 | [`MIHUJIOUY/MiniMax-H3-FP4`](https://huggingface.co/MIHUJIOUY/MiniMax-H3-FP4) | image-to-video | nvfp4, fp4, blackwell, quantized, en, license:other |
| 2026-09-07 | 347 | 11 | [`speach1sdef178/VDN-H3-INT8-ConvRot-ComfyUI`](https://huggingface.co/speach1sdef178/VDN-H3-INT8-ConvRot-ComfyUI) |  | comfyui, minimax, vdn, int8, convrot, video-generation |
| 2026-09-12 | 337 | 0 | [`ibyteohdear/MiniMax-H3-Pruned-LightX8-Fused`](https://huggingface.co/ibyteohdear/MiniMax-H3-Pruned-LightX8-Fused) | image-text-to-video | custom_code, license:other |
| 2026-09-23 | 295 | 0 | [`kato96/Viggle-Animate-ComfyUI`](https://huggingface.co/kato96/Viggle-Animate-ComfyUI) | video-to-video | video-generation, character-replacement, viggle, comfyui, int8, convrot |
| 2026-11-20 | 271 | 3 | [`hoidhxd/HyperFlow-H3-Flash-INT8-ComfyUI-Hybrid`](https://huggingface.co/hoidhxd/HyperFlow-H3-Flash-INT8-ComfyUI-Hybrid) | image-text-to-video | hyperflow-h3, comfyui, int8, convrot, hybrid-model, unofficial |
| 2026-09-05 | 264 | 2 | [`1ronman1993/MiniMax-H3-SVDQuant-int4-pdd8`](https://huggingface.co/1ronman1993/MiniMax-H3-SVDQuant-int4-pdd8) |  | svdquant, nunchaku, comfyui, video-generation, license:apache-2.0 |
| 2026-11-25 | 253 | 3 | [`Jianqiao1/MiniMax-H3-Image-Lossless-Pruned-ComfyUI`](https://huggingface.co/Jianqiao1/MiniMax-H3-Image-Lossless-Pruned-ComfyUI) | text-to-image | quantized, stable-diffusion.cpp, image-generation, image-editing, text-to-image, license:other |
| 2026-11-10 | 221 | 6 | [`WaveCut/MiniMax-H3-Image-OrbitQuant-W4A8`](https://huggingface.co/WaveCut/MiniMax-H3-Image-OrbitQuant-W4A8) | text-to-image | orbitquant, w4a8, 4-bit, gptq, quantized, text-to-image |
| 2026-11-10 | 214 | 1 | [`WaveCut/MiniMax-H3-Image-Pruned`](https://huggingface.co/WaveCut/MiniMax-H3-Image-Pruned) | text-to-image | minimax-h3-image, text-to-image, image-editing, pruned, license:other |
| 2026-11-11 | 203 | 0 | [`EliovpAI/MiniMax-H3-Image-FP8-Paiton-RDNA4`](https://huggingface.co/EliovpAI/MiniMax-H3-Image-FP8-Paiton-RDNA4) | text-to-image | minimax-h3-image, image-editing, fp8, amd, rocm, rdna4 |
| 2026-11-16 | 201 | 1 | [`AIModelMaestro/MiniMax-H3-Image-NVFP4`](https://huggingface.co/AIModelMaestro/MiniMax-H3-Image-NVFP4) | text-to-image | comfyui, nvfp4, quantized, text-to-image, image-to-image, image-editing |
| 2026-09-28 | 184 | 16 | [`isichan-ai/MiniMax-H3-FL2VA-norefiner`](https://huggingface.co/isichan-ai/MiniMax-H3-FL2VA-norefiner) |  | comfyui, video-generation, int8, license:other |
| 2026-09-25 | 174 | 0 | [`Ziyaad30/minimax-h3-fp8`](https://huggingface.co/Ziyaad30/minimax-h3-fp8) | text-to-video | minimax, h3, quantization, quantized, fp8, float8 |
| 2026-10-28 | 160 | 0 | [`addlabsviral/minimax-h3-fp8`](https://huggingface.co/addlabsviral/minimax-h3-fp8) |  | license:other, diffusers:MiniMaxH3ModularPipeline |
| 2026-09-01 | 146 | 2 | [`rootonchair/MiniMax-H3-nunchaku-lite-nvfp4`](https://huggingface.co/rootonchair/MiniMax-H3-nunchaku-lite-nvfp4) |  | nunchaku-lite, svdquant, quantized, nvfp4, video, license:other |
| 2026-10-06 | 143 | 0 | [`zzdfildd/Viggle-Animate-ComfyUI`](https://huggingface.co/zzdfildd/Viggle-Animate-ComfyUI) | video-to-video | video-generation, character-replacement, viggle, comfyui, int8, convrot |
| 2026-09-24 | 129 | 0 | [`aiinfluencer00/Viggle-Animate-ComfyUI`](https://huggingface.co/aiinfluencer00/Viggle-Animate-ComfyUI) | video-to-video | video-generation, character-replacement, viggle, comfyui, int8, convrot |
| 2026-09-01 | 129 | 1 | [`rootonchair/MiniMax-H3-nunchaku-lite-int4`](https://huggingface.co/rootonchair/MiniMax-H3-nunchaku-lite-int4) |  | nunchaku-lite, svdquant, quantized, int4, video, license:other |
| 2026-11-10 | 116 | 2 | [`prithivMLmods/MiniMax-H3-Image-PE-NVFP4-MTP-Repacked`](https://huggingface.co/prithivMLmods/MiniMax-H3-Image-PE-NVFP4-MTP-Repacked) | image-text-to-text | transformers, qwen3_5, image-text-to-text, mtp, speculative-decoding, text-generation-inference |
| 2026-09-03 | 115 | 3 | [`1ronman1993/MiniMax-H3-SVDQuant-fp4-pdd8`](https://huggingface.co/1ronman1993/MiniMax-H3-SVDQuant-fp4-pdd8) |  | svdquant, nunchaku, comfyui, video-generation, license:apache-2.0 |
| 2026-11-15 | 90 | 0 | [`EliovpAI/MiniMax-H3-FP8-Paiton-RDNA4`](https://huggingface.co/EliovpAI/MiniMax-H3-FP8-Paiton-RDNA4) | text-to-video | paiton, video-generation, reference-to-video, amd, rocm, rdna4 |
| 2026-11-02 | 68 | 2 | [`FastVideo/Pika-H3-Flex-NVFP4-FP4Attn-QAD`](https://huggingface.co/FastVideo/Pika-H3-Flex-NVFP4-FP4Attn-QAD) | image-to-video | video-generation, reference-to-video, fastvideo, pika-h3-flex, nvfp4, fp4-attention |
| 2026-10-07 | 62 | 2 | [`ai-server-mgr/MiniMax-H3-SDNQ-uint4`](https://huggingface.co/ai-server-mgr/MiniMax-H3-SDNQ-uint4) | image-text-to-video | sdnq, uint4, quantized, license:other, diffusers:MiniMaxH3ModularPipeline, 8-bit |
| 2026-09-13 | 53 | 6 | [`stdstu123/LynnReal-Onmi-flash-beta-0.1`](https://huggingface.co/stdstu123/LynnReal-Onmi-flash-beta-0.1) |  | arxiv:2609.15863, int8, video-generation, diffusers:MiniMaxH3ModularPipeline, 8-bit |
| 2026-09-04 | 44 | 0 | [`aufjsufjaujda3/vdn-minimax-h3-int8-convrot-comfyui`](https://huggingface.co/aufjsufjaujda3/vdn-minimax-h3-int8-convrot-comfyui) |  | comfyui, video, int8, quantization, vdn, license:other |
| 2026-09-05 | 43 | 12 | [`Raretutor/vdn-minimax-h3-comfyui-int8-convrot`](https://huggingface.co/Raretutor/vdn-minimax-h3-comfyui-int8-convrot) | text-to-video | comfyui, video-generation, vdn, int8, convrot, license:other |
| 2026-11-11 | 43 | 0 | [`SD-Next/MiniMax-H3-Image-SDNQ-uint4-svd-hadamard-dynamic`](https://huggingface.co/SD-Next/MiniMax-H3-Image-SDNQ-uint4-svd-hadamard-dynamic) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, sdnq, quantization |
| 2026-10-27 | 36 | 1 | [`ParisNeo/MiniMax-H3-FL2VA-FP8`](https://huggingface.co/ParisNeo/MiniMax-H3-FL2VA-FP8) | image-to-video | vllm, vllm-omni, fp8, minimax, quantized, lollms |
| 2026-10-25 | 36 | 0 | [`lightweight/MiniMax-H3-Pruned-full`](https://huggingface.co/lightweight/MiniMax-H3-Pruned-full) | image-to-video | pruned, mirror, license:other |
| 2026-09-12 | 19 | 0 | [`voosq/minimax-h3-nvfp4-fp8`](https://huggingface.co/voosq/minimax-h3-nvfp4-fp8) | text-to-video | nvfp4, fp8, quantized, video-generation, audio-generation, comfyui |
| 2026-10-09 | 12 | 1 | [`Ziyaad30/MiniMax-H3-Pruned`](https://huggingface.co/Ziyaad30/MiniMax-H3-Pruned) | image-text-to-video | license:other |
| 2026-10-15 | 9 | 1 | [`az420/MiniMax-H3-Pruned-INT8-Image-Training-Fused`](https://huggingface.co/az420/MiniMax-H3-Pruned-INT8-Image-Training-Fused) |  | diffusion-single-file, image-training, license:other |
| 2026-10-25 | 0 | 3 | [`Bunsei/MiniMax-H3-Ref2VA-FP8-Radiance`](https://huggingface.co/Bunsei/MiniMax-H3-Ref2VA-FP8-Radiance) | image-to-video | radiance, rad, fp8, rocm, video-generation, reference-to-video |
| 2026-09-09 | 0 | 0 | [`EliovpAI/MiniMax-H3-W4A8-Paiton-RDNA4`](https://huggingface.co/EliovpAI/MiniMax-H3-W4A8-Paiton-RDNA4) | text-to-video | paiton, amd, rocm, rdna4, gfx1201, compiled-model |
| 2026-09-22 | 0 | 0 | [`Felldude/QWEN_32B_Comfy_MinimaxH3_Pruned_FP32`](https://huggingface.co/Felldude/QWEN_32B_Comfy_MinimaxH3_Pruned_FP32) | text-generation | transformers, text-generation, arxiv:2505.09388, license:apache-2.0, endpoints_compatible |
| 2026-09-24 | 0 | 0 | [`JeffDing/MiniMax_h3_int8_demo`](https://huggingface.co/JeffDing/MiniMax_h3_int8_demo) |  |  |
| 2026-09-21 | 0 | 1 | [`JoyFusionAI/dt-minimax-h3`](https://huggingface.co/JoyFusionAI/dt-minimax-h3) | text-to-video | draw-things, s4nnc, license:other |
| 2026-10-05 | 0 | 0 | [`Labourer/makautini_MINIMAX_H3_merged_int8_v1.safetensors`](https://huggingface.co/Labourer/makautini_MINIMAX_H3_merged_int8_v1.safetensors) |  |  |
| 2026-11-26 | 0 | 0 | [`Maximilian228/MiniMax-H3-pi-H3-NVFP4-GPTQ`](https://huggingface.co/Maximilian228/MiniMax-H3-pi-H3-NVFP4-GPTQ) | text-to-video | comfyui, nvfp4, gptq, video-generation, audio, blackwell |
| 2026-11-20 | 0 | 0 | [`NotConcerned/minimax-h3-image-int8`](https://huggingface.co/NotConcerned/minimax-h3-image-int8) |  |  |
| 2026-09-13 | 0 | 6 | [`OpenVDN/vdn-minimax-h3-edge`](https://huggingface.co/OpenVDN/vdn-minimax-h3-edge) | text-to-video | freevideo, vdn, fp8, video-generation, audio-generation, en |
| 2026-10-05 | 0 | 1 | [`RunningHubAI/rh-camera-motion-h3-lora-v1-3000-pruned-lora`](https://huggingface.co/RunningHubAI/rh-camera-motion-h3-lora-v1-3000-pruned-lora) |  | comfyui |
| 2026-09-25 | 0 | 4 | [`RunningHubAI/rh-dasiwaminimaxh3-dasiwahybridv2-int8-unet`](https://huggingface.co/RunningHubAI/rh-dasiwaminimaxh3-dasiwahybridv2-int8-unet) | text-to-video | comfyui, unet |
| 2026-11-25 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2va-pruned-in8-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2va-pruned-in8-unet) |  |  |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2va-pruned-int8-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2va-pruned-int8-unet) | text-to-video | comfyui, unet |
| 2026-09-25 | 0 | 3 | [`RunningHubAI/rh-minimax-h3-hybrid-fl2va-ref2va-b25-49-int8-r-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-hybrid-fl2va-ref2va-b25-49-int8-r-unet) | text-to-video | comfyui, unet |
| 2026-11-04 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-ref2va-pruned-zs05-int8-convrot.safetensors-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2va-pruned-zs05-int8-convrot.safetensors-unet) | text-to-video | comfyui, unet |
| 2026-11-25 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-tyc-zs05-ltxqnorm-int8-convrot.safetensors-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-tyc-zs05-ltxqnorm-int8-convrot.safetensors-unet) |  |  |
| 2026-10-18 | 0 | 5 | [`StillDeadcode/minimax-h3-fp8`](https://huggingface.co/StillDeadcode/minimax-h3-fp8) | text-to-video | radiance, rocm, amd, rdna4, fp8, latent-upscaler |
| 2026-10-26 | 0 | 0 | [`Yi30/MiniMax-H3-FL2VA-SVD-MXFP4`](https://huggingface.co/Yi30/MiniMax-H3-FL2VA-SVD-MXFP4) | image-text-to-video | vllm-omni, fl2va, svdquant, mxfp4, w4a4, blackwell |
| 2026-10-24 | 0 | 0 | [`ZhenYaoWang/sol-h3-fp8-5090`](https://huggingface.co/ZhenYaoWang/sol-h3-fp8-5090) |  |  |
| 2026-09-28 | 0 | 4 | [`aireet/viggle-animate-workflow`](https://huggingface.co/aireet/viggle-animate-workflow) | image-to-video | comfyui, video-generation, quantized, int8, viggle, license:other |
| 2026-11-23 | 0 | 0 | [`boricuapab/Minimax-h3_Singularity_ref2va_v1.3_pruned_w6a8`](https://huggingface.co/boricuapab/Minimax-h3_Singularity_ref2va_v1.3_pruned_w6a8) |  |  |
| 2026-11-23 | 0 | 1 | [`boricuapab/Minimax-h3_Singularity_ref2va_v2_pruned_w6a8`](https://huggingface.co/boricuapab/Minimax-h3_Singularity_ref2va_v2_pruned_w6a8) |  |  |
| 2026-11-22 | 0 | 1 | [`cgg507/MiniMax-H3-FP8-TP4`](https://huggingface.co/cgg507/MiniMax-H3-FP8-TP4) | text-to-video | video-generation, fp8, license:other |
| 2026-09-17 | 0 | 7 | [`cicalooo/MiniMax-H3-hybrid-b45-49-rtx3090-w4a8-int8`](https://huggingface.co/cicalooo/MiniMax-H3-hybrid-b45-49-rtx3090-w4a8-int8) | text-to-video | comfyui, video-generation, diffusion-transformer, quantization, int8, w4a8 |
| 2026-10-10 | 0 | 0 | [`cnmds/minimax-h3-tp2-int8-561a6211`](https://huggingface.co/cnmds/minimax-h3-tp2-int8-561a6211) |  |  |
| 2026-10-10 | 0 | 0 | [`cobrasnake141/h3-a100-int8`](https://huggingface.co/cobrasnake141/h3-a100-int8) |  |  |
| 2026-08-30 | 0 | 1 | [`corechan/MiniMax-H3_nvfp4`](https://huggingface.co/corechan/MiniMax-H3_nvfp4) | text-generation | text-generation, video-generation, quantized, nvfp4, bitsandbytes, license:other |
| 2026-09-12 | 0 | 3 | [`corechan/MiniMax_H3_Torchao018`](https://huggingface.co/corechan/MiniMax_H3_Torchao018) | text-to-video | video-generation, quantized, torchao, nvfp4, int8, nf4 |
| 2026-10-25 | 0 | 1 | [`gearwave00001/MiniMax-H3-dasiwaHybridV4-fp8-rad`](https://huggingface.co/gearwave00001/MiniMax-H3-dasiwaHybridV4-fp8-rad) | text-to-video | radiance, rocm, amd, rdna4, fp8, reference-to-video |
| 2026-09-02 | 0 | 0 | [`herb786/MiniMaxH3-acheze-int8`](https://huggingface.co/herb786/MiniMaxH3-acheze-int8) |  |  |
| 2026-10-10 | 0 | 3 | [`jeuzu/Dasiwa_MiniMax_H3_V4_int8`](https://huggingface.co/jeuzu/Dasiwa_MiniMax_H3_V4_int8) |  |  |
| 2026-11-19 | 0 | 0 | [`kefallrain/MiniMax-H3-Image-Exact-adaLN-NVFP4`](https://huggingface.co/kefallrain/MiniMax-H3-Image-Exact-adaLN-NVFP4) | text-to-image | comfyui, minimax-h3-image, nvfp4, quantized, blackwell, text-to-image |
| 2026-09-27 | 0 | 2 | [`nrxdkx/minimax_h3_fl2va_pruned_int8_convrot`](https://huggingface.co/nrxdkx/minimax_h3_fl2va_pruned_int8_convrot) |  |  |
| 2026-09-02 | 0 | 2 | [`pottokao/H3-RotNVFP4-ComfyUI-Loader`](https://huggingface.co/pottokao/H3-RotNVFP4-ComfyUI-Loader) |  | comfyui, nunchaku, nvfp4, fp4, video, blackwell |
| 2026-09-02 | 0 | 2 | [`pottokao/MiniMax-H3-NVFP4-rotated`](https://huggingface.co/pottokao/MiniMax-H3-NVFP4-rotated) | text-to-video | comfyui, nvfp4, fp4, quantization, video, audio |
| 2026-09-08 | 0 | 0 | [`pottokao/minimax-h3-2x16gb`](https://huggingface.co/pottokao/minimax-h3-2x16gb) | text-to-video | vllm-omni, video-generation, audio-generation, nvfp4, quantized, blackwell |
| 2026-11-17 | 0 | 0 | [`rkcth/MiniMax-H3-FL2VA-Radiance-W4A8`](https://huggingface.co/rkcth/MiniMax-H3-FL2VA-Radiance-W4A8) | image-to-video | radiance, amd, rad2, w4a8, video-generation, license:other |
| 2026-11-17 | 0 | 0 | [`rkcth/MiniMax-H3-Ref2VA-Radiance-W4A8`](https://huggingface.co/rkcth/MiniMax-H3-Ref2VA-Radiance-W4A8) | image-text-to-video | radiance, amd, rad2, w4a8, video-generation, license:other |
| 2026-10-11 | 0 | 0 | [`rockstarengine/vflash-h3-prepared`](https://huggingface.co/rockstarengine/vflash-h3-prepared) |  | video-generation, fp8, vflash, license:other |
| 2026-11-29 | 0 | 0 | [`sfumato-ai/MiniMax-H3-INT4`](https://huggingface.co/sfumato-ai/MiniMax-H3-INT4) | image-to-video | video-generation, int4, w4a4, w4a8, svdquant, hsvdquant |
| 2026-08-31 | 0 | 0 | [`suanyu/MiniMax-H3-Star7-INT8`](https://huggingface.co/suanyu/MiniMax-H3-Star7-INT8) |  |  |
| 2026-09-01 | 0 | 0 | [`tomas-organization/minimax-h3-ref2va-cache-int8`](https://huggingface.co/tomas-organization/minimax-h3-ref2va-cache-int8) |  |  |
| 2026-11-03 | 0 | 1 | [`wsjLL/MiniMax-H3-NVFP4`](https://huggingface.co/wsjLL/MiniMax-H3-NVFP4) | text-to-video | comfyui, nvfp4, quantized, video, license:other |
| 2026-10-05 | 0 | 0 | [`x-atm-x/MiniMax-H3-FP8`](https://huggingface.co/x-atm-x/MiniMax-H3-FP8) | image-text-to-video | fp8, int8, quantized, video-generation, unsloth, en |
| 2026-09-16 | 0 | 0 | [`xt111/MiniMax-H3-NVFP4`](https://huggingface.co/xt111/MiniMax-H3-NVFP4) | text-to-video | comfyui, nvfp4, quantized, video, license:other |
| 2026-11-13 | 0 | 1 | [`zzb1420/MiniMax-H3-ref2va-V5xs-INT8`](https://huggingface.co/zzb1420/MiniMax-H3-ref2va-V5xs-INT8) | image-to-video | comfyui, omni-modal, video, audio, minimax, hailuo |

### 04-GGUF量化

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-11-10 | 877337 | 24 | [`Hearthscale/MiniMax-H3-Image-GGUF`](https://huggingface.co/Hearthscale/MiniMax-H3-Image-GGUF) | text-to-image | gguf, stable-diffusion.cpp, text-to-image, image-to-image, image-editing, minimax |
| 2026-11-10 | 343836 | 366 | [`Abiray/MiniMax-H3-Image-GGUF`](https://huggingface.co/Abiray/MiniMax-H3-Image-GGUF) | text-to-image | gguf, text-to-image, image-to-image, image-editing, minimax, minimax-h3-image |
| 2026-11-12 | 335630 | 63 | [`unsloth/MiniMax-H3-Image-GGUF`](https://huggingface.co/unsloth/MiniMax-H3-Image-GGUF) | text-to-image | gguf, unsloth, quantized, stable-diffusion.cpp, image-generation, image-editing |
| 2026-10-13 | 109115 | 58 | [`webmp3/Sakura-MiniMax-H3-Uncensored-GGUF`](https://huggingface.co/webmp3/Sakura-MiniMax-H3-Uncensored-GGUF) | image-text-to-video | gguf, sakura, stable-diffusion.cpp, text-encoder, uncensored, abliterated |
| 2026-11-22 | 72575 | 21 | [`Abiray/Sulphur-3-GGUF`](https://huggingface.co/Abiray/Sulphur-3-GGUF) | text-to-video | gguf, sulphur-3, comfyui, audio-video, quantized, license:other |
| 2026-11-11 | 60502 | 5 | [`AtomicChat/MiniMax-H3-Image-GGUF`](https://huggingface.co/AtomicChat/MiniMax-H3-Image-GGUF) | text-to-image | gguf, comfyui, stable-diffusion.cpp, minimax-h3-image, text-to-image, image-editing |
| 2026-10-21 | 55183 | 3 | [`pottokao/MiniMax-H3-TextEncoder-16GB-abliterated-GGUF`](https://huggingface.co/pottokao/MiniMax-H3-TextEncoder-16GB-abliterated-GGUF) |  | gguf, text-encoder, abliterated, comfyui, license:apache-2.0, endpoints_compatible |
| 2026-10-20 | 53001 | 6 | [`pottokao/MiniMax-H3-TextEncoder-16GB-GGUF`](https://huggingface.co/pottokao/MiniMax-H3-TextEncoder-16GB-GGUF) |  | gguf, text-encoder, comfyui, license:apache-2.0, endpoints_compatible, imatrix |
| 2026-09-05 | 34383 | 17 | [`pottokao/MiniMax-H3-TextEncoder-Qwen3VL-32B-abliterated-GGUF`](https://huggingface.co/pottokao/MiniMax-H3-TextEncoder-Qwen3VL-32B-abliterated-GGUF) | image-text-to-text | gguf, q3_k_s, abliterated, uncensored, text-encoder, image-text-to-text |
| 2026-10-22 | 30224 | 14 | [`Abiray/Minimax-h3-Singularity-V2-Pruned-GGUF`](https://huggingface.co/Abiray/Minimax-h3-Singularity-V2-Pruned-GGUF) | image-to-video | gguf, comfyui, singularity, quantized, license:other |
| 2026-11-04 | 28391 | 1 | [`AtomicChat/P-H3-Image-GGUF`](https://huggingface.co/AtomicChat/P-H3-Image-GGUF) | text-to-image | gguf, comfyui, stable-diffusion.cpp, p-h3-image, text-to-image, image-editing |
| 2026-10-12 | 23025 | 0 | [`webmp3/Sakura-MiniMax-H3-GGUF`](https://huggingface.co/webmp3/Sakura-MiniMax-H3-GGUF) | image-text-to-video | gguf, sakura, stable-diffusion.cpp, video-generation, audio-video, imatrix |
| 2026-11-12 | 18595 | 1 | [`pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-GGUF`](https://huggingface.co/pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-GGUF) | image-text-to-text | gguf, prompt-rewriting, ref2va, image-text-to-text, en, license:other |
| 2026-09-20 | 13887 | 2 | [`eraiko/Qwen3-VL-32B-Ultra-Heretic-Minimax-H3-GGUF`](https://huggingface.co/eraiko/Qwen3-VL-32B-Ultra-Heretic-Minimax-H3-GGUF) |  | gguf, endpoints_compatible, imatrix, conversational |
| 2026-10-28 | 13515 | 5 | [`Abiray/10Eros-Max-Turbo-Beta7-GGUF`](https://huggingface.co/Abiray/10Eros-Max-Turbo-Beta7-GGUF) |  | gguf, comfyui, video-generation, 10eros-max, turbo, 8-step |
| 2026-11-11 | 11942 | 18 | [`realrebelai/Minimax-H3-Image_GGUFs`](https://huggingface.co/realrebelai/Minimax-H3-Image_GGUFs) |  | gguf, minimax, h3-image, comfyui, quantization, low-vram |
| 2026-11-15 | 11103 | 0 | [`yasutoshi-lab/MiniMax-H3-GGUF`](https://huggingface.co/yasutoshi-lab/MiniMax-H3-GGUF) | image-text-to-video | gguf, license:other |
| 2026-11-12 | 10687 | 2 | [`mradermacher/MiniMax-H3-Image-PE-GGUF`](https://huggingface.co/mradermacher/MiniMax-H3-Image-PE-GGUF) | text-to-image | transformers, gguf, prompt-expansion, text-to-image, fp4, sglang |
| 2026-11-12 | 10157 | 0 | [`pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-GGUF`](https://huggingface.co/pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-GGUF) | image-text-to-text | gguf, prompt-rewriting, fl2va, image-text-to-text, en, license:other |
| 2026-11-18 | 9432 | 2 | [`mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-GGUF`](https://huggingface.co/mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-GGUF) |  | transformers, gguf, qwen3.5, qwen3.8, minimax, heretic |
| 2026-11-12 | 8244 | 1 | [`pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA-GGUF`](https://huggingface.co/pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA-GGUF) | image-text-to-text | gguf, prompt-rewriting, ref2va, image-text-to-text, en, license:apache-2.0 |
| 2026-11-12 | 7845 | 4 | [`yasutoshi-lab/MiniMax-H3-Image-GGUF`](https://huggingface.co/yasutoshi-lab/MiniMax-H3-Image-GGUF) | text-to-image | gguf, image-generation, image-editing, text-to-image, license:other |
| 2026-10-29 | 7591 | 0 | [`AbrahamPJ/fasth3-dense-v1-q4_0-gguf`](https://huggingface.co/AbrahamPJ/fasth3-dense-v1-q4_0-gguf) | text-to-video | gguf, android, license:other |
| 2026-11-12 | 7576 | 3 | [`vantagewithai/MiniMax-H3-Image-ComfyUI-GGUF`](https://huggingface.co/vantagewithai/MiniMax-H3-Image-ComfyUI-GGUF) | text-to-image | diffusion-single-file, gguf, comfyui, text-to-image, license:other |
| 2026-10-20 | 6984 | 8 | [`Abiray/FastH3-Omni-GGUF`](https://huggingface.co/Abiray/FastH3-Omni-GGUF) | text-to-video | comfyui, gguf, fasth3, fasth3-omni, video-generation, audio-video |
| 2026-10-02 | 6840 | 12 | [`Abiray/10Eros-Max-Turbo-Hybrid-Beta5-GGUF`](https://huggingface.co/Abiray/10Eros-Max-Turbo-Hybrid-Beta5-GGUF) | image-text-to-video | gguf, comfyui, license:other |
| 2026-11-04 | 6378 | 0 | [`AbrahamPJ/minimax-h3-ref2va-pruned-q4_0-gguf`](https://huggingface.co/AbrahamPJ/minimax-h3-ref2va-pruned-q4_0-gguf) |  | gguf, reference-to-video, android, license:other |
| 2026-11-12 | 5851 | 5 | [`pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA-GGUF`](https://huggingface.co/pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA-GGUF) | image-text-to-text | gguf, prompt-rewriting, fl2va, image-text-to-text, en, license:apache-2.0 |
| 2026-11-10 | 5022 | 2 | [`LSDJesus/MiniMax-H3-Image-GGUF`](https://huggingface.co/LSDJesus/MiniMax-H3-Image-GGUF) | text-to-image | gguf, comfyui, text-to-image, image-editing, license:other |
| 2026-11-13 | 4988 | 0 | [`devin-lai/MiniMax-H3-Image-ARA1-GGUF`](https://huggingface.co/devin-lai/MiniMax-H3-Image-ARA1-GGUF) | text-to-image | gguf, q8_0, image-generation, image-editing, image-to-image, sglang |
| 2026-09-06 | 4687 | 2 | [`Raretutor/Qwen3-VL-32B-MiniMax-H3-GGUF`](https://huggingface.co/Raretutor/Qwen3-VL-32B-MiniMax-H3-GGUF) | image-text-to-text | gguf, quantized, vision, qwen, qwen3, image-text-to-text |
| 2026-10-19 | 4610 | 1 | [`udero/minimax-h3-turbo-gguf`](https://huggingface.co/udero/minimax-h3-turbo-gguf) | text-to-video | gguf, video-generation, audio-generation, turbo, 8-step, license:other |
| 2026-11-10 | 4539 | 2 | [`prithivMLmods/MiniMax-H3-Image-PE-NVFP4-GGUF`](https://huggingface.co/prithivMLmods/MiniMax-H3-Image-PE-NVFP4-GGUF) | image-text-to-text | transformers, gguf, qwen3_5, text-generation-inference, stable, Model Optimizer |
| 2026-11-04 | 4506 | 4 | [`vantagewithai/P-H3-Image-ComfyUI-GGUF`](https://huggingface.co/vantagewithai/P-H3-Image-ComfyUI-GGUF) | text-to-image | diffusion-single-file, gguf, comfyui, text-to-image, image-to-image, image-generation |
| 2026-11-18 | 4190 | 0 | [`mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-i1-GGUF`](https://huggingface.co/mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-i1-GGUF) |  | transformers, gguf, qwen3.5, qwen3.8, minimax, heretic |
| 2026-09-25 | 3785 | 1 | [`ZawShiShawn/Gestura-MiniMax-H3-VAE-GGUF`](https://huggingface.co/ZawShiShawn/Gestura-MiniMax-H3-VAE-GGUF) | image-to-video | gguf, android, video, quantized, vae, license:other |
| 2026-11-12 | 3376 | 1 | [`moonbox-dev/hyperflow-h3-flash-ref2va-GGUF`](https://huggingface.co/moonbox-dev/hyperflow-h3-flash-ref2va-GGUF) | text-to-video | gguf, moonbox, hyperflow, reference-to-video, video-generation, audio-generation |
| 2026-09-18 | 3168 | 40 | [`Abiray/MiniMax-H3-Singularity-GGUF`](https://huggingface.co/Abiray/MiniMax-H3-Singularity-GGUF) | image-to-video | gguf, audio-video, comfyui, quantized, license:other |
| 2026-09-16 | 3037 | 6 | [`Abiray/MiniMax-H3-Pruned-Ref-Delta-Fused-GGUF`](https://huggingface.co/Abiray/MiniMax-H3-Pruned-Ref-Delta-Fused-GGUF) | image-to-video | gguf, comfyui, video-generation, license:other |
| 2026-09-13 | 2860 | 22 | [`Abiray/10Eros-Max-Hybrid-Beta5-GGUF`](https://huggingface.co/Abiray/10Eros-Max-Hybrid-Beta5-GGUF) | image-text-to-video | gguf, comfyui, license:other |
| 2026-11-22 | 2680 | 3 | [`mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic-i1-GGUF`](https://huggingface.co/mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic-i1-GGUF) |  | transformers, gguf, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt |
| 2026-11-03 | 2422 | 5 | [`realrebelai/P-H3-Image_GGUFs`](https://huggingface.co/realrebelai/P-H3-Image_GGUFs) |  | gguf, image-generation, comfyui, quantization, low-vram, minimax |
| 2026-11-18 | 2398 | 0 | [`AbrahamPJ/minimax-h3-image-q4_0-gguf`](https://huggingface.co/AbrahamPJ/minimax-h3-image-q4_0-gguf) | text-to-image | gguf, text-to-image, license:other |
| 2026-09-29 | 2258 | 0 | [`ldov/MiniMax-H3-GGUF`](https://huggingface.co/ldov/MiniMax-H3-GGUF) | image-text-to-video | gguf, video-generation, stable-diffusion.cpp, unsloth, minimax, en |
| 2026-09-08 | 2079 | 2 | [`alibaybay/MiniMax-H3-Prompt-Rewriter-GGUF`](https://huggingface.co/alibaybay/MiniMax-H3-Prompt-Rewriter-GGUF) | text-generation | gguf, ollama, qwen2, prompt-rewriter, video-generation, text-generation |
| 2026-10-21 | 2005 | 9 | [`realrebelai/FastH3-Omni_GGUFs`](https://huggingface.co/realrebelai/FastH3-Omni_GGUFs) | image-text-to-video | comfyui, gguf, fasth3, fasth3-omni, fastvideo, quantization |
| 2026-11-16 | 1770 | 0 | [`molbal/miniMax-H3-Image-GGUF`](https://huggingface.co/molbal/miniMax-H3-Image-GGUF) | text-to-image | gguf, text-to-image, image-editing, comfyui, license:other |
| 2026-11-03 | 1744 | 1 | [`SearchingMan/P-H3-Image-GGUF`](https://huggingface.co/SearchingMan/P-H3-Image-GGUF) | text-to-image | gguf, stable-diffusion.cpp, text-to-image, image-editing, license:other |
| 2026-11-12 | 1737 | 0 | [`moonbox-dev/hyperflow-h3-flash-GGUF`](https://huggingface.co/moonbox-dev/hyperflow-h3-flash-GGUF) | text-to-video | gguf, moonbox, hyperflow, video-generation, audio-generation, license:other |
| 2026-10-10 | 1278 | 0 | [`robertbschuette/MiniMax-H3-GGUF`](https://huggingface.co/robertbschuette/MiniMax-H3-GGUF) | image-text-to-video | gguf, video-generation, stable-diffusion.cpp, unsloth, minimax, en |
| 2026-11-16 | 1262 | 0 | [`kabcnd/Kenzan-MiniMax-H3-Image-20B-PinGrid-GGUF`](https://huggingface.co/kabcnd/Kenzan-MiniMax-H3-Image-20B-PinGrid-GGUF) | text-to-image | gguf, text-to-image, image-editing, kenzan, pin-grid, apple-silicon |
| 2026-11-10 | 1237 | 3 | [`prithivMLmods/MiniMax-H3-Image-PE-NVFP4-MTP-GGUF`](https://huggingface.co/prithivMLmods/MiniMax-H3-Image-PE-NVFP4-MTP-GGUF) | image-text-to-text | transformers, gguf, mtp, speculative-decoding, text-generation-inference, qwen3_5 |
| 2026-11-22 | 1211 | 0 | [`mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic-GGUF`](https://huggingface.co/mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic-GGUF) |  | transformers, gguf, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt |
| 2026-10-21 | 1052 | 1 | [`vantagewithai/FastVideo-FastH3-Omni-8-Step-V1-ComfyUI-GGUF`](https://huggingface.co/vantagewithai/FastVideo-FastH3-Omni-8-Step-V1-ComfyUI-GGUF) |  | gguf, video-generation, reference-to-video, fastvideo, fasth3-omni, license:other |
| 2026-11-10 | 1041 | 1 | [`lingjiu09/minimax-h3-image-gguf`](https://huggingface.co/lingjiu09/minimax-h3-image-gguf) | text-to-image | gguf, comfyui, text-to-image, minimax, license:other |
| 2026-11-04 | 971 | 0 | [`FenomAI/Minimax-h3-Singularity-V2-Pruned-GGUF`](https://huggingface.co/FenomAI/Minimax-h3-Singularity-V2-Pruned-GGUF) | image-to-video | gguf, comfyui, singularity, quantized, license:other |
| 2026-10-22 | 746 | 0 | [`JRay0421/MiniMax-H3-GGUF`](https://huggingface.co/JRay0421/MiniMax-H3-GGUF) | image-text-to-video | gguf, video-generation, stable-diffusion.cpp, unsloth, minimax, en |
| 2026-11-13 | 655 | 1 | [`ZOET1219/MiniMax-H3-Image-GGUF`](https://huggingface.co/ZOET1219/MiniMax-H3-Image-GGUF) | text-to-image | gguf, text-to-image, image-to-image, image-editing, minimax, minimax-h3-image |
| 2026-11-21 | 650 | 0 | [`Mario-2026/MiniMax-H3-GGUF`](https://huggingface.co/Mario-2026/MiniMax-H3-GGUF) | image-text-to-video | gguf, video-generation, stable-diffusion.cpp, unsloth, minimax, en |
| 2026-10-20 | 629 | 0 | [`robertbschuette/MiniMax-H3-Turbo-GGUF`](https://huggingface.co/robertbschuette/MiniMax-H3-Turbo-GGUF) | image-to-video | gguf, comfyui, turbo, 4step, license:other |
| 2026-09-25 | 583 | 0 | [`chfm/10Eros-Max-Hybrid-Beta5-GGUF`](https://huggingface.co/chfm/10Eros-Max-Hybrid-Beta5-GGUF) | image-text-to-video | gguf, comfyui, license:other |
| 2026-11-25 | 481 | 0 | [`Infinity-io/MiniMax-H3-GGUF`](https://huggingface.co/Infinity-io/MiniMax-H3-GGUF) | image-text-to-video | gguf, video-generation, stable-diffusion.cpp, unsloth, minimax, en |
| 2026-11-10 | 420 | 2 | [`convertor/minimax-h3-image-gguf`](https://huggingface.co/convertor/minimax-h3-image-gguf) |  | gguf |
| 2026-11-22 | 360 | 0 | [`chdp207/10Eros-Max-Hybrid-Beta5-GGUF`](https://huggingface.co/chdp207/10Eros-Max-Hybrid-Beta5-GGUF) | image-text-to-video | gguf, comfyui, license:other |
| 2026-11-20 | 337 | 0 | [`Infinix-io/MiniMax-H3-GGUF`](https://huggingface.co/Infinix-io/MiniMax-H3-GGUF) | image-text-to-video | gguf, video-generation, stable-diffusion.cpp, unsloth, minimax, en |
| 2026-11-16 | 277 | 0 | [`Bakanayatsu/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA-Q3_K_M-GGUF`](https://huggingface.co/Bakanayatsu/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA-Q3_K_M-GGUF) |  | gguf, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-11-19 | 268 | 0 | [`AbrahamPJ/fasth3-dense-v1-q8_0-gguf`](https://huggingface.co/AbrahamPJ/fasth3-dense-v1-q8_0-gguf) | text-to-video | gguf, android, license:other |
| 2026-11-20 | 259 | 0 | [`Infinix-io/MiniMax-H3-Image-GGUF`](https://huggingface.co/Infinix-io/MiniMax-H3-Image-GGUF) | text-to-image | gguf, text-to-image, image-to-image, image-editing, minimax, minimax-h3-image |
| 2026-11-20 | 259 | 0 | [`romara-labs/MiniMax-H3-ClipProj-GGUF`](https://huggingface.co/romara-labs/MiniMax-H3-ClipProj-GGUF) |  | gguf, clipproj, stable-diffusion.cpp, license:other |
| 2026-11-26 | 233 | 0 | [`Infinity-io/MiniMax-H3-Image-GGUF`](https://huggingface.co/Infinity-io/MiniMax-H3-Image-GGUF) | text-to-image | gguf, text-to-image, image-to-image, image-editing, minimax, minimax-h3-image |
| 2026-11-21 | 192 | 0 | [`AbrahamPJ/minimax-h3-ref2va-pruned-q8_0-gguf`](https://huggingface.co/AbrahamPJ/minimax-h3-ref2va-pruned-q8_0-gguf) |  | gguf, reference-to-video, android, license:other |
| 2026-11-26 | 149 | 0 | [`aevionlabs/MiniMax-H3-GGUF`](https://huggingface.co/aevionlabs/MiniMax-H3-GGUF) | image-text-to-video | gguf, video-generation, stable-diffusion.cpp, unsloth, minimax, en |
| 2026-10-06 | 131 | 1 | [`digitalartdynamics/facadelab-minimax-h3-mirror`](https://huggingface.co/digitalartdynamics/facadelab-minimax-h3-mirror) |  | gguf, license:other |
| 2026-10-04 | 125 | 0 | [`hnao23/MiniMax-H3_GGUFs`](https://huggingface.co/hnao23/MiniMax-H3_GGUFs) |  | gguf, minimax, comfyui, license:unknown |
| 2026-11-10 | 119 | 0 | [`capybara102/fasth3-dense-v1-q4_0-gguf`](https://huggingface.co/capybara102/fasth3-dense-v1-q4_0-gguf) | text-to-video | gguf, android, license:other |
| 2026-09-25 | 111 | 0 | [`ZawShiShawn/Gestura-MiniMax-H3-REF2VA-Delta`](https://huggingface.co/ZawShiShawn/Gestura-MiniMax-H3-REF2VA-Delta) | image-to-video | gguf, android, video, quantized, audio, license:other |
| 2026-09-06 | 103 | 0 | [`EllipsesMark/MinimaxH3_Checkpoints`](https://huggingface.co/EllipsesMark/MinimaxH3_Checkpoints) |  | gguf |
| 2026-11-26 | 92 | 0 | [`aevionlabs/MiniMax-H3-Image-GGUF_2`](https://huggingface.co/aevionlabs/MiniMax-H3-Image-GGUF_2) | text-to-image | gguf, text-to-image, image-to-image, image-editing, minimax, minimax-h3-image |
| 2026-11-26 | 91 | 0 | [`aevionlabs/MiniMax-H3-Image-GGUF`](https://huggingface.co/aevionlabs/MiniMax-H3-Image-GGUF) | text-to-image | gguf, stable-diffusion.cpp, text-to-image, image-to-image, image-editing, minimax |
| 2026-09-27 | 39 | 0 | [`Radha7/MiniMax-H3-Remix-Quantized`](https://huggingface.co/Radha7/MiniMax-H3-Remix-Quantized) |  | gguf |
| 2026-11-12 | 27 | 2 | [`moonbox-dev/MiniMax-H3-Image-GGUF`](https://huggingface.co/moonbox-dev/MiniMax-H3-Image-GGUF) | text-to-image | gguf, moonbox, minimax-h3-image, text-to-image, image-editing, diffusion-single-file |
| 2026-11-26 | 0 | 0 | [`CoachBate/Wuli-art-Gemma4-for-MiniMax-H3-Prompt-Extend-GGUF`](https://huggingface.co/CoachBate/Wuli-art-Gemma4-for-MiniMax-H3-Prompt-Extend-GGUF) | text-generation | gguf, ollama, llama.cpp, prompt-enhancement, gemma4, text-generation |
| 2026-11-05 | 0 | 0 | [`Hansda/Pika-H3-Flex-GGUF`](https://huggingface.co/Hansda/Pika-H3-Flex-GGUF) |  |  |
| 2026-11-28 | 0 | 0 | [`Rex38rus/MiniMax-H3-GGUF`](https://huggingface.co/Rex38rus/MiniMax-H3-GGUF) |  |  |

### 05-Turbo少步加速

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-29 | 222200 | 211 | [`Pika-Labs/Pika-H3-Flex-Turbo-LoRA`](https://huggingface.co/Pika-Labs/Pika-H3-Flex-Turbo-LoRA) | image-to-video | pika, pika-h3-flex, turbo, 4-step, 8-step, 2-step |
| 2026-10-02 | 86778 | 207 | [`ZhengmingYu/DMAD`](https://huggingface.co/ZhengmingYu/DMAD) | text-to-video | distillation, arxiv:2610.02188, license:other |
| 2026-11-10 | 48712 | 72 | [`akhaliq/minimax-h3-image-pdmd-2step`](https://huggingface.co/akhaliq/minimax-h3-image-pdmd-2step) | text-to-image | text-to-image, image-generation, few-step, distilled, 2-step, pdmd |
| 2026-11-24 | 27730 | 174 | [`lightx2v/Minimax-H3-Turbo-Fusion`](https://huggingface.co/lightx2v/Minimax-H3-Turbo-Fusion) |  | diffusion-single-file, video-generation, comfyui, license:other |
| 2026-10-07 | 26005 | 57 | [`Veda-Sparse/Minimax-H3-R2VA-Veda-Preview`](https://huggingface.co/Veda-Sparse/Minimax-H3-R2VA-Veda-Preview) | text-to-video | veda_tile_score_predictor, ref-to-video, video, audio, sparse-attention, block-sparse |
| 2026-11-02 | 20949 | 0 | [`releaseworthy/dasiwa-minimax-h3-turbo-int8`](https://huggingface.co/releaseworthy/dasiwa-minimax-h3-turbo-int8) | image-to-video | comfyui, int8, turbo, mirror, license:other |
| 2026-09-25 | 19623 | 119 | [`Veda-Sparse/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview`](https://huggingface.co/Veda-Sparse/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview) | text-to-video | veda_tile_score_predictor, ref-to-video, video, audio, sparse-attention, block-sparse |
| 2026-09-13 | 19294 | 42 | [`CZMartin22/TaoMate-H3-3step-ComfyUI`](https://huggingface.co/CZMartin22/TaoMate-H3-3step-ComfyUI) | image-to-video | audio-video, comfyui, 3-step, distilled, license:other |
| 2026-10-27 | 18174 | 2 | [`sandpies/10Eros-Max-H3-8stepTURBO-beta7-int8-GPTQ`](https://huggingface.co/sandpies/10Eros-Max-H3-8stepTURBO-beta7-int8-GPTQ) |  | diffusion-single-file, comfyui, int8, gptq, license:other |
| 2026-09-29 | 15802 | 30 | [`pdmd2026/pdmd_4NFE_lora`](https://huggingface.co/pdmd2026/pdmd_4NFE_lora) | text-to-video | video-generation, distillation, distribution-matching-distillation, pdmd, arxiv:2609.35768, license:apache-2.0 |
| 2026-09-19 | 14357 | 49 | [`drbaph/Hyperflow-Comfyui`](https://huggingface.co/drbaph/Hyperflow-Comfyui) | image-text-to-video | hyperflow-h3, video-generation, flow-matching, distillation, self-distillation, few-step |
| 2026-09-13 | 11664 | 50 | [`JOKER141/BUNNY_H3_Conditioning_Bridge`](https://huggingface.co/JOKER141/BUNNY_H3_Conditioning_Bridge) | text-to-video | semantic-bridge, conditioning-adapter, action-logic, combat, motion-continuity, comfyui |
| 2026-09-13 | 11484 | 72 | [`Robert1212star/TaoMate-H3-3Step-ComfyUI`](https://huggingface.co/Robert1212star/TaoMate-H3-3Step-ComfyUI) | image-to-video | taomate-h3, taomate-h3-fl2va, comfyui, video, audio-video, 3-step |
| 2026-09-23 | 10318 | 72 | [`Wuli-art/MiniMax-H3-Turbo`](https://huggingface.co/Wuli-art/MiniMax-H3-Turbo) | text-to-video | audio-video, turbo, comfyui, ref2va, reference-to-video, few-step |
| 2026-11-07 | 9145 | 23 | [`akhaliq/p-h3-image-pdmd-2step`](https://huggingface.co/akhaliq/p-h3-image-pdmd-2step) | text-to-image | text-to-image, image-generation, few-step, distilled, 2-step, pdmd |
| 2026-09-08 | 8028 | 2 | [`Jackxuanxuan/minimax-h3-fused-turbo-int8-convrot`](https://huggingface.co/Jackxuanxuan/minimax-h3-fused-turbo-int8-convrot) | image-text-to-video | diffusion-single-file, comfyui, int8, convrot, turbo, merge |
| 2026-08-31 | 7891 | 340 | [`Viggle/Viggle-Animate`](https://huggingface.co/Viggle/Viggle-Animate) | video-to-video | video-editing, character-replacement, distillation, dmd, license:other |
| 2026-10-10 | 6198 | 11 | [`sandpies/Wuli-MiniMax-H3-Turbo-ComfyUI`](https://huggingface.co/sandpies/Wuli-MiniMax-H3-Turbo-ComfyUI) |  | comfyui, step-distillation, turbo, int8, license:other |
| 2026-08-30 | 5951 | 1 | [`HAOOOOOOO51/Minimax_h3_fl2v_lightx2v_turbo_4to8step_v0.1-v1.0_768p_v4_step600_dareties_fro095_pruned`](https://huggingface.co/HAOOOOOOO51/Minimax_h3_fl2v_lightx2v_turbo_4to8step_v0.1-v1.0_768p_v4_step600_dareties_fro095_pruned) |  | video-generation, comfyui, experimental |
| 2026-11-13 | 5935 | 3 | [`linoyts/MiniMax-H3-Image-pDMD-2steps`](https://huggingface.co/linoyts/MiniMax-H3-Image-pDMD-2steps) | text-to-image | text-to-image, image-to-image, image-editing, distillation, dmd, pdmd |
| 2026-11-04 | 5860 | 2 | [`Spectrallic/MiniMax-H3-LightX2V-int8-convrot`](https://huggingface.co/Spectrallic/MiniMax-H3-LightX2V-int8-convrot) | text-to-video | diffusion-single-file, int8, convrot, lightx2v, distillation, few-step |
| 2026-11-09 | 5161 | 9 | [`LastEpisode/MiniMax-H3-FL-Singularity-Experimental`](https://huggingface.co/LastEpisode/MiniMax-H3-FL-Singularity-Experimental) | image-to-video | comfyui, merge, experimental, int8, license:other |
| 2026-09-30 | 4208 | 20 | [`Iwannapose/minimax_h3_pdmd_2nfe_comfyui`](https://huggingface.co/Iwannapose/minimax_h3_pdmd_2nfe_comfyui) | text-to-video | video-generation, distillation, pdmd, comfyui, license:apache-2.0 |
| 2026-10-07 | 3553 | 3 | [`FenomAI/minimax-h3-fused-turbo-int8-convrot`](https://huggingface.co/FenomAI/minimax-h3-fused-turbo-int8-convrot) | image-text-to-video | diffusion-single-file, comfyui, int8, convrot, turbo, merge |
| 2026-11-19 | 3007 | 4 | [`H3-Tiny/MiniMax-H3-Tiny-17B-FewStep-Ref2VA-v0.1`](https://huggingface.co/H3-Tiny/MiniMax-H3-Tiny-17B-FewStep-Ref2VA-v0.1) | text-to-video | video-generation, audio-generation, reference-to-video, pruning, h3-tiny, license:other |
| 2026-09-30 | 2996 | 32 | [`moe-kill/H3-Turbo-Neat`](https://huggingface.co/moe-kill/H3-Turbo-Neat) |  | video-generation, image-generation, natural-look, en, zh, license:other |
| 2026-11-14 | 2657 | 10 | [`S3ckn11g0r/CROWN-MiniMax-H3-HyperPDMD-HD-3-4Step-LoRA`](https://huggingface.co/S3ckn11g0r/CROWN-MiniMax-H3-HyperPDMD-HD-3-4Step-LoRA) | image-to-video | turbo, acceleration, distillation, dmd, gguf, int8 |
| 2026-10-20 | 2506 | 1 | [`robertbschuette/MiniMax-H3-Turbo-Lora-ComfyUI`](https://huggingface.co/robertbschuette/MiniMax-H3-Turbo-Lora-ComfyUI) | text-to-video | adapter, comfyui, reference-to-video, audio-video, synchronized-audio, few-step |
| 2026-09-12 | 2451 | 15 | [`rzgar/minimax-h3_ref2va_8Step_motion_enhancer`](https://huggingface.co/rzgar/minimax-h3_ref2va_8Step_motion_enhancer) | image-to-video | template:diffusion-lora, license:apache-2.0 |
| 2026-09-30 | 2442 | 19 | [`Iwannapose/minimax_h3_pdmd_4nfe_comfyui`](https://huggingface.co/Iwannapose/minimax_h3_pdmd_4nfe_comfyui) | text-to-video | video-generation, distillation, pdmd, comfyui, license:apache-2.0 |
| 2026-09-11 | 2066 | 7 | [`vladmandic/MiniMax-H3-Turbo-LoRA`](https://huggingface.co/vladmandic/MiniMax-H3-Turbo-LoRA) | text-to-video | minimax, turbo |
| 2026-10-04 | 2048 | 0 | [`Kokosowek/MiniMax-H3-Turbo-Lora-ComfyUI`](https://huggingface.co/Kokosowek/MiniMax-H3-Turbo-Lora-ComfyUI) | text-to-video | adapter, comfyui, reference-to-video, audio-video, synchronized-audio, few-step |
| 2026-10-13 | 1976 | 12 | [`zjwfufu/SMD-MiniMax-H3-Ref2VA-8step-ComfyUI`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-Ref2VA-8step-ComfyUI) | image-to-video | diffusion-single-file, smd, comfyui, diffusion-distillation, few-step, minimax |
| 2026-11-05 | 1856 | 6 | [`akhaliq/viggle-remake-turbo`](https://huggingface.co/akhaliq/viggle-remake-turbo) | video-to-video | ml-intern, viggle-remake, turbo, few-step, 4-step, 2-step |
| 2026-09-23 | 1723 | 8 | [`pdmd2026/pdmd_2NFE_lora`](https://huggingface.co/pdmd2026/pdmd_2NFE_lora) | text-to-video | video-generation, distillation, distribution-matching-distillation, pdmd, arxiv:2609.35768, license:apache-2.0 |
| 2026-11-18 | 1659 | 9 | [`Raretutor/MiniMax-H3-Dual-Turbo-Lora-ComfyUI`](https://huggingface.co/Raretutor/MiniMax-H3-Dual-Turbo-Lora-ComfyUI) | text-to-video | model-merge, video-generation, 4-step, 8-step, dmad, turbo |
| 2026-11-04 | 1614 | 0 | [`Spectrallic/MiniMax-H3-PDMD-4step-int8-convrot`](https://huggingface.co/Spectrallic/MiniMax-H3-PDMD-4step-int8-convrot) | text-to-video | diffusion-single-file, int8, convrot, pdmd, distillation, few-step |
| 2026-09-18 | 1502 | 0 | [`chfm/TaoMate-H3-3Step-ComfyUI`](https://huggingface.co/chfm/TaoMate-H3-3Step-ComfyUI) |  | taomate-h3, comfyui, video, audio-video, 3-step, accelerated-inference |
| 2026-10-13 | 1485 | 9 | [`zjwfufu/SMD-MiniMax-H3-Ref2VA-4step-ComfyUI`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-Ref2VA-4step-ComfyUI) | image-to-video | diffusion-single-file, smd, comfyui, diffusion-distillation, few-step, minimax |
| 2026-11-05 | 1458 | 8 | [`sakamakismile/10Eros_Max_h3_8stepTURBO_beta6_NVFP4`](https://huggingface.co/sakamakismile/10Eros_Max_h3_8stepTURBO_beta6_NVFP4) |  | nvfp4, comfyui, quantized, license:other |
| 2026-11-04 | 1396 | 0 | [`taurusduan/Pika-H3-Flex-Turbo-LoRA`](https://huggingface.co/taurusduan/Pika-H3-Flex-Turbo-LoRA) | image-to-video | pika, pika-h3-flex, turbo, 4-step, 8-step, 2-step |
| 2026-10-28 | 1378 | 1 | [`ibyteohdear/10Eros-Max-Transformer_8stepTURBO_beta7_VBVR_FUSED`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_8stepTURBO_beta7_VBVR_FUSED) | image-to-video | audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-08-30 | 1332 | 2 | [`Halpak/MiniMax-H3-Turbo-Lora-ComfyUI`](https://huggingface.co/Halpak/MiniMax-H3-Turbo-Lora-ComfyUI) | text-to-video | adapter, comfyui, reference-to-video, audio-video, synchronized-audio, few-step |
| 2026-11-18 | 1192 | 6 | [`Kevin67456/minimax-h3-image-pdmd-2step`](https://huggingface.co/Kevin67456/minimax-h3-image-pdmd-2step) | text-to-image | text-to-image, image-generation, few-step, distilled, 2-step, pdmd |
| 2026-09-10 | 1080 | 0 | [`CurioSeaLab/Minimax-h3-Turbo`](https://huggingface.co/CurioSeaLab/Minimax-h3-Turbo) | image-to-video | t2v, i2v, r2v, en, zh, license:apache-2.0 |
| 2026-08-30 | 1036 | 0 | [`ulifisherde/MiniMax-H3-Turbo-Lora-Pruned-Fixed`](https://huggingface.co/ulifisherde/MiniMax-H3-Turbo-Lora-Pruned-Fixed) | text-to-video | turbo, video-generation, comfyui, license:other |
| 2026-11-22 | 952 | 4 | [`infosave/MiniMax-H3-Tiny-FewStep-cmf`](https://huggingface.co/infosave/MiniMax-H3-Tiny-FewStep-cmf) | text-to-video | cortiq, cmf, video, audio, reference-to-video, few-step |
| 2026-10-07 | 942 | 1 | [`zjwfufu/SMD-MiniMax-H3-T2VA-8step`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-T2VA-8step) | text-to-video | smd, diffusion-distillation, few-step, minimax, video-generation, audio-video |
| 2026-10-03 | 881 | 2 | [`dipjeb/MiniMax-H3-Turbo-LoRA-Pruned`](https://huggingface.co/dipjeb/MiniMax-H3-Turbo-LoRA-Pruned) |  | comfyui, video-generation, license:apache-2.0 |
| 2026-10-28 | 877 | 0 | [`Coffmeteor/MiniMaxH3-Realism-Turbo-Remix`](https://huggingface.co/Coffmeteor/MiniMaxH3-Realism-Turbo-Remix) |  | video-generation, en, license:other |
| 2026-09-18 | 876 | 2 | [`cgc-0521/minimax-h3-fused-turbo-int8-convrot`](https://huggingface.co/cgc-0521/minimax-h3-fused-turbo-int8-convrot) | image-text-to-video | diffusion-single-file, comfyui, int8, convrot, turbo, merge |
| 2026-11-02 | 808 | 0 | [`OxBee/Pika-H3-Flex-Turbo-LoRA`](https://huggingface.co/OxBee/Pika-H3-Flex-Turbo-LoRA) | image-to-video | pika, pika-h3-flex, turbo, 4-step, 8-step, 2-step |
| 2026-09-08 | 789 | 2 | [`chfm/minimax-h3-fused-turbo-int8-convrot`](https://huggingface.co/chfm/minimax-h3-fused-turbo-int8-convrot) | image-text-to-video | diffusion-single-file, comfyui, int8, convrot, turbo, merge |
| 2026-11-19 | 739 | 10 | [`ModelsLab/MiniMax-H3-Turbo-RL`](https://huggingface.co/ModelsLab/MiniMax-H3-Turbo-RL) | text-to-video | video-generation, ref2va, flow-dpo, license:other |
| 2026-11-18 | 630 | 0 | [`sony3021919/MiniMax-H3-Turbo-Lora`](https://huggingface.co/sony3021919/MiniMax-H3-Turbo-Lora) | text-to-video | text-to-audio, audio-video, comfyui, license:apache-2.0 |
| 2026-11-19 | 629 | 1 | [`ibyteohdear/MiniMax-H3-Pruned-DMD-FL2VA-Turbo-Fused`](https://huggingface.co/ibyteohdear/MiniMax-H3-Pruned-DMD-FL2VA-Turbo-Fused) | image-to-video | audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-09-28 | 610 | 0 | [`fbjr/h3-mutant-distill`](https://huggingface.co/fbjr/h3-mutant-distill) | text-to-video | comfyui, license:other |
| 2026-11-22 | 592 | 0 | [`ibyteohdear/10Eros-Max-Transformer_8stepTURBO_v1.0_hybrid_VBVR_FUSED`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_8stepTURBO_v1.0_hybrid_VBVR_FUSED) | image-to-video | audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-23 | 548 | 1 | [`vftfnn/Minimax-h3-Turbo-new`](https://huggingface.co/vftfnn/Minimax-h3-Turbo-new) |  | video-generation, distillation, lightx2v |
| 2026-11-02 | 507 | 1 | [`helao123/Pika-H3-Flex-Turbo-LoRA`](https://huggingface.co/helao123/Pika-H3-Flex-Turbo-LoRA) | image-to-video | pika, pika-h3-flex, turbo, 4-step, 8-step, 2-step |
| 2026-08-31 | 418 | 1 | [`treydonovan/Minimax-h3-Turbo`](https://huggingface.co/treydonovan/Minimax-h3-Turbo) | image-to-video | t2v, i2v, r2v, en, zh, license:apache-2.0 |
| 2026-11-18 | 417 | 0 | [`Nhat333765/Minimax-h3-Turbo`](https://huggingface.co/Nhat333765/Minimax-h3-Turbo) |  | video-generation, distillation, lightx2v, license:other |
| 2026-09-23 | 383 | 1 | [`EllipsesMark/Minimax-h3-Turbo`](https://huggingface.co/EllipsesMark/Minimax-h3-Turbo) | image-to-video | t2v, i2v, r2v, en, zh, license:apache-2.0 |
| 2026-10-07 | 371 | 2 | [`zjwfufu/SMD-MiniMax-H3-Ref2VA-4step`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-Ref2VA-4step) | image-to-video | smd, diffusion-distillation, few-step, minimax, video-generation, audio-video |
| 2026-10-07 | 357 | 1 | [`shuijiaodawang/Minimax-h3-Turbo`](https://huggingface.co/shuijiaodawang/Minimax-h3-Turbo) | image-to-video | t2v, i2v, r2v, en, zh, license:apache-2.0 |
| 2026-10-28 | 349 | 3 | [`ibyteohdear/10Eros-Max-Transformer_8stepTURBO_beta7`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_8stepTURBO_beta7) | image-to-video | audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-13 | 314 | 2 | [`zjwfufu/SMD-MiniMax-H3-T2VA-4step-ComfyUI`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-T2VA-4step-ComfyUI) | text-to-video | diffusion-single-file, smd, comfyui, diffusion-distillation, few-step, minimax |
| 2026-09-07 | 294 | 139 | [`TaoLiveAIGC/TaoMate-H3`](https://huggingface.co/TaoLiveAIGC/TaoMate-H3) | text-to-video | audio-video, streaming, arxiv:2607.24359, license:other |
| 2026-10-21 | 280 | 0 | [`Assfnjk/MiniMax-H3-Turbo-Lora`](https://huggingface.co/Assfnjk/MiniMax-H3-Turbo-Lora) | text-to-video | text-to-audio, audio-video, comfyui, license:apache-2.0 |
| 2026-10-04 | 270 | 1 | [`Kokosowek/MiniMax-H3-Turbo-Lora`](https://huggingface.co/Kokosowek/MiniMax-H3-Turbo-Lora) | text-to-video | text-to-audio, audio-video, comfyui, license:apache-2.0 |
| 2026-11-22 | 229 | 0 | [`ibyteohdear/10Eros-Max-Transformer_8stepTURBO_v1.0_hybrid`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_8stepTURBO_v1.0_hybrid) | image-to-video | audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-08-31 | 225 | 0 | [`mu1998/MiniMax-H3-Turbo-Lora`](https://huggingface.co/mu1998/MiniMax-H3-Turbo-Lora) | text-to-video | text-to-audio, audio-video, comfyui, license:apache-2.0 |
| 2026-10-07 | 202 | 3 | [`zjwfufu/SMD-MiniMax-H3-Ref2VA-8step`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-Ref2VA-8step) | image-to-video | smd, diffusion-distillation, few-step, minimax, video-generation, audio-video |
| 2026-11-03 | 170 | 0 | [`Perflow-Shuai/H3-AR-Few-Step-LoRA`](https://huggingface.co/Perflow-Shuai/H3-AR-Few-Step-LoRA) | text-to-video | autoregressive, few-step, 3-step, audio-video, en, zh |
| 2026-10-13 | 164 | 4 | [`zjwfufu/SMD-MiniMax-H3-T2VA-8step-ComfyUI`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-T2VA-8step-ComfyUI) | text-to-video | diffusion-single-file, smd, comfyui, diffusion-distillation, few-step, minimax |
| 2026-10-07 | 159 | 2 | [`zjwfufu/SMD-MiniMax-H3-T2VA-4step`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-T2VA-4step) | text-to-video | smd, diffusion-distillation, few-step, minimax, video-generation, audio-video |
| 2026-10-01 | 137 | 2 | [`Shishir1996/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview`](https://huggingface.co/Shishir1996/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview) | text-to-video | veda_tile_score_predictor, video, audio, sparse-attention, block-sparse, veda |
| 2026-11-26 | 137 | 0 | [`ibyteohdear/Sulphur-3-hybrid-dmd-turbo-fl2va`](https://huggingface.co/ibyteohdear/Sulphur-3-hybrid-dmd-turbo-fl2va) | image-to-video | audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-28 | 134 | 2 | [`StephenShumway/rigless-lora`](https://huggingface.co/StephenShumway/rigless-lora) |  | character-swap, video, comfyui, license:other |
| 2026-08-31 | 127 | 0 | [`r3lax/MiniMax-H3-Turbo-cmf`](https://huggingface.co/r3lax/MiniMax-H3-Turbo-cmf) | text-to-video | cortiq, cmf, video, audio, 4-bit, license:apache-2.0 |
| 2026-09-05 | 116 | 0 | [`EllipsesMark/larryvrh-Turbo-Lora`](https://huggingface.co/EllipsesMark/larryvrh-Turbo-Lora) | text-to-video | text-to-audio, audio-video, comfyui, license:apache-2.0 |
| 2026-10-11 | 103 | 1 | [`Fnaneu77/minimax-h3_fl2v_8Step_motion_enhancer`](https://huggingface.co/Fnaneu77/minimax-h3_fl2v_8Step_motion_enhancer) | image-to-video | diffusion-single-file, template:diffusion-lora, license:apache-2.0 |
| 2026-10-11 | 86 | 1 | [`robertbschuette/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview`](https://huggingface.co/robertbschuette/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview) | text-to-video | veda_tile_score_predictor, ref-to-video, video, audio, sparse-attention, block-sparse |
| 2026-11-18 | 80 | 1 | [`manateelazycat/Pika-H3-Flex-Turbo-Ref2VA-AIPod`](https://huggingface.co/manateelazycat/Pika-H3-Flex-Turbo-Ref2VA-AIPod) |  | lazycat-aipod, pika-h3-flex-turbo-ref2va, video-generation, license:other |
| 2026-10-16 | 70 | 0 | [`Physis-AI/physisserve-minimaxh3_33b-same_step-ls-dev`](https://huggingface.co/Physis-AI/physisserve-minimaxh3_33b-same_step-ls-dev) | text-to-video | physisserve, autoregressive, video-generation, same-step-kv, license:other, diffusers:MiniMaxH3ModularPipeline |
| 2026-10-05 | 61 | 0 | [`lipengx1/MiniMax-H3-Semantic-Bridge`](https://huggingface.co/lipengx1/MiniMax-H3-Semantic-Bridge) |  | comfyui, video-generation, semantic-adapter, representation-learning, distillation, research |
| 2026-09-29 | 54 | 3 | [`Efficient-Large-Model/LongLive-Plug-MiniMax-H3-few-step`](https://huggingface.co/Efficient-Large-Model/LongLive-Plug-MiniMax-H3-few-step) | text-to-video | peft, distillation, few-step, license:other |
| 2026-09-29 | 38 | 0 | [`Efficient-Large-Model/LongLive-Plug-MiniMax-H3-cfg`](https://huggingface.co/Efficient-Large-Model/LongLive-Plug-MiniMax-H3-cfg) | text-to-video | peft, distillation, cfg-distillation, license:other |
| 2026-09-05 | 18 | 0 | [`pottokao/MiniMax-H3-FL2VA-turbo-4step-v1.2-768p-NVFP4-SVDQuant-vLLM-Omni`](https://huggingface.co/pottokao/MiniMax-H3-FL2VA-turbo-4step-v1.2-768p-NVFP4-SVDQuant-vLLM-Omni) | image-to-video | fl2va, turbo, 4-step, distilled, nvfp4, svdquant |
| 2026-09-07 | 10 | 1 | [`Drakonff1/MiniMax-H3-Turbo-Lora-ComfyUI`](https://huggingface.co/Drakonff1/MiniMax-H3-Turbo-Lora-ComfyUI) | text-to-video | adapter, comfyui, reference-to-video, audio-video, synchronized-audio, few-step |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-pdd-openvdn-lightx2v-303`](https://huggingface.co/AI-KSK/minimax-h3-pdd-openvdn-lightx2v-303) |  |  |
| 2026-09-19 | 0 | 3 | [`Akilad/minimax_h3_taomate_3step_clarity_extreme_no_attn`](https://huggingface.co/Akilad/minimax_h3_taomate_3step_clarity_extreme_no_attn) |  | license:apache-2.0 |
| 2026-10-16 | 0 | 4 | [`Asirus/TaoMate-H3-FL2VA-3Step-MAXQUALITY-BF16`](https://huggingface.co/Asirus/TaoMate-H3-FL2VA-3Step-MAXQUALITY-BF16) | image-to-video | custom, minimax_h3_lora, 3-step, fl2va, turbo, comfyui |
| 2026-09-14 | 0 | 15 | [`Asirus/TaoMate_H3_3_Step_LoRA`](https://huggingface.co/Asirus/TaoMate_H3_3_Step_LoRA) | text-to-video | comfyui, minimax_h3_lora, turbo, 3-step, taomate, audio-video |
| 2026-09-18 | 0 | 14 | [`Asirus/minimax_h3_fl2va_pruned_int8_convrot_taomate_8_step`](https://huggingface.co/Asirus/minimax_h3_fl2va_pruned_int8_convrot_taomate_8_step) |  | custom, minimax_h3_fl2va_taomate_8step, minimax-h3-fl2va, taomate, video-generation, int8 |
| 2026-10-06 | 0 | 1 | [`Asirus/minimax_h3_ref2va_pdd_baked_int8_convrot`](https://huggingface.co/Asirus/minimax_h3_ref2va_pdd_baked_int8_convrot) | text-to-video | ComfyUI, Ref2VA, PDD-Acc, video-generation, int8, ConvRot |
| 2026-10-05 | 0 | 17 | [`Asirus/minimax_h3_ref2va_pruned_int8_convrot_taomate_8_step`](https://huggingface.co/Asirus/minimax_h3_ref2va_pruned_int8_convrot_taomate_8_step) |  | custom, minimax-h3-ref2va, taomate, video-generation, reference-generation, lip-sync |
| 2026-09-06 | 0 | 14 | [`HardGravy2/Minimax_H3_FLF_HardGravy_6_Step_Turbo_Merge`](https://huggingface.co/HardGravy2/Minimax_H3_FLF_HardGravy_6_Step_Turbo_Merge) |  | comfyui, license:other |
| 2026-09-04 | 0 | 0 | [`NaukNauk/minimax-h3-turbo-ref2va-merged`](https://huggingface.co/NaukNauk/minimax-h3-turbo-ref2va-merged) | image-text-to-video | sglang, ref2va, video-generation, lightx2v, merged, bf16 |
| 2026-11-24 | 0 | 198 | [`OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-SingularityV2-TriPrism-TurboFusion`](https://huggingface.co/OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-SingularityV2-TriPrism-TurboFusion) | image-to-video | comfyui, model-merge, prism, int8, w6a8, w4a8 |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-10eros-max-h3-turbo-hybrid-beta4-int8-convrot-unet`](https://huggingface.co/RunningHubAI/rh-10eros-max-h3-turbo-hybrid-beta4-int8-convrot-unet) |  |  |
| 2026-11-27 | 0 | 0 | [`RunningHubAI/rh-crown-hyperpdmd-hd-3-4-minimax-h3-turbo-lora`](https://huggingface.co/RunningHubAI/rh-crown-hyperpdmd-hd-3-4-minimax-h3-turbo-lora) |  |  |
| 2026-11-24 | 0 | 0 | [`RunningHubAI/rh-crown-hyperpdmd-hd-3-4-step-all-in-one-turbo-de-quantization-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-hyperpdmd-hd-3-4-step-all-in-one-turbo-de-quantization-minimax-h3-lora) |  |  |
| 2026-10-17 | 0 | 0 | [`RunningHubAI/rh-larryvrh-minimax-h3-turbo-lora-4ema-lora`](https://huggingface.co/RunningHubAI/rh-larryvrh-minimax-h3-turbo-lora-4ema-lora) |  | comfyui |
| 2026-11-06 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-4step-lora-flashgen-v1.0-768p-fl2va-pruned-avg-rank-13-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-4step-lora-flashgen-v1.0-768p-fl2va-pruned-avg-rank-13-bf16.safetensors-lora) |  | comfyui |
| 2026-11-07 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-4step-turbo-v4-pass1-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-4step-turbo-v4-pass1-lora) |  |  |
| 2026-09-30 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-4step-turbo-v4-pass2-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-4step-turbo-v4-pass2-lora) |  | comfyui |
| 2026-11-27 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-dmd-8step-turbo.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-dmd-8step-turbo.safetensors-lora) |  |  |
| 2026-09-24 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-dmd-fl2va-8step-turbo-pruned.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-dmd-fl2va-8step-turbo-pruned.safetensors-lora) |  | comfyui |
| 2026-09-28 | 0 | 6 | [`RunningHubAI/rh-minimax-h3-dmd-ref2va-8step-turbo-pruned.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-dmd-ref2va-8step-turbo-pruned.safetensors-lora) |  | comfyui |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-8step-motion-enhancer-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-8step-motion-enhancer-lora) |  | comfyui |
| 2026-09-21 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-fl2v-lightx2v-turbo-4step-v0.1-comfy-resized-avg-rank-21-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-lightx2v-turbo-4step-v0.1-comfy-resized-avg-rank-21-bf16.safetensors-lora) |  | comfyui |
| 2026-09-20 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-lightx2v-turbo-4step-v0.1-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-lightx2v-turbo-4step-v0.1-comfy.safetensors-lora) |  | comfyui |
| 2026-10-08 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-768p-sla-comfyui-bf16-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-768p-sla-comfyui-bf16-lora) |  | comfyui |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-768p-sla-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-768p-sla-comfyui-bf16.safetensors-lora) |  | comfyui |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-alpha8-t8-10erosmax-test4-pruned-compat-v001-alpha-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-alpha8-t8-10erosmax-test4-pruned-compat-v001-alpha-lora) |  |  |
| 2026-09-30 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-comfyui-alpha8-t8-convert-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-comfyui-alpha8-t8-convert-lora) |  | comfyui |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-comfyui-t8-convert-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-comfyui-t8-convert-lora) |  | comfyui |
| 2026-09-20 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.0-768p-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.0-768p-comfyui-bf16.safetensors-lora) |  | comfyui |
| 2026-09-21 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.1-768p-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.1-768p-comfyui-bf16.safetensors-lora) |  | comfyui |
| 2026-09-21 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-comfyui-bf16.safetensors-lora) |  | comfyui |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-comfyui-resized-avg-rank-64-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-comfyui-resized-avg-rank-64-bf16.safetensors-lora) |  | comfyui |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-lora) |  | comfyui |
| 2026-09-20 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-comfyui-bf16.safetensors-lora) |  | comfyui |
| 2026-10-02 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-comfyui-resized-avg-rank-64-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-comfyui-resized-avg-rank-64-bf16.safetensors-lora) |  | comfyui |
| 2026-09-29 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-feihouremix-v0.6-compat-v001-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-feihouremix-v0.6-compat-v001-t8-lora) |  | comfyui |
| 2026-09-20 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-comfyui-bf16.safetensors-lora) |  | comfyui |
| 2026-09-29 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2va-bf16-turbo-multistep-fro099-r144-pruned.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2va-bf16-turbo-multistep-fro099-r144-pruned.safetensors-lora) |  | comfyui |
| 2026-11-05 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-fused-refdelta-r1024-turbo8-mystic07-int8-convrot-r-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fused-refdelta-r1024-turbo8-mystic07-int8-convrot-r-unet) | text-to-video | comfyui, unet |
| 2026-09-25 | 0 | 3 | [`RunningHubAI/rh-minimax-h3-hyperflow-8step-v1.0-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-hyperflow-8step-v1.0-comfyui-bf16.safetensors-lora) |  | comfyui |
| 2026-11-07 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-hyperflow-8step-v1.0-comfyui-pruned-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-hyperflow-8step-v1.0-comfyui-pruned-bf16.safetensors-lora) |  |  |
| 2026-09-20 | 0 | 5 | [`RunningHubAI/rh-minimax-h3-ref2v-turbo-4step-v0.1-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2v-turbo-4step-v0.1-comfyui-bf16.safetensors-lora) |  | comfyui |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-comfyui-bf16-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-comfyui-bf16-lora) |  | comfyui |
| 2026-09-20 | 0 | 3 | [`RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-comfyui-bf16.safetensors-lora) |  | comfyui |
| 2026-09-25 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-lora) |  | comfyui |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2va-turbo-int8-convrot-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2va-turbo-int8-convrot-unet) | text-to-video | comfyui, unet |
| 2026-10-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-remix-hsa-turbo-v0.8-int8-pruned-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-remix-hsa-turbo-v0.8-int8-pruned-unet) | text-to-video | comfyui, unet |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4-comfyui-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4-comfyui-t8-lora) |  | comfyui |
| 2026-11-27 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-comfyui-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-comfyui-lora) |  |  |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-comfyui-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-comfyui-t8-lora) |  | comfyui |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-converted.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-converted.safetensors-lora) |  | comfyui |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4step-ckpt850-t8-comfyui-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4step-ckpt850-t8-comfyui-lora) |  | comfyui |
| 2026-10-15 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4steps-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4steps-lora) |  | comfyui |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-v4-step600-comfyui-t8-convert-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-v4-step600-comfyui-t8-convert-lora) |  | comfyui |
| 2026-09-28 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-v4-step600-ema-comfyui-b-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-v4-step600-ema-comfyui-b-lora) |  | comfyui |
| 2026-09-23 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-turbo-v4-step600-ema-dasiwaref2vahybridv1-0-curveproj1025-compat-v001-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-v4-step600-ema-dasiwaref2vahybridv1-0-curveproj1025-compat-v001-lora) |  | comfyui |
| 2026-11-09 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-v4-step600-t8-10erosmax-test4-pruned-curveproj1025-exp-v001-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-v4-step600-t8-10erosmax-test4-pruned-curveproj1025-exp-v001-lora) |  |  |
| 2026-10-03 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turboref2v-turbo-8step-v1.0-768p-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turboref2v-turbo-8step-v1.0-768p-lora) |  | comfyui |
| 2026-11-22 | 0 | 0 | [`RunningHubAI/rh-minimax-pi-h3-2step-fl2va-pruned-rank-64-fp16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-pi-h3-2step-fl2va-pruned-rank-64-fp16.safetensors-lora) |  |  |
| 2026-11-29 | 0 | 0 | [`RunningHubAI/rh-minimax-pi-h3-4step-fl2va-pruned-rank-64-fp16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-pi-h3-4step-fl2va-pruned-rank-64-fp16.safetensors-lora) |  |  |
| 2026-09-26 | 0 | 1 | [`RunningHubAI/rh-minimaxh3-turbo-shenanigans-lora`](https://huggingface.co/RunningHubAI/rh-minimaxh3-turbo-shenanigans-lora) |  | comfyui |
| 2026-09-27 | 0 | 0 | [`RunningHubAI/rh-taomate-h3-3step-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-taomate-h3-3step-comfy.safetensors-lora) |  | comfyui |
| 2026-09-21 | 0 | 1 | [`RunningHubAI/rh-taomate-h3-step3000-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-taomate-h3-step3000-comfyui-bf16.safetensors-lora) |  | comfyui |
| 2026-09-07 | 0 | 0 | [`Scorpio1111/MiniMax-H3-Turbo-Lora`](https://huggingface.co/Scorpio1111/MiniMax-H3-Turbo-Lora) |  |  |
| 2026-10-16 | 0 | 0 | [`T0ddy/frame-room-minimax-h3-singularity-pruned-turbo8-realism`](https://huggingface.co/T0ddy/frame-room-minimax-h3-singularity-pruned-turbo8-realism) |  |  |
| 2026-09-04 | 0 | 2 | [`TechnoBaptist/Viggle-Animate`](https://huggingface.co/TechnoBaptist/Viggle-Animate) | video-to-video | video-editing, character-replacement, distillation, dmd, license:other |
| 2026-09-03 | 0 | 21 | [`TenStrip/MinimaxH3-Turbo_Shenanigans`](https://huggingface.co/TenStrip/MinimaxH3-Turbo_Shenanigans) |  |  |
| 2026-11-04 | 0 | 13 | [`TurboDiffusion/TurboH3-FL2VA-I2VA`](https://huggingface.co/TurboDiffusion/TurboH3-FL2VA-I2VA) | image-text-to-video | dmd, bf16, int8, turbodiffusion, license:other |
| 2026-10-12 | 0 | 1 | [`agapes/minimax_h3_4step_lora_flashgen_v1.0_768p_ref2va_pruned_avg_rank_13_bf16`](https://huggingface.co/agapes/minimax_h3_4step_lora_flashgen_v1.0_768p_ref2va_pruned_avg_rank_13_bf16) |  |  |
| 2026-11-04 | 0 | 0 | [`akhaliq/p-h3-image-2step-lora`](https://huggingface.co/akhaliq/p-h3-image-2step-lora) |  |  |
| 2026-11-06 | 0 | 1 | [`akhaliq/p-h3-image-pdmd-2step-lora`](https://huggingface.co/akhaliq/p-h3-image-pdmd-2step-lora) | text-to-image | text-to-image, distillation, pdmd, few-step, pruna-ai, ml-intern |
| 2026-10-22 | 0 | 1 | [`angelarose210/Block-split_turbo_LoRA_MiniMax_H3_hybrid_blocks_25-49_only`](https://huggingface.co/angelarose210/Block-split_turbo_LoRA_MiniMax_H3_hybrid_blocks_25-49_only) |  | license:apache-2.0 |
| 2026-09-07 | 0 | 1 | [`asadkhan89/Minimax-h3-Turbo-SLA`](https://huggingface.co/asadkhan89/Minimax-h3-Turbo-SLA) | image-to-video | video-generation, distillation, sparse-attention, sla, lightx2v, en |
| 2026-11-27 | 0 | 4 | [`chdp207/minimax_h3_ref2va_LightX2V4step_Mystic05_NDE05mlp_W4A8_EdgeFP8`](https://huggingface.co/chdp207/minimax_h3_ref2va_LightX2V4step_Mystic05_NDE05mlp_W4A8_EdgeFP8) |  | license:apache-2.0 |
| 2026-11-08 | 0 | 0 | [`chenzs/10Eros-Max-H3-beta5-NonTurbo`](https://huggingface.co/chenzs/10Eros-Max-H3-beta5-NonTurbo) | image-text-to-video | license:other |
| 2026-11-19 | 0 | 5 | [`circlestone-labs/MiniMax-H3-Image-Undistill-Lora`](https://huggingface.co/circlestone-labs/MiniMax-H3-Image-Undistill-Lora) |  | license:other |
| 2026-10-03 | 0 | 0 | [`cokeadrink/minimax-h3-fl2va-fp8-8step`](https://huggingface.co/cokeadrink/minimax-h3-fl2va-fp8-8step) |  |  |
| 2026-09-01 | 0 | 0 | [`cokeadrink/minimax-h3-fl2va-lightning-4step`](https://huggingface.co/cokeadrink/minimax-h3-fl2va-lightning-4step) | image-to-video | comfyui, license:other |
| 2026-09-10 | 0 | 1 | [`developerjeremylive/Viggle-Animate-etheroi`](https://huggingface.co/developerjeremylive/Viggle-Animate-etheroi) | video-to-video | video-editing, character-replacement, distillation, dmd, license:other |
| 2026-11-13 | 0 | 0 | [`ibyteohdear/h3-turbo-diffusers`](https://huggingface.co/ibyteohdear/h3-turbo-diffusers) |  | not-for-all-audiences |
| 2026-10-29 | 0 | 0 | [`liran12345/h3-turbo-diffusion`](https://huggingface.co/liran12345/h3-turbo-diffusion) | image-text-to-video | dmd, bf16, turbodiffusion, license:other |
| 2026-11-04 | 0 | 2 | [`manateelazycat/Pika-H3-Flex-Turbo-LoRA-AIPod`](https://huggingface.co/manateelazycat/Pika-H3-Flex-Turbo-LoRA-AIPod) | text-to-video | license:other |
| 2026-10-09 | 0 | 0 | [`mediaizy/MinimaxH3-Turbo_4to8steps_Hybrid_pruned`](https://huggingface.co/mediaizy/MinimaxH3-Turbo_4to8steps_Hybrid_pruned) |  |  |
| 2026-10-21 | 0 | 3 | [`ms13d/Minimax-h3-Singularity-TURBO`](https://huggingface.co/ms13d/Minimax-h3-Singularity-TURBO) |  |  |
| 2026-10-05 | 0 | 0 | [`nixsn/DMAD`](https://huggingface.co/nixsn/DMAD) | text-to-video | distillation, arxiv:2610.02188, license:other |
| 2026-09-05 | 0 | 1 | [`pottokao/MiniMax-H3-FL2VA-turbo-4step-v1.2-768p-NVFP4-rotated-T1`](https://huggingface.co/pottokao/MiniMax-H3-FL2VA-turbo-4step-v1.2-768p-NVFP4-rotated-T1) | image-to-video | comfyui, fl2va, turbo, 4-step, distilled, nvfp4 |
| 2026-11-22 | 0 | 1 | [`quifox/H3-Turbo-Runtime`](https://huggingface.co/quifox/H3-Turbo-Runtime) | text-to-video | video-generation, native-audio-video, low-vram, consumer-gpu, fast-inference, inference-optimization |
| 2026-10-18 | 0 | 0 | [`rAVEUK/MiniMax-H3-Turbo`](https://huggingface.co/rAVEUK/MiniMax-H3-Turbo) | text-to-video | audio-video, turbo, comfyui, license:other |
| 2026-09-10 | 0 | 0 | [`slmonker/minimax-h3-fl2v-turbo-comfyui-fp8`](https://huggingface.co/slmonker/minimax-h3-fl2v-turbo-comfyui-fp8) |  |  |
| 2026-09-04 | 0 | 2 | [`t8star/minimax_h3_fl2v_turbo_8step_v1.0_768p_FeiHouRemix_v0.6_compat_v001_T8`](https://huggingface.co/t8star/minimax_h3_fl2v_turbo_8step_v1.0_768p_FeiHouRemix_v0.6_compat_v001_T8) |  |  |
| 2026-09-04 | 0 | 5 | [`t8star/minimax_h3_turbo_v4_step600_ema_DasiwaREF2VAHybridV1_0_curveproj1025_compat_v001`](https://huggingface.co/t8star/minimax_h3_turbo_v4_step600_ema_DasiwaREF2VAHybridV1_0_curveproj1025_compat_v001) |  |  |

### 06-加速LoRA-Acc

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-05 | 301 | 2 | [`A20labs/MiniMax-H3-Acc-LoRAs`](https://huggingface.co/A20labs/MiniMax-H3-Acc-LoRAs) | text-to-video | videox_fun, arxiv:2607.26004, license:other |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-six-times-acceleration-291`](https://huggingface.co/AI-KSK/minimax-h3-six-times-acceleration-291) |  |  |
| 2026-10-28 | 0 | 0 | [`Coffmeteor/H3-Accelerator`](https://huggingface.co/Coffmeteor/H3-Accelerator) |  | video-generation, en |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2va-acc-8step-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2va-acc-8step-comfy.safetensors-lora) |  | comfyui |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2va-acc-8step-pruned-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2va-acc-8step-pruned-comfy.safetensors-lora) |  | comfyui |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2va-acc-8step-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2va-acc-8step-comfy.safetensors-lora) |  | comfyui |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2va-acc-8step-comfyui-pdd-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2va-acc-8step-comfyui-pdd-t8-lora) |  | comfyui |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2va-acc-8step-pruned-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2va-acc-8step-pruned-comfy.safetensors-lora) |  | comfyui |
| 2026-09-14 | 0 | 1 | [`coolthor/H3-Super-Acceleration-Turing`](https://huggingface.co/coolthor/H3-Super-Acceleration-Turing) | image-to-video | comfyui, ltx-video, turing, sm75, int8, convrot |

### 07-FastH3蒸馏

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-09-08 | 608302 | 170 | [`FastVideo/FastVideo-FastH3-Comfy`](https://huggingface.co/FastVideo/FastVideo-FastH3-Comfy) |  | diffusion-single-file, comfyui, license:other |
| 2026-10-20 | 451858 | 212 | [`FastVideo/FastH3-Omni-Comfy`](https://huggingface.co/FastVideo/FastH3-Omni-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, license:other |
| 2026-10-06 | 173863 | 43 | [`FastVideo/FastVideo-FastH3-Trim-Comfy`](https://huggingface.co/FastVideo/FastVideo-FastH3-Trim-Comfy) |  | diffusion-single-file, comfyui, license:other |
| 2026-10-20 | 63251 | 17 | [`FastVideo/FastH3-Omni-NVFP4-QAD-Comfy`](https://huggingface.co/FastVideo/FastH3-Omni-NVFP4-QAD-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, nvfp4, qad |
| 2026-10-06 | 21681 | 11 | [`FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4-Comfy`](https://huggingface.co/FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4-Comfy) |  | diffusion-single-file, comfyui, license:other |
| 2026-08-30 | 16219 | 19 | [`barelymining/ComfyUI-MiniMax-H3-FastVideo`](https://huggingface.co/barelymining/ComfyUI-MiniMax-H3-FastVideo) |  | comfyui, video, fasth3, vsa, sparse-attention, license:other |
| 2026-09-14 | 8539 | 1 | [`yniw/MiniMax-H3-mmh3`](https://huggingface.co/yniw/MiniMax-H3-mmh3) | text-to-video | fasth3, taomate, pdmd, dmad, pi-h3, dwd |
| 2026-10-18 | 7238 | 4 | [`berryber09/MiniMax-H3-FastH3-VSA-4step-pruned-w4a8`](https://huggingface.co/berryber09/MiniMax-H3-FastH3-VSA-4step-pruned-w4a8) | image-to-video | comfyui, w4a8, quantized, vsa, distilled, license:other |
| 2026-10-20 | 6450 | 9 | [`FastVideo/FastH3-Omni-FP8-Comfy`](https://huggingface.co/FastVideo/FastH3-Omni-FP8-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, fp8, license:other |
| 2026-09-25 | 6031 | 1 | [`ZawShiShawn/Gestura-FastH3-GGUF`](https://huggingface.co/ZawShiShawn/Gestura-FastH3-GGUF) | text-to-video | gguf, android, video, quantized, audio, license:other |
| 2026-09-16 | 4301 | 33 | [`realrebelai/FastH3-V2_GGUFs`](https://huggingface.co/realrebelai/FastH3-V2_GGUFs) | text-to-video | comfyui, gguf, video, minimax, fastvideo, fasth3 |
| 2026-09-02 | 3616 | 7 | [`vantagewithai/FastVideo-FastH3-8-Step-V2-ComfyUI-GGUF`](https://huggingface.co/vantagewithai/FastVideo-FastH3-8-Step-V2-ComfyUI-GGUF) | text-to-video | gguf, video, audio, distillation, dmd2, few-step |
| 2026-10-23 | 1898 | 7 | [`berryber09/FastH3-OmniRef-8step-pruned-w4a8`](https://huggingface.co/berryber09/FastH3-OmniRef-8step-pruned-w4a8) | text-to-video | reference-to-video, comfyui, w4a8, quantized, license:other |
| 2026-10-21 | 1423 | 5 | [`sandpies/FastH3-OmniRef-V2-Hybrid-int8-ComfyUI`](https://huggingface.co/sandpies/FastH3-OmniRef-V2-Hybrid-int8-ComfyUI) |  | diffusion-single-file, comfyui, int8, w4a8, license:other |
| 2026-09-04 | 1307 | 143 | [`FastVideo/FastVideo-FastH3-8-Step-V2`](https://huggingface.co/FastVideo/FastVideo-FastH3-8-Step-V2) | text-to-video | video, audio, distillation, dmd2, few-step, fastvideo |
| 2026-10-05 | 1242 | 58 | [`FastVideo/FastVideo-FastH3-Omni-8-Step-V1`](https://huggingface.co/FastVideo/FastVideo-FastH3-Omni-8-Step-V1) |  | video-generation, reference-to-video, fastvideo, fasth3-omni, license:other |
| 2026-10-21 | 1195 | 0 | [`QrusherZA/MiniMaxH3_Omni`](https://huggingface.co/QrusherZA/MiniMaxH3_Omni) | image-text-to-video | fasth3, fasth3-omni, ref2va, svd, pdd, vsa |
| 2026-10-17 | 1183 | 15 | [`FastVideo/FastH3-Omni-NVFP4-QAD`](https://huggingface.co/FastVideo/FastH3-Omni-NVFP4-QAD) |  | video-generation, reference-to-video, fastvideo, fasth3-omni, nvfp4, qad |
| 2026-10-20 | 657 | 2 | [`tsolful/FastH3-Omni-Comfy-INT4mixed-INT6GPTQ`](https://huggingface.co/tsolful/FastH3-Omni-Comfy-INT4mixed-INT6GPTQ) | text-to-video | diffusion-single-file, comfyui, omniref, ref-to-video, video-audio, quantized |
| 2026-10-03 | 574 | 12 | [`FastVideo/FastVideo-FastH3-Trim-8-Step-NVFP4`](https://huggingface.co/FastVideo/FastVideo-FastH3-Trim-8-Step-NVFP4) | text-to-video | video-generation, audio, fastvideo, nvfp4, pruned, license:other |
| 2026-10-17 | 536 | 3 | [`FastVideo/FastH3-Omni-FP8`](https://huggingface.co/FastVideo/FastH3-Omni-FP8) |  | video-generation, reference-to-video, fastvideo, fasth3-omni, fp8, license:other |
| 2026-10-05 | 495 | 2 | [`FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4-Consumer`](https://huggingface.co/FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4-Consumer) | text-to-video | video-generation, audio, fastvideo, nvfp4, license:other, diffusers:MiniMaxH3ModularPipeline |
| 2026-09-15 | 359 | 10 | [`rzgar/FastVideo-FastH3-Motion-Enhanced-Comfy`](https://huggingface.co/rzgar/FastVideo-FastH3-Motion-Enhanced-Comfy) | image-to-video | diffusion-single-file, license:other |
| 2026-10-23 | 317 | 0 | [`AutismoBall/FastH3-Omni-Comfy`](https://huggingface.co/AutismoBall/FastH3-Omni-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, license:other |
| 2026-10-17 | 270 | 12 | [`FastVideo/FastH3-QAD-v2`](https://huggingface.co/FastVideo/FastH3-QAD-v2) | text-to-video | video-generation, audio, fastvideo, nvfp4, qad, license:other |
| 2026-08-30 | 256 | 20 | [`realrebelai/FastH3_GGUFs`](https://huggingface.co/realrebelai/FastH3_GGUFs) | image-to-video | gguf, quantized, comfyui, fastvideo, vsa, video-sparse-attention |
| 2026-10-03 | 193 | 8 | [`FastVideo/FastVideo-FastH3-Trim-8-Step`](https://huggingface.co/FastVideo/FastVideo-FastH3-Trim-8-Step) | text-to-video | video-generation, audio, fastvideo, bf16, pruned, license:other |
| 2026-10-05 | 192 | 3 | [`FastVideo/FastVideo-FastH3-8-Step-V2-FP8`](https://huggingface.co/FastVideo/FastVideo-FastH3-8-Step-V2-FP8) | text-to-video | video-generation, audio, fastvideo, fp8, license:other, diffusers:MiniMaxH3ModularPipeline |
| 2026-10-07 | 174 | 0 | [`TechnoBaptist/FastVideo-FastH3-Trim-Comfy`](https://huggingface.co/TechnoBaptist/FastVideo-FastH3-Trim-Comfy) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-25 | 170 | 0 | [`ZawShiShawn/Gestura-FastH3-LiteRT`](https://huggingface.co/ZawShiShawn/Gestura-FastH3-LiteRT) | text-to-video | litert, tflite, android, video, quantized, audio |
| 2026-10-28 | 151 | 0 | [`zhang821102/FastH3-Omni-Comfy`](https://huggingface.co/zhang821102/FastH3-Omni-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, license:other |
| 2026-10-03 | 144 | 2 | [`FastVideo/FastVideo-FastH3-Trim-8-Step-FP8`](https://huggingface.co/FastVideo/FastVideo-FastH3-Trim-8-Step-FP8) | text-to-video | video-generation, audio, fastvideo, fp8, pruned, license:other |
| 2026-10-07 | 84 | 0 | [`Goghor/FastVideo-FastH3-Trim-Comfy`](https://huggingface.co/Goghor/FastVideo-FastH3-Trim-Comfy) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-05 | 53 | 0 | [`zhurrka/FastVideo-FastH3-4-step-Preview-v1-LoRA`](https://huggingface.co/zhurrka/FastVideo-FastH3-4-step-Preview-v1-LoRA) |  | video-generation, distillation, dmd2, few-step, fastvideo, fasth3 |
| 2026-11-09 | 37 | 0 | [`feverdoingwork/FastH3-Omni-8-Step-V1-W4A8`](https://huggingface.co/feverdoingwork/FastH3-Omni-8-Step-V1-W4A8) |  | quantized, w4a8, fasth3-omni, video-generation, license:other |
| 2026-10-22 | 35 | 1 | [`jerryAIpku/FastH3-Omni-FP8-Comfy`](https://huggingface.co/jerryAIpku/FastH3-Omni-FP8-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, fp8, license:other |
| 2026-11-18 | 31 | 0 | [`PixWizardry/FastH3-Omni-Full-BF16-for-ComfyUI`](https://huggingface.co/PixWizardry/FastH3-Omni-Full-BF16-for-ComfyUI) | image-text-to-video | diffusion-single-file, comfyui, fasth3, fasth3-omni, reference-to-video, bf16 |
| 2026-10-12 | 26 | 1 | [`cokeadrink/fasth3-v2-native-blackwell`](https://huggingface.co/cokeadrink/fasth3-v2-native-blackwell) | text-to-video | fastvideo, audio, nvfp4, license:other, diffusers:MiniMaxH3ModularPipeline |
| 2026-11-14 | 25 | 1 | [`infosave/FastH3-4-step-Preview-v1-VSA-cmf`](https://huggingface.co/infosave/FastH3-4-step-Preview-v1-VSA-cmf) | text-to-video | cortiq, cmf, video, audio, few-step, sparse-attention |
| 2026-11-07 | 21 | 0 | [`Cesrex/FastVideo-FastH3-8-Step-V2`](https://huggingface.co/Cesrex/FastVideo-FastH3-8-Step-V2) | text-to-video | video, audio, distillation, dmd2, few-step, fastvideo |
| 2026-09-11 | 14 | 0 | [`KyleNeverGivesUp/FastH3-text-encoder-nvfp4`](https://huggingface.co/KyleNeverGivesUp/FastH3-text-encoder-nvfp4) |  | fastvideo, qwen3_vl, fasth3, text-encoder, qwen3-vl, nvfp4 |
| 2026-09-22 | 7 | 0 | [`FanzCEO/FastVideo-FastH3-8-Step-V2`](https://huggingface.co/FanzCEO/FastVideo-FastH3-8-Step-V2) | text-to-video | video, audio, distillation, dmd2, few-step, fastvideo |
| 2026-09-23 | 4 | 0 | [`gurujack/splashspeed-FastH3-8-Step-V2`](https://huggingface.co/gurujack/splashspeed-FastH3-8-Step-V2) | text-to-video | video, audio, distillation, dmd2, few-step, fastvideo |
| 2026-11-29 | 0 | 0 | [`AI-KSK/fasth3-omniref-r2v-322`](https://huggingface.co/AI-KSK/fasth3-omniref-r2v-322) |  | comfyui, workflow, fastvideo, fasth3, omniref, reference-to-video |
| 2026-10-24 | 0 | 0 | [`DimitriTasis/sleevrapi-comfyui-h3`](https://huggingface.co/DimitriTasis/sleevrapi-comfyui-h3) |  | comfyui, fasth3, nvfp4, reference-to-video, en, license:other |
| 2026-09-01 | 0 | 4 | [`FastVideo/FastVideo-FastH3-4-step-Preview-v1-Dense-DataFree-MLX-INT4`](https://huggingface.co/FastVideo/FastVideo-FastH3-4-step-Preview-v1-Dense-DataFree-MLX-INT4) | text-to-video | fastvideo, mlx, apple-silicon, fasth3, audio, quantized |
| 2026-09-01 | 0 | 0 | [`FastVideo/FastVideo-FastH3-4-step-Preview-v1-Dense-DataFree-MLX-INT6`](https://huggingface.co/FastVideo/FastVideo-FastH3-4-step-Preview-v1-Dense-DataFree-MLX-INT6) | text-to-video | fastvideo, mlx, apple-silicon, fasth3, audio, quantized |
| 2026-09-01 | 0 | 3 | [`FastVideo/FastVideo-FastH3-4-step-Preview-v1-Dense-DataFree-MLX-INT8`](https://huggingface.co/FastVideo/FastVideo-FastH3-4-step-Preview-v1-Dense-DataFree-MLX-INT8) | text-to-video | fastvideo, mlx, apple-silicon, fasth3, audio, quantized |
| 2026-09-16 | 0 | 0 | [`FastVideo/FastVideo-FastH3-4-step-Preview-v1-VSA-DataFree-NVFP4`](https://huggingface.co/FastVideo/FastVideo-FastH3-4-step-Preview-v1-VSA-DataFree-NVFP4) | text-to-video | uniserve, fastvideo, fasth3, nvfp4, modelopt, quantized |
| 2026-09-16 | 0 | 3 | [`FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4`](https://huggingface.co/FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4) | text-to-video | uniserve, fastvideo, fasth3, nvfp4, modelopt, quantized |
| 2026-09-24 | 0 | 0 | [`KyleNeverGivesUp/FastH3-4-step-Preview-v1-r16-int8`](https://huggingface.co/KyleNeverGivesUp/FastH3-4-step-Preview-v1-r16-int8) | text-to-video | fastvideo, video, audio, fasth3, int8, quantized |
| 2026-09-02 | 0 | 1 | [`LoboForge/minimax-h3-fastvideo-nvfp4`](https://huggingface.co/LoboForge/minimax-h3-fastvideo-nvfp4) | text-to-video | comfyui, video, minimax, fastvideo, fasth3, nvfp4 |
| 2026-09-01 | 0 | 0 | [`MaximMerk/fasth3-v0.2-int8-convrot`](https://huggingface.co/MaximMerk/fasth3-v0.2-int8-convrot) |  |  |
| 2026-09-02 | 0 | 0 | [`MrMofer/FastVideo-FastH3-4-step-Preview-v1-Dense-DataFree-MLX-INT4`](https://huggingface.co/MrMofer/FastVideo-FastH3-4-step-Preview-v1-Dense-DataFree-MLX-INT4) | text-to-video | fastvideo, mlx, apple-silicon, fasth3, audio, quantized |
| 2026-10-21 | 0 | 1 | [`Niehen6174/FastH3-Omni-overlay`](https://huggingface.co/Niehen6174/FastH3-Omni-overlay) |  | sglang, overlay, license:other |
| 2026-08-30 | 0 | 5 | [`PulpCut/FastH3-VSA-INT8-ConvRot`](https://huggingface.co/PulpCut/FastH3-VSA-INT8-ConvRot) | text-to-video | audio, apple-silicon, metal, int8, fasth3, vsa |
| 2026-09-16 | 0 | 1 | [`QrusherZA/FastH3_V2-LoRA-Experimental`](https://huggingface.co/QrusherZA/FastH3_V2-LoRA-Experimental) |  |  |
| 2026-10-18 | 0 | 1 | [`StillDeadcode/fasth3-8-step-v2-fp8`](https://huggingface.co/StillDeadcode/fasth3-8-step-v2-fp8) | text-to-video | radiance, rocm, amd, rdna4, fp8, distillation |
| 2026-11-10 | 0 | 1 | [`StillDeadcode/fasth3-8-step-v2-i8`](https://huggingface.co/StillDeadcode/fasth3-8-step-v2-i8) | text-to-video | radiance, rocm, amd, rdna4, int8, w8a8 |
| 2026-10-11 | 0 | 0 | [`cokeadrink/fasth3-int8`](https://huggingface.co/cokeadrink/fasth3-int8) |  |  |
| 2026-09-01 | 0 | 1 | [`kevin-mi/FastH3-4step-Preview-overlay`](https://huggingface.co/kevin-mi/FastH3-4step-Preview-overlay) |  | sglang-diffusion, overlay, fasth3 |
| 2026-09-30 | 0 | 0 | [`kevin-mi/FastH3-8step-V2-overlay`](https://huggingface.co/kevin-mi/FastH3-8step-V2-overlay) |  | sglang-diffusion, overlay, fasth3 |
| 2026-09-04 | 0 | 1 | [`lpiao3825/FastH3-ComfyUI-Community-Workflow`](https://huggingface.co/lpiao3825/FastH3-ComfyUI-Community-Workflow) |  |  |
| 2026-09-02 | 0 | 6 | [`pottokao/MiniMax-H3-FastH3-NVFP4-rotated`](https://huggingface.co/pottokao/MiniMax-H3-FastH3-NVFP4-rotated) | text-to-video | comfyui, nvfp4, fp4, quantization, video, audio |
| 2026-08-31 | 0 | 0 | [`sarthakraj9032/Futhelavideogenerator`](https://huggingface.co/sarthakraj9032/Futhelavideogenerator) | text-to-video | fastvideo, video, audio, distillation, dmd2, few-step |
| 2026-09-17 | 0 | 0 | [`vanch007/FastVideo-FastH3-8-Step-V2-MLX-INT6`](https://huggingface.co/vanch007/FastVideo-FastH3-8-Step-V2-MLX-INT6) | text-to-video | mlx, fastvideo, apple-silicon, quant, en, zh |
| 2026-09-17 | 0 | 0 | [`vanch007/FastVideo-FastH3-8-Step-V2-MLX-INT8`](https://huggingface.co/vanch007/FastVideo-FastH3-8-Step-V2-MLX-INT8) | text-to-video | mlx, fastvideo, apple-silicon, quant, en, zh |
| 2026-10-20 | 0 | 1 | [`wangpuleisi/FastH3-OmniRef-Comfy`](https://huggingface.co/wangpuleisi/FastH3-OmniRef-Comfy) |  |  |

### 08-ControlNet控制

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-09-22 | 31980 | 91 | [`alibaba-pai/MiniMax-H3-Fun-Controlnet-Union-2.0`](https://huggingface.co/alibaba-pai/MiniMax-H3-Fun-Controlnet-Union-2.0) | text-to-video | videox_fun, controlnet, controlnet-union, video-inpainting, license:other |
| 2026-10-10 | 1723 | 2 | [`berryber09/MiniMax-H3-Fun-Controlnet-Union-2.0-pruned-w4a8`](https://huggingface.co/berryber09/MiniMax-H3-Fun-Controlnet-Union-2.0-pruned-w4a8) |  | controlnet, comfyui, w4a8, quantized, license:other |
| 2026-11-17 | 507 | 22 | [`akhaliq/MiniMax-H3-Image-Fun-Controlnet-Union-2.0`](https://huggingface.co/akhaliq/MiniMax-H3-Image-Fun-Controlnet-Union-2.0) | text-to-image | videox_fun, controlnet, controlnet-union, text-to-image, image-to-image, ml-intern |
| 2026-10-25 | 0 | 1 | [`fesvhtr/PGH-minimax-h3-hot3d-controlnet`](https://huggingface.co/fesvhtr/PGH-minimax-h3-hot3d-controlnet) | image-to-video | controlnet, dataset:bop-benchmark/hot3d |

### 09-风格题材LoRA

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-26 | 3216685 | 262 | [`Efficient-Large-Model/Open-H3-Regenerate-2K`](https://huggingface.co/Efficient-Large-Model/Open-H3-Regenerate-2K) | video-to-video | video-refinement, sol-engine, license:other |
| 2026-10-28 | 1538620 | 433 | [`PrunaAI/P-Image-OSS-Comfy`](https://huggingface.co/PrunaAI/P-Image-OSS-Comfy) | text-to-image | diffusion-single-file, comfyui, text-to-image, image-to-image, image-generation, image-editing |
| 2026-10-22 | 377781 | 541 | [`Viggle/Viggle-Remake`](https://huggingface.co/Viggle/Viggle-Remake) | video-to-video | gguf, video-editing, character-replacement, license:other |
| 2026-09-06 | 328675 | 699 | [`Alissonerdx/Minimax-H3-ComfyUI`](https://huggingface.co/Alissonerdx/Minimax-H3-ComfyUI) |  | video, comfyui, minimax-h3-image, license:other |
| 2026-10-29 | 203271 | 722 | [`Pika-Labs/Pika-H3-Flex`](https://huggingface.co/Pika-Labs/Pika-H3-Flex) | image-to-video | pika-h3-flex, video-generation, license:other |
| 2026-11-09 | 167783 | 86 | [`Efficient-Large-Model/Open-H3-Regenerate-2K-IC`](https://huggingface.co/Efficient-Large-Model/Open-H3-Regenerate-2K-IC) | video-to-video | video-refinement, video-super-resolution, sol-engine, license:other |
| 2026-09-25 | 130844 | 1061 | [`akatz-ai/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/akatz-ai/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, character-swap, video-editing, ref2va, comfyui, ai-toolkit |
| 2026-10-30 | 68431 | 3 | [`dseditor/minimax-h3-studio-assets`](https://huggingface.co/dseditor/minimax-h3-studio-assets) |  | comfyui |
| 2026-09-01 | 39694 | 55 | [`JOKER141/MiniMax-H3-Combat-Base-V2`](https://huggingface.co/JOKER141/MiniMax-H3-Combat-Base-V2) |  | combat, action, motion, en, zh, license:other |
| 2026-08-31 | 36006 | 93 | [`prithivMLmods/MiniMax-H3-Facial-Realism-CloseUp`](https://huggingface.co/prithivMLmods/MiniMax-H3-Facial-Realism-CloseUp) | image-text-to-video | face-realism, minimax, h3, video, video-generation, portrait |
| 2026-11-16 | 34559 | 15 | [`t8star/Minimax-H3-Image-Exp-Comfy`](https://huggingface.co/t8star/Minimax-H3-Image-Exp-Comfy) | text-to-image | comfyui, image-generation, image-editing, experimental, text-to-image, zh |
| 2026-10-07 | 27760 | 32 | [`JOKER141/H3-Fight-Flow-Fight-Interaction-LoRA`](https://huggingface.co/JOKER141/H3-Fight-Flow-Fight-Interaction-LoRA) |  | video-generation, weapon-combat, action, motion, en, license:other |
| 2026-09-27 | 23888 | 623 | [`pablodawson/MiniMax-H3-360-Orbit-LoRA`](https://huggingface.co/pablodawson/MiniMax-H3-360-Orbit-LoRA) | image-text-to-video | first-last-frame, flf2v, camera-control, orbit, 360, 3d-consistency |
| 2026-11-20 | 22273 | 97 | [`akatz-ai/MiniMax-H3-Image-Character-Swap-LoRA`](https://huggingface.co/akatz-ai/MiniMax-H3-Image-Character-Swap-LoRA) | image-to-image | diffusion-single-file, minimax-h3-image, character-swap, image-editing, comfyui, ai-toolkit |
| 2026-10-22 | 19780 | 30 | [`taobao-content-ai/MiniMax-H3-PTD-RefAsymOPD-LoRAs`](https://huggingface.co/taobao-content-ai/MiniMax-H3-PTD-RefAsymOPD-LoRAs) | image-to-video | video-generation, audio-generation, distillation, arxiv:2607.26004, license:other |
| 2026-08-30 | 17556 | 93 | [`Jojocodex/wushu-action-v7-minimax-h3-fl2va-ref2va-lora`](https://huggingface.co/Jojocodex/wushu-action-v7-minimax-h3-fl2va-ref2va-lora) | image-to-video | wushu, martial-arts, action, license:other |
| 2026-11-19 | 16807 | 214 | [`Nebsh/Seedreamstyle-H3-6K`](https://huggingface.co/Nebsh/Seedreamstyle-H3-6K) | text-to-image | comfyui, photography, cinematic, text-to-image, en, license:other |
| 2026-09-17 | 14079 | 165 | [`VideoRebirthAI/hyperflow`](https://huggingface.co/VideoRebirthAI/hyperflow) | image-text-to-video | hyperflow-h3, video-generation, flow-matching, distillation, self-distillation, few-step |
| 2026-09-17 | 14079 | 165 | [`VideoRebirthAI/hyperflow`](https://huggingface.co/VideoRebirthAI/hyperflow) | image-text-to-video | hyperflow-h3, video-generation, flow-matching, distillation, self-distillation, few-step |
| 2026-10-20 | 12411 | 51 | [`taobao-content-ai/MiniMax-H3-PTD-LoRAs`](https://huggingface.co/taobao-content-ai/MiniMax-H3-PTD-LoRAs) | image-to-video | video-generation, audio-generation, distillation, arxiv:2610.11498, arxiv:2607.26004, license:other |
| 2026-09-20 | 10747 | 105 | [`Cseti/MiniMax-H3_Ref2VA-LoRA-CrossView-Warp_v1`](https://huggingface.co/Cseti/MiniMax-H3_Ref2VA-LoRA-CrossView-Warp_v1) |  | video-generation, ref2va, novel-view-synthesis, camera-viewpoint, re-camera, depth-warp |
| 2026-10-14 | 9195 | 18 | [`Imagineer13/H3-Anti-Burn-LoRA`](https://huggingface.co/Imagineer13/H3-Anti-Burn-LoRA) | text-to-video | video, video-continuation, comfyui, license:other |
| 2026-10-16 | 8678 | 38 | [`nynxz/Qwen3.5-9B`](https://huggingface.co/nynxz/Qwen3.5-9B) | image-text-to-text | comfyui, qwen3.5, prompt-rewriting, abliterated, uncensored, image-text-to-text |
| 2026-09-16 | 6696 | 8 | [`poopooness/H3-Loras`](https://huggingface.co/poopooness/H3-Loras) | text-to-video | audio-video, license:apache-2.0 |
| 2026-09-04 | 6628 | 64 | [`rzgar/minimax-h3_fl2v_8Step_motion_enhancer`](https://huggingface.co/rzgar/minimax-h3_fl2v_8Step_motion_enhancer) | image-to-video | diffusion-single-file, template:diffusion-lora, license:apache-2.0 |
| 2026-11-05 | 6555 | 8 | [`SOLRICKS/MiniMax-H3-Upscaler`](https://huggingface.co/SOLRICKS/MiniMax-H3-Upscaler) | video-to-video | comfyui, video-upscaling, int8, experimental, latent-upscaler, license:other |
| 2026-10-30 | 6048 | 67 | [`WepeNerd/H3_Ripple`](https://huggingface.co/WepeNerd/H3_Ripple) | video-to-video | comfyui, video-editing |
| 2026-09-04 | 5160 | 47 | [`JOKER141/MiniMax-H3-Weapon-Combat-LoRA`](https://huggingface.co/JOKER141/MiniMax-H3-Weapon-Combat-LoRA) |  | video-generation, weapon-combat, action, motion, en, license:other |
| 2026-09-16 | 4935 | 25 | [`JOKER141/MiniMaxH3-GunFu-Gunfight-LORA`](https://huggingface.co/JOKER141/MiniMaxH3-GunFu-Gunfight-LORA) |  | video-generation, action, motion, gunfu, en, license:other |
| 2026-11-23 | 4882 | 0 | [`zavierd/h3`](https://huggingface.co/zavierd/h3) |  | comfyui, not-for-all-audiences |
| 2026-11-25 | 4514 | 35 | [`Ashmotv/H3-Style-Transfer-LoRA`](https://huggingface.co/Ashmotv/H3-Style-Transfer-LoRA) | image-to-video | ref2va, style-transfer, comfyui, license:other |
| 2026-09-28 | 4379 | 65 | [`MATLOWAI/MiniMax-H3-ORB360-CardSpin`](https://huggingface.co/MATLOWAI/MiniMax-H3-ORB360-CardSpin) | image-to-video | video, ref2va, orbit, camera-control, novel-view, musubi-tuner |
| 2026-09-05 | 4196 | 99 | [`speach1sdef178/MiniMax-H3-Semantic-Bridge`](https://huggingface.co/speach1sdef178/MiniMax-H3-Semantic-Bridge) |  | comfyui, video-generation, semantic-adapter, representation-learning, distillation, research |
| 2026-09-17 | 4069 | 8 | [`t8star/Semantic-Bridge-Comfy`](https://huggingface.co/t8star/Semantic-Bridge-Comfy) |  | comfyui, semantic-bridge, conditioning-adapter, t8, zh, en |
| 2026-11-25 | 3958 | 96 | [`supermansundies/Minimax-H3-Image-Pose-Transfer-Lora`](https://huggingface.co/supermansundies/Minimax-H3-Image-Pose-Transfer-Lora) | text-to-image | text-to-image, template:diffusion-lora, license:apache-2.0 |
| 2026-09-05 | 3569 | 37 | [`prithivMLmods/MiniMax-H3-I2V-Anime-Motion-LoRA`](https://huggingface.co/prithivMLmods/MiniMax-H3-I2V-Anime-Motion-LoRA) | image-text-to-video | anime-motion, anime, anime-style, i2v, video, video-generation |
| 2026-10-08 | 2976 | 101 | [`akatz-ai/MiniMax-H3-Person-Remover-LoRA`](https://huggingface.co/akatz-ai/MiniMax-H3-Person-Remover-LoRA) | video-to-video | diffusion-single-file, ref2va, person-removal, video-editing, comfyui, ai-toolkit |
| 2026-11-20 | 2894 | 7 | [`Agnes-AI/Agnes-Video-H3-MoE`](https://huggingface.co/Agnes-AI/Agnes-Video-H3-MoE) | text-to-video | video-audio-generation, mixture-of-experts, sparse-moe, license:other |
| 2026-08-31 | 2884 | 67 | [`KennethFal/vh5tape-vhs-lora-minimax-h3`](https://huggingface.co/KennethFal/vh5tape-vhs-lora-minimax-h3) | image-text-to-video | video, vhs, retro, 1980s, style, license:other |
| 2026-11-19 | 2546 | 0 | [`waryusya/waryusya_MiniMaxH3`](https://huggingface.co/waryusya/waryusya_MiniMaxH3) | text-to-image | text-to-image, license:apache-2.0 |
| 2026-10-19 | 2195 | 12 | [`JOKER141/H3-superhuman-combat-lora`](https://huggingface.co/JOKER141/H3-superhuman-combat-lora) |  | video-generation, superhuman, action, motion, en, license:other |
| 2026-11-02 | 1986 | 3 | [`Efficient-Large-Model/Open-H3-Regenerate-2K-LoRA`](https://huggingface.co/Efficient-Large-Model/Open-H3-Regenerate-2K-LoRA) | video-to-video | video-refinement, sol-engine, license:other |
| 2026-11-13 | 1711 | 0 | [`SimpleTuner/minimax-h3-image-domokun-2048`](https://huggingface.co/SimpleTuner/minimax-h3-image-domokun-2048) | text-to-video | minimaxh3, minimaxh3-diffusers, simpletuner, safe-for-work, standard, license:other |
| 2026-11-05 | 1673 | 0 | [`yachiyo8080/P-H3-Image-Comfy`](https://huggingface.co/yachiyo8080/P-H3-Image-Comfy) | text-to-image | diffusion-single-file, comfyui, text-to-image, image-to-image, image-generation, image-editing |
| 2026-11-06 | 1645 | 0 | [`sony3021919/P-H3-Image-Comfy`](https://huggingface.co/sony3021919/P-H3-Image-Comfy) | text-to-image | diffusion-single-file, comfyui, text-to-image, image-to-image, image-generation, image-editing |
| 2026-11-02 | 1595 | 0 | [`drawthingsai/Pika-H3-Flex`](https://huggingface.co/drawthingsai/Pika-H3-Flex) | image-to-video | video-generation, license:other |
| 2026-11-05 | 1590 | 4 | [`Zakyrie/minimax-h3-beauty-clarity-enhancer`](https://huggingface.co/Zakyrie/minimax-h3-beauty-clarity-enhancer) | text-to-video | minimax, video-generation, detailer, enhancer, license:other |
| 2026-09-10 | 1556 | 9 | [`Efficient-Large-Model/H3-to-LTX-Latent-Adapter`](https://huggingface.co/Efficient-Large-Model/H3-to-LTX-Latent-Adapter) |  | ltx-2.5, latent-adapter, video |
| 2026-10-15 | 1464 | 3 | [`austinit/TaoMate-H3-FL2VA-ComfyUI`](https://huggingface.co/austinit/TaoMate-H3-FL2VA-ComfyUI) | image-to-video | comfyui, taomate-h3, fl2va, first-last-frame-to-audio-video, audio-video, 3-step |
| 2026-11-25 | 1367 | 21 | [`ausboss/MiniMax-H3-Image-Outpaint-LoRA`](https://huggingface.co/ausboss/MiniMax-H3-Image-Outpaint-LoRA) | image-to-image | outpainting, uncrop, minimax-h3-image, comfyui, ai-toolkit, image-to-image |
| 2026-11-23 | 1339 | 16 | [`HikariDawn/CodecOPSD-H3-Ref2VA`](https://huggingface.co/HikariDawn/CodecOPSD-H3-Ref2VA) | image-text-to-video | video-generation, reference-to-video, token-pruning, distillation, en, arxiv:2611.31184 |
| 2026-10-16 | 1319 | 6 | [`neph1/1980s_horror_movies_lora_minimax_h3_v2`](https://huggingface.co/neph1/1980s_horror_movies_lora_minimax_h3_v2) | text-to-image | text-to-image, template:diffusion-lora, license:other |
| 2026-11-11 | 1117 | 0 | [`ziggishh/Viggle-Remake`](https://huggingface.co/ziggishh/Viggle-Remake) | video-to-video | gguf, video-editing, character-replacement, license:other |
| 2026-09-17 | 1098 | 26 | [`KennethFal/16bit-pixel-lora-minimax-h3`](https://huggingface.co/KennethFal/16bit-pixel-lora-minimax-h3) | image-text-to-video | video, pixel-art, retro, 16-bit, style, license:other |
| 2026-11-11 | 936 | 0 | [`S3ckn11g0r/CROWN-H3-Perfect-Hands-Eyes-Anatomy`](https://huggingface.co/S3ckn11g0r/CROWN-H3-Perfect-Hands-Eyes-Anatomy) | text-to-video | comfyui, ninecrowns, concept, dance, anatomy, eyes |
| 2026-11-17 | 922 | 0 | [`Resize8004/Minimax-H3-Image-Exp-Comfy`](https://huggingface.co/Resize8004/Minimax-H3-Image-Exp-Comfy) | text-to-image | comfyui, image-generation, image-editing, experimental, text-to-image, zh |
| 2026-11-11 | 917 | 0 | [`S3ckn11g0r/CROWN-H3-VFX-Combat-Boost`](https://huggingface.co/S3ckn11g0r/CROWN-H3-VFX-Combat-Boost) | text-to-video | comfyui, ninecrowns, concept, martial-arts, vfx, combat |
| 2026-10-31 | 867 | 59 | [`lodestones/chroma-h3`](https://huggingface.co/lodestones/chroma-h3) | text-to-image | text-to-image, license:other, diffusers:MiniMaxH3ModularPipeline |
| 2026-11-05 | 840 | 1 | [`Zakyrie/minimax-h3-bunny-motion-repair`](https://huggingface.co/Zakyrie/minimax-h3-bunny-motion-repair) | text-to-video | minimax, video-generation, motion-lora, license:other |
| 2026-11-17 | 820 | 3 | [`JOKER141/H3-Dance-LoRA_Beat-Sync-Concept-Slider`](https://huggingface.co/JOKER141/H3-Dance-LoRA_Beat-Sync-Concept-Slider) |  | concept-slider, video-generation, dance, choreography, beat-sync, fourbunny |
| 2026-09-19 | 768 | 8 | [`prithivMLmods/MiniMax-H3-Rough-2D-Cartoon-Illustration`](https://huggingface.co/prithivMLmods/MiniMax-H3-Rough-2D-Cartoon-Illustration) | image-text-to-video | bf16, 2d, cartoon, illustration, i2v, video |
| 2026-11-02 | 753 | 1 | [`2122zap/excre_beta`](https://huggingface.co/2122zap/excre_beta) | image-to-video | not-for-all-audiences, license:openrail |
| 2026-11-11 | 733 | 2 | [`S3ckn11g0r/CROWN-H3-InstaGirl-TikTok-DeepFocus`](https://huggingface.co/S3ckn11g0r/CROWN-H3-InstaGirl-TikTok-DeepFocus) | text-to-video | comfyui, ninecrowns, style, instagirl, tiktok, photorealistic |
| 2026-10-13 | 716 | 59 | [`Enderfga/SolarRenderer`](https://huggingface.co/Enderfga/SolarRenderer) | video-to-video | solarrenderer, video-generation, structure-conditioned, arxiv:2610.28630, license:other |
| 2026-09-17 | 690 | 25 | [`WarmBloodAban/Minimax_H3_LoRAs`](https://huggingface.co/WarmBloodAban/Minimax_H3_LoRAs) | image-to-video | template:diffusion-lora, video, license:apache-2.0 |
| 2026-11-24 | 667 | 8 | [`batsoupyu/h3-image-ero404-lora`](https://huggingface.co/batsoupyu/h3-image-ero404-lora) | text-to-image | text-to-image, diffusion-pipe |
| 2026-11-06 | 642 | 6 | [`sandpies/s3-anal-r16-move`](https://huggingface.co/sandpies/s3-anal-r16-move) |  | nsfw, license:other, not-for-all-audiences |
| 2026-10-30 | 585 | 2 | [`Stankyspence1/MiniMax-H3-Realism-People-LoRA`](https://huggingface.co/Stankyspence1/MiniMax-H3-Realism-People-LoRA) | image-text-to-video | minimax, h3, video, video-generation, realism, people |
| 2026-09-16 | 578 | 15 | [`KennethFal/retro-toon-70s-lora-minimax-h3`](https://huggingface.co/KennethFal/retro-toon-70s-lora-minimax-h3) | image-text-to-video | video, animation, retro, 1970s, hand-painted, style |
| 2026-09-25 | 556 | 48 | [`Ashmotv/transformation_lora`](https://huggingface.co/Ashmotv/transformation_lora) | image-to-video | transformation, motion, license:other |
| 2026-11-12 | 555 | 2 | [`syntaxdiffusion/tanaami-style-h3-image-lora`](https://huggingface.co/syntaxdiffusion/tanaami-style-h3-image-lora) | text-to-image | text-to-image, minimax-h3-image, style, ai-toolkit, license:other |
| 2026-09-26 | 538 | 20 | [`neph1/minimax_h3_handheld_shaky_camera`](https://huggingface.co/neph1/minimax_h3_handheld_shaky_camera) | text-to-image | text-to-image, template:diffusion-lora, license:other |
| 2026-10-31 | 527 | 0 | [`crombobularBoop/chroma-H3-comfyui`](https://huggingface.co/crombobularBoop/chroma-H3-comfyui) | text-to-image | comfyui, text-to-image, license:other |
| 2026-11-11 | 510 | 0 | [`S3ckn11g0r/CROWN-H3-Spatial-And-Hand-Grip-Master`](https://huggingface.co/S3ckn11g0r/CROWN-H3-Spatial-And-Hand-Grip-Master) | text-to-video | comfyui, ninecrowns, concept, combat, sword, martial-arts |
| 2026-11-14 | 500 | 214 | [`akhaliq/MiniMax-H3-Image-Character-Swap`](https://huggingface.co/akhaliq/MiniMax-H3-Image-Character-Swap) | image-to-image | character-swap, image-editing, image-to-image, lora-merge, ml-intern, en |
| 2026-11-16 | 489 | 43 | [`ReDiverse/ReDiverse-MiniMax-H3`](https://huggingface.co/ReDiverse/ReDiverse-MiniMax-H3) | text-to-video | diversity, distillation, rediverse, arxiv:2611.18550, license:other |
| 2026-10-03 | 468 | 1 | [`ij/PixelTune-MiniMax-H3-LoRA`](https://huggingface.co/ij/PixelTune-MiniMax-H3-LoRA) | text-to-video | pixel-art, animation, diffsynth, en, ko, dataset:trojblue/test-HunyuanVideo-pixelart-videos |
| 2026-11-09 | 460 | 3 | [`Playtime-AI/MM-H3-Amazon_Position_BETA`](https://huggingface.co/Playtime-AI/MM-H3-Amazon_Position_BETA) | text-to-image | text-to-image, template:diffusion-lora, license:apache-2.0 |
| 2026-10-04 | 432 | 1 | [`xaxaxaxaxxaxaxa/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/xaxaxaxaxxaxaxa/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, character-swap, video-editing, ref2va, comfyui, ai-toolkit |
| 2026-10-13 | 411 | 1 | [`Amador1989/FingeringH3`](https://huggingface.co/Amador1989/FingeringH3) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-10-22 | 385 | 0 | [`AlayaLab/AnyGameRenderer`](https://huggingface.co/AlayaLab/AnyGameRenderer) | video-to-video | game-rendering, arxiv:2610.31466, license:other |
| 2026-11-26 | 355 | 4 | [`MATLOWAI/MiniMax-H3-Variable-Clock`](https://huggingface.co/MATLOWAI/MiniMax-H3-Variable-Clock) | text-to-video | video, motion, slow-motion, variable-frame-rate, license:mit |
| 2026-11-26 | 351 | 4 | [`Alex240z/H3-Re-Time-v1`](https://huggingface.co/Alex240z/H3-Re-Time-v1) | video-to-video | video-restoration, comfyui, license:other |
| 2026-11-11 | 349 | 2 | [`S3ckn11g0r/CROWN-H3-True-POV-Interactive`](https://huggingface.co/S3ckn11g0r/CROWN-H3-True-POV-Interactive) | text-to-video | comfyui, ninecrowns, concept, cinematic, first-person, pov |
| 2026-08-31 | 348 | 97 | [`DANNY621/H3-World`](https://huggingface.co/DANNY621/H3-World) | image-to-video | video, world-model, interactive-world-model, diffusion, action-conditioning, game-world-model |
| 2026-11-03 | 338 | 2 | [`indhic-ai/H3-Singularity-ActionGraft`](https://huggingface.co/indhic-ai/H3-Singularity-ActionGraft) |  | video, action, fight, comfyui, license:other |
| 2026-11-21 | 324 | 0 | [`Goghor/P-Image-OSS-Comfy`](https://huggingface.co/Goghor/P-Image-OSS-Comfy) | text-to-image | diffusion-single-file, comfyui, text-to-image, image-to-image, image-generation, image-editing |
| 2026-09-02 | 321 | 1 | [`B4100/MiniMax-H3-Facial-Realism-CloseUp`](https://huggingface.co/B4100/MiniMax-H3-Facial-Realism-CloseUp) | image-text-to-video | face-realism, minimax, h3, video, video-generation, portrait |
| 2026-11-02 | 320 | 2 | [`OxBee/MiniMax-H3-ORB360-CardSpin`](https://huggingface.co/OxBee/MiniMax-H3-ORB360-CardSpin) | image-to-video | video, ref2va, orbit, camera-control, novel-view, musubi-tuner |
| 2026-09-10 | 309 | 1 | [`Journey9ni/LatentNVS`](https://huggingface.co/Journey9ni/LatentNVS) |  | novel-view-synthesis, camera-control, video-generation, experimental |
| 2026-11-22 | 309 | 7 | [`kentskooking/MiniMax-H3-AnimateDiff-LoRAs`](https://huggingface.co/kentskooking/MiniMax-H3-AnimateDiff-LoRAs) | image-to-video | comfyui |
| 2026-11-15 | 308 | 15 | [`jialidddh/MiniMax-H3-People-Vehicle-Removal-LoRA`](https://huggingface.co/jialidddh/MiniMax-H3-People-Vehicle-Removal-LoRA) | image-text-to-video | h3, ref2va, people-removal, vehicle-removal, video-editing, panorama |
| 2026-09-16 | 304 | 3 | [`KennethFal/low-poly-lora-minimax-h3`](https://huggingface.co/KennethFal/low-poly-lora-minimax-h3) | image-text-to-video | video, low-poly, retro, 3d, 90s, style |
| 2026-11-06 | 302 | 7 | [`TaoLiveAIGC/TaoMate-R1`](https://huggingface.co/TaoLiveAIGC/TaoMate-R1) | image-to-video | pytorch, reference-to-video, streaming, arxiv:2611.14307, license:other |
| 2026-09-26 | 299 | 7 | [`neph1/minimax_h3_headmounted_fpv_cam`](https://huggingface.co/neph1/minimax_h3_headmounted_fpv_cam) | text-to-image | text-to-image, template:diffusion-lora, license:other |
| 2026-10-02 | 296 | 7 | [`neph1/1950s_western_movies_h3`](https://huggingface.co/neph1/1950s_western_movies_h3) | text-to-image | text-to-image, template:diffusion-lora, license:other |
| 2026-11-20 | 292 | 32 | [`lovartai/MTVEdit-H3`](https://huggingface.co/lovartai/MTVEdit-H3) |  | mtvedit, video-editing, diffusion-models, dataset:lovartai/MTVEdit-Bench-H3, license:other |
| 2026-10-17 | 287 | 0 | [`chlessavet/LoraMaleAnatomy`](https://huggingface.co/chlessavet/LoraMaleAnatomy) |  | video-generation, license:openrail |
| 2026-09-28 | 277 | 1 | [`Kobe202455/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/Kobe202455/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, character-swap, video-editing, ref2va, comfyui, ai-toolkit |
| 2026-10-18 | 272 | 0 | [`TomMueller2077/MiniMax-H3-360-Orbit-LoRA`](https://huggingface.co/TomMueller2077/MiniMax-H3-360-Orbit-LoRA) | image-text-to-video | first-last-frame, flf2v, camera-control, orbit, 360, 3d-consistency |
| 2026-09-17 | 266 | 38 | [`vpakarinen/asmr-whisper-audio-h3-lora`](https://huggingface.co/vpakarinen/asmr-whisper-audio-h3-lora) | text-to-video | minimax, h3, t2v, i2v, video-generation, video |
| 2026-09-17 | 266 | 38 | [`vpakarinen/asmr-whisper-audio-h3-lora`](https://huggingface.co/vpakarinen/asmr-whisper-audio-h3-lora) | text-to-video | minimax, h3, t2v, i2v, video-generation, video |
| 2026-11-26 | 263 | 0 | [`Uhvg856/Viggle-Remake`](https://huggingface.co/Uhvg856/Viggle-Remake) | video-to-video | gguf, video-editing, character-replacement, license:other |
| 2026-11-14 | 244 | 0 | [`SimpleTuner/minimax-h3-image-training-assistant`](https://huggingface.co/SimpleTuner/minimax-h3-image-training-assistant) | text-to-video | minimaxh3, minimaxh3-diffusers, simpletuner, not-for-all-audiences, standard, license:other |
| 2026-10-21 | 240 | 3 | [`NyckM/Background_Replace_Minimax_H3`](https://huggingface.co/NyckM/Background_Replace_Minimax_H3) |  | video, comfyui, background-replace, character-swap, license:other |
| 2026-09-28 | 239 | 9 | [`neph1/1980s_scifi_movies_minimax_h3`](https://huggingface.co/neph1/1980s_scifi_movies_minimax_h3) | text-to-image | text-to-image, template:diffusion-lora, license:other |
| 2026-10-13 | 237 | 1 | [`Amador1989/SoloDildoH3`](https://huggingface.co/Amador1989/SoloDildoH3) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-11-07 | 234 | 0 | [`taurusduan/MiniMax-H3-Combat-Base-V2`](https://huggingface.co/taurusduan/MiniMax-H3-Combat-Base-V2) |  | combat, action, motion, en, zh, license:other |
| 2026-11-23 | 233 | 6 | [`HikariDawn/CodecOPSD-H3-Image`](https://huggingface.co/HikariDawn/CodecOPSD-H3-Image) | image-to-image | image-generation, reference-to-image, token-pruning, distillation, image-to-image, en |
| 2026-09-05 | 230 | 1 | [`TheMindExpansionNetwork/swingusinnerz_t2v_minimax_h3_v1`](https://huggingface.co/TheMindExpansionNetwork/swingusinnerz_t2v_minimax_h3_v1) | text-to-video | ai-toolkit, swingusinnerz, audio-video, experimental, en |
| 2026-11-02 | 225 | 10 | [`TaoLiveAIGC/TaoMate-HD-preview`](https://huggingface.co/TaoLiveAIGC/TaoMate-HD-preview) | text-to-video | arxiv:2611.03394, streaming, pytorch, license:other |
| 2026-10-13 | 223 | 1 | [`Amador1989/PantiesoffH3`](https://huggingface.co/Amador1989/PantiesoffH3) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-11-19 | 215 | 0 | [`Renedffd/DMAD`](https://huggingface.co/Renedffd/DMAD) | text-to-video | distillation, arxiv:2610.02188, license:other |
| 2026-10-15 | 212 | 29 | [`TaoLiveAIGC/TaoMate-H3-FL2VA`](https://huggingface.co/TaoLiveAIGC/TaoMate-H3-FL2VA) | image-to-video | audio-video, streaming, first-last-frame-to-audio-video, arxiv:2607.24359, license:other |
| 2026-09-13 | 211 | 1 | [`MelloModels/mellos_definitive_zootopia_lora_minimax`](https://huggingface.co/MelloModels/mellos_definitive_zootopia_lora_minimax) | text-to-video | minimax, zootopia, judy-hopps, nick-wilde, license:other |
| 2026-09-07 | 211 | 47 | [`vpakarinen/natural-face-speech-h3-lora`](https://huggingface.co/vpakarinen/natural-face-speech-h3-lora) | text-to-video | minimax, h3, t2v, i2v, video-generation, video |
| 2026-11-05 | 210 | 0 | [`Zakyrie/minimax-h3-bunny-combat-base`](https://huggingface.co/Zakyrie/minimax-h3-bunny-combat-base) | text-to-video | minimax, video-generation, motion-lora, combat-lora, license:other |
| 2026-10-19 | 209 | 0 | [`robertbschuette/minimax-h3-Camera-Motion-lora`](https://huggingface.co/robertbschuette/minimax-h3-Camera-Motion-lora) | text-to-video | camera-movement, cinematography, video-generation, license:apache-2.0 |
| 2026-09-19 | 201 | 6 | [`neph1/1950sScifiMinimaxH3`](https://huggingface.co/neph1/1950sScifiMinimaxH3) | text-to-video | template:diffusion-lora |
| 2026-11-12 | 199 | 1 | [`neonforestmist/Minimax_H3_Monet_Style_LoRA`](https://huggingface.co/neonforestmist/Minimax_H3_Monet_Style_LoRA) | text-to-video | monet-style, impressionism, style-lora, dataset:neonforestmist/GPT_Monet_Style_Images |
| 2026-10-09 | 198 | 0 | [`Amador1989/Cumshots`](https://huggingface.co/Amador1989/Cumshots) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-11-18 | 197 | 1 | [`hik45258/minimax-h3-wushu-action-lora`](https://huggingface.co/hik45258/minimax-h3-wushu-action-lora) | text-to-video | martial-arts, kung-fu, action, video-generation, license:apache-2.0 |
| 2026-11-12 | 193 | 0 | [`AcademiaSD/MiniMax-H3-Image-NF4-for-LoRA-Training`](https://huggingface.co/AcademiaSD/MiniMax-H3-Image-NF4-for-LoRA-Training) | text-to-image | minimax-h3-image, nf4, bitsandbytes, lora-training, text-to-image, license:other |
| 2026-11-11 | 192 | 0 | [`S3ckn11g0r/CROWN-H3-Niji-Semireal-Aesthetic`](https://huggingface.co/S3ckn11g0r/CROWN-H3-Niji-Semireal-Aesthetic) | text-to-video | comfyui, ninecrowns, style, portrait, semi-realistic, niji |
| 2026-11-18 | 175 | 5 | [`VoidEclipseAI/MiniMax-H3-ReFrame-VideoInpainting-LoRA`](https://huggingface.co/VoidEclipseAI/MiniMax-H3-ReFrame-VideoInpainting-LoRA) | video-to-video | video-editing, video-inpainting, comfyui, reframe, reframevideo, license:other |
| 2026-09-02 | 175 | 83 | [`vpakarinen/better-human-motion-h3-lora`](https://huggingface.co/vpakarinen/better-human-motion-h3-lora) | text-to-video | minimax, h3, t2v, i2v, video-generation, video |
| 2026-09-04 | 165 | 2 | [`t8star/Minimax-H3-World-Comfy`](https://huggingface.co/t8star/Minimax-H3-World-Comfy) | image-to-video | comfyui, world-model, action-conditioning, video, arxiv:2609.01560, license:apache-2.0 |
| 2026-10-04 | 157 | 9 | [`neph1/1980s_fantasy_movies_minimax_h3`](https://huggingface.co/neph1/1980s_fantasy_movies_minimax_h3) | text-to-image | text-to-image, template:diffusion-lora, license:other |
| 2026-11-10 | 151 | 0 | [`yichengup/Impact-Flow-v2`](https://huggingface.co/yichengup/Impact-Flow-v2) | image-to-video | comfyui, license:other |
| 2026-10-13 | 150 | 1 | [`Amador1989/VibratorSquirtH3`](https://huggingface.co/Amador1989/VibratorSquirtH3) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-11-09 | 148 | 0 | [`Iuhuujjhy/Pika-H3-Flex`](https://huggingface.co/Iuhuujjhy/Pika-H3-Flex) | image-to-video | pika-h3-flex, video-generation, license:other |
| 2026-11-15 | 146 | 0 | [`Jirimbinha/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/Jirimbinha/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, character-swap, video-editing, ref2va, comfyui, ai-toolkit |
| 2026-09-26 | 139 | 6 | [`neph1/1920s_horror_movies_minimax_h3`](https://huggingface.co/neph1/1920s_horror_movies_minimax_h3) | text-to-image | text-to-image, template:diffusion-lora, license:other |
| 2026-09-27 | 137 | 60 | [`SOLRICKS/3D-Animation-Style-MiniMax-H3`](https://huggingface.co/SOLRICKS/3D-Animation-Style-MiniMax-H3) | image-to-video | 3d-animation, license:other |
| 2026-11-26 | 136 | 0 | [`vml12/Pika-H3-Flex`](https://huggingface.co/vml12/Pika-H3-Flex) | image-to-video | pika-h3-flex, video-generation, license:other |
| 2026-11-14 | 131 | 1 | [`neph1/1980s_Movies_AiO_LoRA_Minimax_H3`](https://huggingface.co/neph1/1980s_Movies_AiO_LoRA_Minimax_H3) | text-to-image | text-to-image, template:diffusion-lora, license:other |
| 2026-11-03 | 127 | 0 | [`makotolabs/SHINJUTSU-H3-Control-LoRA`](https://huggingface.co/makotolabs/SHINJUTSU-H3-Control-LoRA) | image-text-to-video | comfyui, controlnet, controlnet-union, truncated-svd, low-rank, shinjutsu |
| 2026-10-04 | 126 | 8 | [`Leon1000/MiniMax-H3-360-Orbit-LoRA_Clone`](https://huggingface.co/Leon1000/MiniMax-H3-360-Orbit-LoRA_Clone) | image-text-to-video | first-last-frame, flf2v, camera-control, orbit, 360, 3d-consistency |
| 2026-10-04 | 126 | 8 | [`Leon1000/MiniMax-H3-360-Orbit-LoRA_Clone`](https://huggingface.co/Leon1000/MiniMax-H3-360-Orbit-LoRA_Clone) | image-text-to-video | first-last-frame, flf2v, camera-control, orbit, 360, 3d-consistency |
| 2026-11-03 | 125 | 0 | [`robertbschuette/MiniMax-H3-360-Orbit-LoRA`](https://huggingface.co/robertbschuette/MiniMax-H3-360-Orbit-LoRA) | image-text-to-video | first-last-frame, flf2v, camera-control, orbit, 360, 3d-consistency |
| 2026-09-05 | 121 | 1 | [`B4100/vh5tape-vhs-lora-minimax-h3`](https://huggingface.co/B4100/vh5tape-vhs-lora-minimax-h3) | image-text-to-video | video, vhs, retro, 1980s, style, license:other |
| 2026-09-20 | 121 | 17 | [`neph1/1980s_horror_movies_minimax_h3`](https://huggingface.co/neph1/1980s_horror_movies_minimax_h3) | text-to-image | text-to-image, template:diffusion-lora, license:other |
| 2026-11-18 | 112 | 0 | [`Infinix-io/Pika-H3-Flex`](https://huggingface.co/Infinix-io/Pika-H3-Flex) | image-to-video | pika-h3-flex, video-generation, license:other |
| 2026-08-30 | 110 | 0 | [`pharaouk/awm-minimax-h3-new1344-lora-checkpoints`](https://huggingface.co/pharaouk/awm-minimax-h3-new1344-lora-checkpoints) |  | awm, new1344 |
| 2026-09-23 | 106 | 1 | [`Leon1000/16bit-pixel-lora-minimax-h3`](https://huggingface.co/Leon1000/16bit-pixel-lora-minimax-h3) | image-text-to-video | video, pixel-art, retro, 16-bit, style, license:other |
| 2026-10-13 | 105 | 1 | [`Amador1989/MissionDoggyH3`](https://huggingface.co/Amador1989/MissionDoggyH3) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-10-21 | 105 | 0 | [`stuff123456/minimaxh3cowgirl`](https://huggingface.co/stuff123456/minimaxh3cowgirl) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-11-18 | 104 | 3 | [`Alex240z/Qwen2.1H3Restore`](https://huggingface.co/Alex240z/Qwen2.1H3Restore) |  | qwen-image, qwen-image-2.1, video-restoration, image-restoration, temporal-consistency, image-editing |
| 2026-11-15 | 101 | 0 | [`Griff009/Pika-H3-Flex`](https://huggingface.co/Griff009/Pika-H3-Flex) | image-to-video | pika-h3-flex, video-generation, license:other |
| 2026-10-02 | 99 | 3 | [`neph1/1970s_blaxploitation_movies_minimax_h3`](https://huggingface.co/neph1/1970s_blaxploitation_movies_minimax_h3) | text-to-image | text-to-image, template:diffusion-lora, license:other |
| 2026-09-02 | 98 | 46 | [`vpakarinen/insta-tiktok-aesthetics-h3-lora`](https://huggingface.co/vpakarinen/insta-tiktok-aesthetics-h3-lora) | text-to-video | minimax, h3, t2v, i2v, video-generation, video |
| 2026-11-22 | 95 | 0 | [`Simzy/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/Simzy/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, character-swap, video-editing, ref2va, comfyui, ai-toolkit |
| 2026-11-26 | 94 | 0 | [`Uhvg856/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/Uhvg856/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, character-swap, video-editing, ref2va, comfyui, ai-toolkit |
| 2026-10-14 | 93 | 1 | [`arthur-y/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/arthur-y/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, character-swap, video-editing, ref2va, comfyui, ai-toolkit |
| 2026-10-04 | 93 | 3 | [`moe-kill/H3_Larry_Battle_JOKER`](https://huggingface.co/moe-kill/H3_Larry_Battle_JOKER) |  | video-generation, combat, motion, license:other |
| 2026-10-09 | 87 | 0 | [`Amador1989/MysticMinimaxH3`](https://huggingface.co/Amador1989/MysticMinimaxH3) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-10-26 | 83 | 0 | [`Amador1989/Mysticv5H3`](https://huggingface.co/Amador1989/Mysticv5H3) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-10-20 | 80 | 0 | [`Amador1989/DeepthroatH3`](https://huggingface.co/Amador1989/DeepthroatH3) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-10-16 | 71 | 0 | [`Khan4455/MiniMax-H3-Person-Remover-LoRA`](https://huggingface.co/Khan4455/MiniMax-H3-Person-Remover-LoRA) | video-to-video | diffusion-single-file, ref2va, person-removal, video-editing, comfyui, ai-toolkit |
| 2026-11-17 | 69 | 0 | [`johndpope/dir-diffusion-h3`](https://huggingface.co/johndpope/dir-diffusion-h3) |  | dir, dmd, few-step, video-generation, research, arxiv:2610.12102 |
| 2026-09-13 | 68 | 4 | [`talos414/Paint-on-glass-LoRA`](https://huggingface.co/talos414/Paint-on-glass-LoRA) |  | video-generation, ref2va, paint-on-glass-animation |
| 2026-10-13 | 67 | 1 | [`Amador1989/PillowrideH3`](https://huggingface.co/Amador1989/PillowrideH3) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-09-07 | 64 | 0 | [`uwcc/kinetic_cuts`](https://huggingface.co/uwcc/kinetic_cuts) | text-to-video | video, ai-toolkit, audio |
| 2026-11-18 | 62 | 5 | [`chenkangjie1123/H3Remover`](https://huggingface.co/chenkangjie1123/H3Remover) | video-to-video | h3remover, arxiv:2611.24633, object-removal, video-inpainting, video-object-removal, video-editing |
| 2026-10-09 | 57 | 0 | [`Amador1989/AIOSexMinimax`](https://huggingface.co/Amador1989/AIOSexMinimax) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-08-31 | 56 | 0 | [`lokitsar/RHC-H3V2`](https://huggingface.co/lokitsar/RHC-H3V2) |  | comfyui, video-generation |
| 2026-10-03 | 52 | 0 | [`gnicartweet/Caridad`](https://huggingface.co/gnicartweet/Caridad) |  | comfyui, video-generation, license:other |
| 2026-10-23 | 51 | 1 | [`stuff123456/minimaxh3gay`](https://huggingface.co/stuff123456/minimaxh3gay) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-09-12 | 47 | 0 | [`Shriramnag/Shiv-AI-Motion-Enhancer`](https://huggingface.co/Shriramnag/Shiv-AI-Motion-Enhancer) | image-to-video | template:diffusion-lora, license:apache-2.0 |
| 2026-10-11 | 47 | 1 | [`gnicartweet/J-Rogue-H3-ref2va`](https://huggingface.co/gnicartweet/J-Rogue-H3-ref2va) |  | comfyui, video-generation, license:other |
| 2026-10-09 | 43 | 1 | [`no3us/minimax-h3-refmod-pilot`](https://huggingface.co/no3us/minimax-h3-refmod-pilot) | image-to-video | comfyui, refmod, video-generation, lora-pilot, en |
| 2026-08-31 | 43 | 0 | [`rockstarengine/vflash`](https://huggingface.co/rockstarengine/vflash) | image-to-video | video-generation, experimental, vflash, license:other |
| 2026-11-26 | 42 | 0 | [`Uhvg856/MiniMax-H3-Person-Remover-LoRA`](https://huggingface.co/Uhvg856/MiniMax-H3-Person-Remover-LoRA) | video-to-video | diffusion-single-file, ref2va, person-removal, video-editing, comfyui, ai-toolkit |
| 2026-11-03 | 36 | 0 | [`Fluid-Motion-AI/pika-h3-flex-weights`](https://huggingface.co/Fluid-Motion-AI/pika-h3-flex-weights) | image-to-video | video-generation, license:other |
| 2026-10-14 | 32 | 3 | [`yama-kiyo/MiniMax-H3-ORB360-Vertical-LoRA`](https://huggingface.co/yama-kiyo/MiniMax-H3-ORB360-Vertical-LoRA) | image-to-video | video, video-generation, ref2va, camera-control, orbit, vertical-orbit |
| 2026-11-03 | 30 | 0 | [`Poonam1234jain/Pika-H3-Flex`](https://huggingface.co/Poonam1234jain/Pika-H3-Flex) | image-to-video | video-generation, license:other |
| 2026-11-03 | 22 | 0 | [`Azam1230/Pika-H3-Flex`](https://huggingface.co/Azam1230/Pika-H3-Flex) | image-to-video | video-generation, license:other |
| 2026-11-26 | 21 | 0 | [`Uhvg856/ReFrameVideo-LoRA`](https://huggingface.co/Uhvg856/ReFrameVideo-LoRA) | video-to-video | video-editing, video-inpainting, comfyui, reframe, reframevideo, license:other |
| 2026-11-04 | 19 | 0 | [`zalastra/Pika-H3-Flex`](https://huggingface.co/zalastra/Pika-H3-Flex) | image-to-video | video-generation, license:other |
| 2026-11-06 | 17 | 0 | [`Star1123/Pika-H3-Flex`](https://huggingface.co/Star1123/Pika-H3-Flex) | image-to-video | video-generation, license:other |
| 2026-09-28 | 15 | 0 | [`muhammad-taqi512/SLORA-MAX`](https://huggingface.co/muhammad-taqi512/SLORA-MAX) | text-to-video | video-generation, minimax, iamge-to-video, max, slora, sloramax |
| 2026-11-02 | 15 | 0 | [`taurusduan/Pika-H3-Flex`](https://huggingface.co/taurusduan/Pika-H3-Flex) | image-to-video | video-generation, license:other |
| 2026-09-19 | 13 | 2 | [`TechnoBaptist/asmr-trigger-audio-h3-lora`](https://huggingface.co/TechnoBaptist/asmr-trigger-audio-h3-lora) | text-to-video | minimax, h3, t2v, i2v, video-generation, video |
| 2026-09-08 | 11 | 0 | [`concil859856/natural-face-speech-h3-lora`](https://huggingface.co/concil859856/natural-face-speech-h3-lora) | text-to-video | minimax, h3, t2v, i2v, video-generation, video |
| 2026-10-29 | 10 | 0 | [`OxBee/Pika-H3-Flex`](https://huggingface.co/OxBee/Pika-H3-Flex) | image-to-video | video-generation, license:other |
| 2026-10-30 | 6 | 0 | [`Stankyspence1/360`](https://huggingface.co/Stankyspence1/360) | image-text-to-video | first-last-frame, flf2v, camera-control, orbit, 360, 3d-consistency |
| 2026-11-10 | 3 | 0 | [`Jinsong-Zhou/MiniMax-H3-Postrain`](https://huggingface.co/Jinsong-Zhou/MiniMax-H3-Postrain) |  | video-generation, audio-video, causal, license:other |
| 2026-11-28 | 2 | 1 | [`Sapiensinteticos/Friends-POV-H3-LoRA`](https://huggingface.co/Sapiensinteticos/Friends-POV-H3-LoRA) | text-to-video | sint-fyi, concept, realistic, amateur, video, smartphone |
| 2026-11-28 | 2 | 1 | [`Sapiensinteticos/Smart-Glasses-POV-H3-LoRA`](https://huggingface.co/Sapiensinteticos/Smart-Glasses-POV-H3-LoRA) | text-to-video | sint-fyi, concept, pov, realistic, amateur, video |
| 2026-11-29 | 2 | 0 | [`andrewbobrov38/Viggle-Remake`](https://huggingface.co/andrewbobrov38/Viggle-Remake) | video-to-video | gguf, video-editing, character-replacement, license:other |
| 2026-10-11 | 2 | 0 | [`rahodan/kikatrin_H3_lora`](https://huggingface.co/rahodan/kikatrin_H3_lora) |  | license:other |
| 2026-10-12 | 2 | 0 | [`rahodan/kikatrin_h3_lora_REF3V`](https://huggingface.co/rahodan/kikatrin_h3_lora_REF3V) |  |  |
| 2026-11-26 | 1 | 3 | [`Lora-Daddy/h3-writer-hauhau`](https://huggingface.co/Lora-Daddy/h3-writer-hauhau) |  | basalt, h3-studio, comfyui |
| 2026-10-25 | 0 | 0 | [`0001hmnt/MinimaxH3_FineLoRas_Pussy_and_Anus_preview`](https://huggingface.co/0001hmnt/MinimaxH3_FineLoRas_Pussy_and_Anus_preview) |  | not-for-all-audiences |
| 2026-10-25 | 0 | 0 | [`0001hmnt/MinimaxH3_LoRa_Icy_Twerk_Pro_MAX`](https://huggingface.co/0001hmnt/MinimaxH3_LoRa_Icy_Twerk_Pro_MAX) |  |  |
| 2026-09-04 | 0 | 28 | [`Alex995647/loras-minimax-h3`](https://huggingface.co/Alex995647/loras-minimax-h3) |  | video, mirror |
| 2026-11-24 | 0 | 55 | [`Alissonerdx/Qwen3.5-9B-Minimax-H3`](https://huggingface.co/Alissonerdx/Qwen3.5-9B-Minimax-H3) | text-to-video | comfyui, qwen3.5, text-encoder, projection, en, license:apache-2.0 |
| 2026-10-04 | 0 | 3 | [`Aquinlabs/h3-avatar-aq`](https://huggingface.co/Aquinlabs/h3-avatar-aq) | image-to-video | h3, ref2va, talking-avatar, video-generation, audio-generation, license:apache-2.0 |
| 2026-11-17 | 0 | 1 | [`Astraalimies/H3_Loras`](https://huggingface.co/Astraalimies/H3_Loras) |  | license:apache-2.0 |
| 2026-09-18 | 0 | 0 | [`Boerboer/H3_LoRAs`](https://huggingface.co/Boerboer/H3_LoRAs) |  | license:apache-2.0 |
| 2026-11-26 | 0 | 0 | [`BrickMomen/bvfinish-h3-image-lora`](https://huggingface.co/BrickMomen/bvfinish-h3-image-lora) | image-to-image | image-editing, minimax-h3-image, architecture, archviz, ai-toolkit, image-to-image |
| 2026-09-19 | 0 | 0 | [`Buattensorart2/ostris_minimaxh3_loras_yy`](https://huggingface.co/Buattensorart2/ostris_minimaxh3_loras_yy) |  |  |
| 2026-09-28 | 0 | 0 | [`Cufuudsa/h3-loras`](https://huggingface.co/Cufuudsa/h3-loras) |  |  |
| 2026-11-15 | 0 | 0 | [`Donghyun1228/pi05-libero-worldagen-h3-joint-source-ttt-view-large-lora1e-5-enc3e-5-2000-20261116`](https://huggingface.co/Donghyun1228/pi05-libero-worldagen-h3-joint-source-ttt-view-large-lora1e-5-enc3e-5-2000-20261116) |  |  |
| 2026-10-28 | 0 | 6 | [`DrakenZA/Open-H3-Regenerate-2K-ComfyUI`](https://huggingface.co/DrakenZA/Open-H3-Regenerate-2K-ComfyUI) |  | comfyui, experimental |
| 2026-09-08 | 0 | 1 | [`EllipsesMark/Minimax-h3_Singularity-Lora`](https://huggingface.co/EllipsesMark/Minimax-h3_Singularity-Lora) | image-text-to-video | license:other |
| 2026-09-05 | 0 | 12 | [`EllipsesMark/minimax-h3-vr180-sbs-lora`](https://huggingface.co/EllipsesMark/minimax-h3-vr180-sbs-lora) | text-to-video | peft, video, audio, minimax, hailuo, vr180 |
| 2026-09-27 | 0 | 0 | [`Fasces/H3-LoraVault`](https://huggingface.co/Fasces/H3-LoraVault) |  |  |
| 2026-10-20 | 0 | 7 | [`Granddyser/minimax-h3-technicolor-dreams`](https://huggingface.co/Granddyser/minimax-h3-technicolor-dreams) | image-text-to-video | minimax, h3, minimax lora, minimax h3, minimax h3 lora, cinematic |
| 2026-09-01 | 0 | 124 | [`JOKER141/MiniMax-H3-General-Motion-Continuity-Repair`](https://huggingface.co/JOKER141/MiniMax-H3-General-Motion-Continuity-Repair) |  | MINIMAX, MINIMAXH3, MOTION, en, zh, license:other |
| 2026-10-07 | 0 | 2 | [`Jacob121294/h3-restore-enhance-improve-lora`](https://huggingface.co/Jacob121294/h3-restore-enhance-improve-lora) |  |  |
| 2026-09-16 | 0 | 6 | [`KennethFal/hand-drawn-lora-minimax-h3`](https://huggingface.co/KennethFal/hand-drawn-lora-minimax-h3) |  | license:other |
| 2026-10-20 | 0 | 0 | [`Louruga/MM-H3-JerkingOff-LORA`](https://huggingface.co/Louruga/MM-H3-JerkingOff-LORA) |  |  |
| 2026-11-22 | 0 | 0 | [`MEO1/minimax-h3-depth-lora`](https://huggingface.co/MEO1/minimax-h3-depth-lora) |  |  |
| 2026-11-19 | 0 | 0 | [`MiaoR1Zibing/Frieren-H3-LoRA-20261119-by-tazmannner`](https://huggingface.co/MiaoR1Zibing/Frieren-H3-LoRA-20261119-by-tazmannner) | image-to-video | comfyui, anime, audio |
| 2026-09-14 | 0 | 0 | [`NaukNauk/minimax-h3-ref2va-larry-v4-strength-0.7`](https://huggingface.co/NaukNauk/minimax-h3-ref2va-larry-v4-strength-0.7) | image-text-to-video | sglang, ref2va, reference-to-video, merged, license:other |
| 2026-09-15 | 0 | 0 | [`NaukNauk/minimax-h3-ref2va-larry-v4-strength-1.3`](https://huggingface.co/NaukNauk/minimax-h3-ref2va-larry-v4-strength-1.3) | image-text-to-video | sglang, ref2va, reference-to-video, merged, license:other |
| 2026-09-15 | 0 | 0 | [`NaukNauk/minimax-h3-ref2va-larry-v4-strength-1.7`](https://huggingface.co/NaukNauk/minimax-h3-ref2va-larry-v4-strength-1.7) | image-text-to-video | sglang, ref2va, reference-to-video, merged, license:other |
| 2026-09-06 | 0 | 9 | [`Nebsh/Snorricam_H3_LORA`](https://huggingface.co/Nebsh/Snorricam_H3_LORA) |  | lora, camera, snorricam, license:apache-2.0 |
| 2026-10-12 | 0 | 4 | [`NoiseToNova/MiniMax-H3-PDD-LoRA`](https://huggingface.co/NoiseToNova/MiniMax-H3-PDD-LoRA) | text-to-video | video-generation, distillation, comfyui, arxiv:2607.26004 |
| 2026-10-25 | 0 | 0 | [`Oushiiriru/minimax-h3-lora`](https://huggingface.co/Oushiiriru/minimax-h3-lora) |  |  |
| 2026-10-29 | 0 | 1 | [`OxBee/Open-H3-Regenerate-2K`](https://huggingface.co/OxBee/Open-H3-Regenerate-2K) | video-to-video | video-refinement, sol-engine, license:other |
| 2026-08-30 | 0 | 29 | [`Plaguekind/H3-Lora`](https://huggingface.co/Plaguekind/H3-Lora) |  | license:mit |
| 2026-10-29 | 0 | 3 | [`Rkss/Open-H3-Regenerate-2K-lora`](https://huggingface.co/Rkss/Open-H3-Regenerate-2K-lora) |  |  |
| 2026-11-26 | 0 | 2 | [`RobbinWang123/demofoundry-h3`](https://huggingface.co/RobbinWang123/demofoundry-h3) | robotics | robotics, reference-conditioned, arxiv:2611.34671, license:other |
| 2026-11-11 | 0 | 1 | [`RunningHubAI/rh-anime-to-realistic-transformation-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-anime-to-realistic-transformation-minimax-h3-lora) |  |  |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-better-human-motion-h3-lora`](https://huggingface.co/RunningHubAI/rh-better-human-motion-h3-lora) |  |  |
| 2026-10-30 | 0 | 1 | [`RunningHubAI/rh-bunny-h3-impact-response-slider-lora`](https://huggingface.co/RunningHubAI/rh-bunny-h3-impact-response-slider-lora) |  | comfyui |
| 2026-11-03 | 0 | 0 | [`RunningHubAI/rh-chroma-h3-lora.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-chroma-h3-lora.safetensors-lora) |  | comfyui |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-cinemagrade-style-h3-ep50-lora`](https://huggingface.co/RunningHubAI/rh-cinemagrade-style-h3-ep50-lora) |  | comfyui |
| 2026-11-23 | 0 | 0 | [`RunningHubAI/rh-crash-zoom-minimaxh3-v1-lora`](https://huggingface.co/RunningHubAI/rh-crash-zoom-minimaxh3-v1-lora) |  |  |
| 2026-11-14 | 0 | 0 | [`RunningHubAI/rh-crown-3d-spatial-hilt-grip-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-3d-spatial-hilt-grip-minimax-h3-lora) |  |  |
| 2026-11-14 | 0 | 0 | [`RunningHubAI/rh-crown-instagirl-tiktok-realism-minimax-h3-ig-lora`](https://huggingface.co/RunningHubAI/rh-crown-instagirl-tiktok-realism-minimax-h3-ig-lora) |  |  |
| 2026-11-24 | 0 | 0 | [`RunningHubAI/rh-crown-minimax-h3-image-lora`](https://huggingface.co/RunningHubAI/rh-crown-minimax-h3-image-lora) |  |  |
| 2026-11-24 | 0 | 0 | [`RunningHubAI/rh-crown-niji-semi-realistic-aesthetic-porcelain-skin-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-niji-semi-realistic-aesthetic-porcelain-skin-minimax-h3-lora) |  |  |
| 2026-11-14 | 0 | 0 | [`RunningHubAI/rh-crown-perfect-5-finger-hands-eyes-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-perfect-5-finger-hands-eyes-minimax-h3-lora) |  |  |
| 2026-11-26 | 0 | 0 | [`RunningHubAI/rh-crown-true-first-person-subjective-pov-interactive-gaze-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-true-first-person-subjective-pov-interactive-gaze-minimax-h3-lora) |  |  |
| 2026-11-18 | 0 | 0 | [`RunningHubAI/rh-crown-vfx-high-speed-combat-boost-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-vfx-high-speed-combat-boost-minimax-h3-lora) |  | comfyui |
| 2026-11-20 | 0 | 0 | [`RunningHubAI/rh-guoufilm-h3-lora`](https://huggingface.co/RunningHubAI/rh-guoufilm-h3-lora) |  | comfyui |
| 2026-10-21 | 0 | 0 | [`RunningHubAI/rh-h-h3-deep-motion-booster-lora`](https://huggingface.co/RunningHubAI/rh-h-h3-deep-motion-booster-lora) |  | comfyui |
| 2026-10-01 | 0 | 4 | [`RunningHubAI/rh-h3-character-swap-pro4500-lora`](https://huggingface.co/RunningHubAI/rh-h3-character-swap-pro4500-lora) |  | comfyui |
| 2026-11-18 | 0 | 0 | [`RunningHubAI/rh-h3-dance-beat-sync-slider-lora`](https://huggingface.co/RunningHubAI/rh-h3-dance-beat-sync-slider-lora) |  | comfyui |
| 2026-09-27 | 0 | 0 | [`RunningHubAI/rh-h3-faster-anime-edition-lora`](https://huggingface.co/RunningHubAI/rh-h3-faster-anime-edition-lora) |  | comfyui |
| 2026-09-23 | 0 | 0 | [`RunningHubAI/rh-h3-faster-harder-shake-harder-lora`](https://huggingface.co/RunningHubAI/rh-h3-faster-harder-shake-harder-lora) |  | comfyui |
| 2026-10-13 | 0 | 0 | [`RunningHubAI/rh-h3-fight-flow-lora`](https://huggingface.co/RunningHubAI/rh-h3-fight-flow-lora) |  | comfyui |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-h3-lora`](https://huggingface.co/RunningHubAI/rh-h3-lora) |  | comfyui |
| 2026-11-20 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2084666625608912897`](https://huggingface.co/RunningHubAI/rh-h3-lora-2084666625608912897) |  | comfyui |
| 2026-09-25 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2089619072047755266`](https://huggingface.co/RunningHubAI/rh-h3-lora-2089619072047755266) |  | comfyui |
| 2026-09-25 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2092624415427637249`](https://huggingface.co/RunningHubAI/rh-h3-lora-2092624415427637249) |  | comfyui |
| 2026-10-12 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2094621595720863746`](https://huggingface.co/RunningHubAI/rh-h3-lora-2094621595720863746) |  | comfyui |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2094698208413274113`](https://huggingface.co/RunningHubAI/rh-h3-lora-2094698208413274113) |  |  |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2095419813689593858`](https://huggingface.co/RunningHubAI/rh-h3-lora-2095419813689593858) |  | comfyui |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2096759144282972162`](https://huggingface.co/RunningHubAI/rh-h3-lora-2096759144282972162) |  | comfyui |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2096893143815094273`](https://huggingface.co/RunningHubAI/rh-h3-lora-2096893143815094273) |  |  |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2097123433183518722`](https://huggingface.co/RunningHubAI/rh-h3-lora-2097123433183518722) |  | comfyui |
| 2026-11-19 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2097326447384285185`](https://huggingface.co/RunningHubAI/rh-h3-lora-2097326447384285185) |  | comfyui |
| 2026-11-26 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2097491649567207426`](https://huggingface.co/RunningHubAI/rh-h3-lora-2097491649567207426) |  |  |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2097509723998736385`](https://huggingface.co/RunningHubAI/rh-h3-lora-2097509723998736385) |  | comfyui |
| 2026-10-17 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2097522792379047937`](https://huggingface.co/RunningHubAI/rh-h3-lora-2097522792379047937) |  | comfyui |
| 2026-11-22 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2123770786314407938`](https://huggingface.co/RunningHubAI/rh-h3-lora-2123770786314407938) |  |  |
| 2026-11-18 | 0 | 0 | [`RunningHubAI/rh-h3-lora-dance-lora`](https://huggingface.co/RunningHubAI/rh-h3-lora-dance-lora) |  | comfyui |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-h3-lora-h3-ending-reaction-booster-lora`](https://huggingface.co/RunningHubAI/rh-h3-lora-h3-ending-reaction-booster-lora) |  | comfyui |
| 2026-10-17 | 0 | 0 | [`RunningHubAI/rh-h3-missionary.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-h3-missionary.safetensors-lora) |  | comfyui |
| 2026-09-25 | 0 | 15 | [`RunningHubAI/rh-h3-speed-slider-1.1-lora`](https://huggingface.co/RunningHubAI/rh-h3-speed-slider-1.1-lora) |  | comfyui |
| 2026-11-06 | 0 | 0 | [`RunningHubAI/rh-h3-speed-slider-lora`](https://huggingface.co/RunningHubAI/rh-h3-speed-slider-lora) |  | comfyui |
| 2026-09-28 | 0 | 0 | [`RunningHubAI/rh-h3realismolora-lora`](https://huggingface.co/RunningHubAI/rh-h3realismolora-lora) |  | comfyui |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-kissing-together-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-kissing-together-minimax-h3-lora) |  | comfyui |
| 2026-11-13 | 0 | 0 | [`RunningHubAI/rh-kook-minimax-h3-image-lora`](https://huggingface.co/RunningHubAI/rh-kook-minimax-h3-image-lora) |  |  |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-lora-h3-lora`](https://huggingface.co/RunningHubAI/rh-lora-h3-lora) |  | comfyui |
| 2026-10-28 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-combat-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-combat-lora) |  | comfyui |
| 2026-10-02 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-digicam-realism-improve-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-digicam-realism-improve-lora) |  | comfyui |
| 2026-10-17 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-facial-realism-closeup-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-facial-realism-closeup-lora) |  | comfyui |
| 2026-09-21 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-five-view-512-s1500.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-five-view-512-s1500.safetensors-lora) |  | comfyui |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-five-view-512-s400-instruct.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-five-view-512-s400-instruct.safetensors-lora) |  | comfyui |
| 2026-11-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-image-123-1500-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-image-123-1500-lora) |  |  |
| 2026-11-28 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-image-123-2250-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-image-123-2250-lora) |  |  |
| 2026-11-16 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-image-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-image-lora) |  |  |
| 2026-11-27 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-imagelora-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-imagelora-lora) |  |  |
| 2026-09-27 | 0 | 4 | [`RunningHubAI/rh-minimax-h3-lms-v1.0-r64-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lms-v1.0-r64-lora) |  | comfyui |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-lms-v1.0-r64.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lms-v1.0-r64.safetensors-lora) |  | comfyui |
| 2026-09-30 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lora) |  | comfyui |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-lora-2087102316443947010`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lora-2087102316443947010) |  | comfyui |
| 2026-11-27 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-lora-2090958230839570433`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lora-2090958230839570433) |  |  |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-lora-2097938247459631105`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lora-2097938247459631105) |  |  |
| 2026-11-04 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-open-regenerate-2k-refiner-rank-384-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-open-regenerate-2k-refiner-rank-384-bf16.safetensors-lora) |  | comfyui |
| 2026-11-20 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-pdmd-2nfe-comfyui.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-pdmd-2nfe-comfyui.safetensors-lora) |  | comfyui |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-realism-people-t2v-i2v-r2v-b-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-realism-people-t2v-i2v-r2v-b-lora) |  | comfyui |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-singularity-64-fro95-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-singularity-64-fro95-lora) |  | comfyui |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-singularity-v2-lora-avg-rank-351-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-singularity-v2-lora-avg-rank-351-bf16.safetensors-lora) |  | comfyui |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-third-person-view.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-third-person-view.safetensors-lora) |  | comfyui |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-minimax-h3ai-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3ai-lora) |  |  |
| 2026-10-15 | 0 | 0 | [`RunningHubAI/rh-minimax-h3ailora-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3ailora-lora) |  | comfyui |
| 2026-09-25 | 0 | 0 | [`RunningHubAI/rh-minimax-h3v0.1-feihouremix-v0.6-compat-v001.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3v0.1-feihouremix-v0.6-compat-v001.safetensors-lora) |  | comfyui |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-minimaxh3-cg-lora`](https://huggingface.co/RunningHubAI/rh-minimaxh3-cg-lora) |  |  |
| 2026-10-19 | 0 | 0 | [`RunningHubAI/rh-minimaxh3-lora`](https://huggingface.co/RunningHubAI/rh-minimaxh3-lora) |  | comfyui |
| 2026-10-10 | 0 | 0 | [`RunningHubAI/rh-minmax-h3-2d-lora`](https://huggingface.co/RunningHubAI/rh-minmax-h3-2d-lora) |  | comfyui |
| 2026-11-17 | 0 | 0 | [`RunningHubAI/rh-oldx-minimaxh3image-lora`](https://huggingface.co/RunningHubAI/rh-oldx-minimaxh3image-lora) |  |  |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-open-h3-regenerate-2k-lora.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-open-h3-regenerate-2k-lora.safetensors-lora) |  | comfyui |
| 2026-10-08 | 0 | 0 | [`RunningHubAI/rh-ss-faceswap-minimax-h3-ref2va-lora`](https://huggingface.co/RunningHubAI/rh-ss-faceswap-minimax-h3-ref2va-lora) |  | comfyui |
| 2026-11-07 | 0 | 0 | [`RunningHubAI/rh-tenstripminimax-h3-singularity-lora`](https://huggingface.co/RunningHubAI/rh-tenstripminimax-h3-singularity-lora) |  | comfyui |
| 2026-11-10 | 0 | 4 | [`ShootTheSound/Fizgig-MiniMax-H3-Image-Training-Adapter`](https://huggingface.co/ShootTheSound/Fizgig-MiniMax-H3-Image-Training-Adapter) |  | training-adapter, license:other |
| 2026-09-26 | 0 | 3 | [`SicariusSicariiStuff/Minimax_H3_LoRAs`](https://huggingface.co/SicariusSicariiStuff/Minimax_H3_LoRAs) | text-to-video | en, license:other |
| 2026-11-13 | 0 | 0 | [`SimpleTuner/minimax-h3-image-domokun-2048-4096`](https://huggingface.co/SimpleTuner/minimax-h3-image-domokun-2048-4096) |  | simpletuner, comfyui, minimax-h3-image, license:other |
| 2026-11-13 | 0 | 0 | [`SimpleTuner/minimax-h3-image-domokun-4096`](https://huggingface.co/SimpleTuner/minimax-h3-image-domokun-4096) |  | simpletuner, comfyui, minimax-h3-image, license:other |
| 2026-09-22 | 0 | 0 | [`Teddooo/Minimaxh3loras`](https://huggingface.co/Teddooo/Minimaxh3loras) |  |  |
| 2026-09-08 | 0 | 30 | [`TenStrip/Minimax-h3_Singularity-Lora`](https://huggingface.co/TenStrip/Minimax-h3_Singularity-Lora) | image-text-to-video | license:other |
| 2026-11-01 | 0 | 0 | [`Vader66/minimax-h3-character-lora-repaired`](https://huggingface.co/Vader66/minimax-h3-character-lora-repaired) |  |  |
| 2026-11-01 | 0 | 0 | [`Vader66/minimax-h3-character-lora-v2`](https://huggingface.co/Vader66/minimax-h3-character-lora-v2) |  |  |
| 2026-09-14 | 0 | 129 | [`Viggle/Meridian`](https://huggingface.co/Viggle/Meridian) | video-to-video | novel-view-synthesis, camera-control, re-camera, license:other |
| 2026-10-18 | 0 | 0 | [`WinterCCCCC/directorai-ref2va-lora`](https://huggingface.co/WinterCCCCC/directorai-ref2va-lora) |  | peft, ref2va, video, audio |
| 2026-11-01 | 0 | 0 | [`addlabsviral/minimax-h3-flashgen-fused`](https://huggingface.co/addlabsviral/minimax-h3-flashgen-fused) | text-to-video | lora-merged, distillation |
| 2026-10-02 | 0 | 18 | [`adf99/H3_Ref2V_Anime_Slider_v1`](https://huggingface.co/adf99/H3_Ref2V_Anime_Slider_v1) |  |  |
| 2026-10-05 | 0 | 10 | [`akhaliq/MiniMax-H3-Anime-2D-Style-LoRA`](https://huggingface.co/akhaliq/MiniMax-H3-Anime-2D-Style-LoRA) | text-to-video | ai-toolkit, style, anime, 2d, cel-shading, comfyui |
| 2026-10-05 | 0 | 1 | [`akhaliq/MiniMax-H3-Claymation-Style-LoRA`](https://huggingface.co/akhaliq/MiniMax-H3-Claymation-Style-LoRA) | text-to-video | ai-toolkit, style, claymation, stop-motion, comfyui, license:other |
| 2026-10-14 | 0 | 1 | [`akhaliq/Minimax-H3-ref2v_Real_2_Anime`](https://huggingface.co/akhaliq/Minimax-H3-ref2v_Real_2_Anime) | video-to-video | ai-toolkit, ref2v, anime, style-transfer, video-editing, comfyui |
| 2026-11-29 | 0 | 0 | [`annahahn/jjstylenew-minimax-h3-image`](https://huggingface.co/annahahn/jjstylenew-minimax-h3-image) | text-to-image | text-to-image, license:other |
| 2026-11-29 | 0 | 0 | [`annahahn/kjjy-style-minimax-h3-image`](https://huggingface.co/annahahn/kjjy-style-minimax-h3-image) |  |  |
| 2026-09-26 | 0 | 0 | [`azjkjkkjdkjsd/h3zero-loras`](https://huggingface.co/azjkjkkjdkjsd/h3zero-loras) |  |  |
| 2026-11-20 | 0 | 1 | [`binghe-sjtu/GameWM`](https://huggingface.co/binghe-sjtu/GameWM) | image-to-video | world-model, video-generation, game, proxy-conditioned, arxiv:2611.19247, license:other |
| 2026-09-10 | 0 | 29 | [`circlestone-labs/MiniMax-H3-Image-Training-Adapter`](https://huggingface.co/circlestone-labs/MiniMax-H3-Image-Training-Adapter) |  | license:other |
| 2026-09-25 | 0 | 0 | [`elliotcareydev/minimax-h3-loras`](https://huggingface.co/elliotcareydev/minimax-h3-loras) |  |  |
| 2026-09-11 | 0 | 2 | [`gg64537334/MiniMax-H3-Whip-LoRA`](https://huggingface.co/gg64537334/MiniMax-H3-Whip-LoRA) |  | license:other |
| 2026-09-26 | 0 | 0 | [`gregt/fincher35look-h3-lora`](https://huggingface.co/gregt/fincher35look-h3-lora) |  |  |
| 2026-11-27 | 0 | 0 | [`gushiqiao/h3_loras`](https://huggingface.co/gushiqiao/h3_loras) |  |  |
| 2026-10-17 | 0 | 3 | [`hakandinar/MiniMax-H3-LoRA-LineartAnime`](https://huggingface.co/hakandinar/MiniMax-H3-LoRA-LineartAnime) |  | license:apache-2.0 |
| 2026-09-30 | 0 | 0 | [`hyouzansuke/H3-Loras`](https://huggingface.co/hyouzansuke/H3-Loras) |  |  |
| 2026-11-12 | 0 | 8 | [`johndpope/MiniMax-H3-MPEG-Diffusion`](https://huggingface.co/johndpope/MiniMax-H3-MPEG-Diffusion) |  | mpeg-diffusion, mixed-resolution, video-generation, research, arxiv:2611.12069, license:other |
| 2026-09-29 | 0 | 0 | [`kaibara/MiniMax_H3_lora`](https://huggingface.co/kaibara/MiniMax_H3_lora) |  |  |
| 2026-09-03 | 0 | 0 | [`kakkkarotto/H3_loras`](https://huggingface.co/kakkkarotto/H3_loras) |  |  |
| 2026-11-25 | 0 | 7 | [`klassas/h3-image-loras`](https://huggingface.co/klassas/h3-image-loras) |  |  |
| 2026-11-26 | 0 | 0 | [`klassas/minimax-h3-loras`](https://huggingface.co/klassas/minimax-h3-loras) |  |  |
| 2026-11-13 | 0 | 0 | [`lawrshen/h3-dmd-side-lora-checkpoints`](https://huggingface.co/lawrshen/h3-dmd-side-lora-checkpoints) |  | pytorch, dmd |
| 2026-10-12 | 0 | 0 | [`lee238/MVWM-weights`](https://huggingface.co/lee238/MVWM-weights) |  | video-generation, world-model, multi-view, license:other |
| 2026-11-04 | 0 | 0 | [`liamliu83/h3-omni-loras`](https://huggingface.co/liamliu83/h3-omni-loras) |  |  |
| 2026-09-16 | 0 | 1 | [`musafa901/Minimax_H3-Age_Slider`](https://huggingface.co/musafa901/Minimax_H3-Age_Slider) |  | license:apache-2.0 |
| 2026-10-20 | 0 | 7 | [`nynxz/MiniMax-H3-PTD-LoRAs`](https://huggingface.co/nynxz/MiniMax-H3-PTD-LoRAs) | text-to-video | comfyui, video-generation, audio-generation, distillation, few-step, arxiv:2610.11498 |
| 2026-10-31 | 0 | 1 | [`pastdc/MiniMax-H3-PTD-LoRAs`](https://huggingface.co/pastdc/MiniMax-H3-PTD-LoRAs) | text-to-video | comfyui, video-generation, audio-generation, distillation, few-step, arxiv:2610.11498 |
| 2026-09-25 | 0 | 0 | [`piefke123/h3loras`](https://huggingface.co/piefke123/h3loras) |  |  |
| 2026-11-20 | 0 | 0 | [`purvansh01/safetypulse-h3-lora-alpaca`](https://huggingface.co/purvansh01/safetypulse-h3-lora-alpaca) | text-generation | peft, ai-safety, safety-drift, fine-tuning, research, safetypulse |
| 2026-09-29 | 0 | 25 | [`rehan-fal/minimax-h3-360-equirect-lora`](https://huggingface.co/rehan-fal/minimax-h3-360-equirect-lora) | text-to-video | peft, video, audio, minimax, 360, 360-video |
| 2026-09-03 | 0 | 47 | [`rehan-fal/minimax-h3-vr180-sbs-lora`](https://huggingface.co/rehan-fal/minimax-h3-vr180-sbs-lora) | text-to-video | peft, video, audio, minimax, hailuo, vr180 |
| 2026-08-30 | 0 | 0 | [`russgilbert/providence-bose-h3-lora`](https://huggingface.co/russgilbert/providence-bose-h3-lora) |  |  |
| 2026-08-30 | 0 | 0 | [`russgilbert/providence-hala-h3-lora`](https://huggingface.co/russgilbert/providence-hala-h3-lora) |  |  |
| 2026-08-30 | 0 | 0 | [`russgilbert/providence-kaminski-h3-lora`](https://huggingface.co/russgilbert/providence-kaminski-h3-lora) |  |  |
| 2026-08-30 | 0 | 0 | [`russgilbert/providence-paran-h3-lora`](https://huggingface.co/russgilbert/providence-paran-h3-lora) |  |  |
| 2026-08-30 | 0 | 0 | [`russgilbert/providence-rivera-h3-lora`](https://huggingface.co/russgilbert/providence-rivera-h3-lora) |  |  |
| 2026-08-30 | 0 | 0 | [`russgilbert/providence-taddeo-h3-lora`](https://huggingface.co/russgilbert/providence-taddeo-h3-lora) |  |  |
| 2026-08-30 | 0 | 0 | [`russgilbert/providence-torin-h3-lora`](https://huggingface.co/russgilbert/providence-torin-h3-lora) |  |  |
| 2026-09-23 | 0 | 1 | [`rvhfxb/minimax-h3-vnloras`](https://huggingface.co/rvhfxb/minimax-h3-vnloras) |  |  |
| 2026-10-10 | 0 | 2 | [`scrya-com/MiniMax-H3-LoT`](https://huggingface.co/scrya-com/MiniMax-H3-LoT) |  | level-of-token, video-generation, research, arxiv:2610.05816, license:other |
| 2026-10-10 | 0 | 2 | [`scrya-com/MiniMax-H3-LoT`](https://huggingface.co/scrya-com/MiniMax-H3-LoT) |  | level-of-token, video-generation, research, arxiv:2610.05816, license:other |
| 2026-09-04 | 0 | 33 | [`shamanic/minimax-h3-equi360-lora`](https://huggingface.co/shamanic/minimax-h3-equi360-lora) | text-to-video | peft, video, audio, minimax, hailuo, vr |
| 2026-10-15 | 0 | 0 | [`sheben11/TaoMate-H3-FL2VA-ComfyUI`](https://huggingface.co/sheben11/TaoMate-H3-FL2VA-ComfyUI) | image-to-video | image2video, first-last-frame-to-audio-video, comfyui, bf16, turbo-lora, audio-video |
| 2026-11-12 | 0 | 2 | [`shuitufengchen/songyuan-ink-lora`](https://huggingface.co/shuitufengchen/songyuan-ink-lora) | text-to-image | musubi-tuner, text-to-image, chinese-painting, shanshui, ink-wash, landscape |
| 2026-08-31 | 0 | 0 | [`sintecs/minimax_h3_loras`](https://huggingface.co/sintecs/minimax_h3_loras) |  |  |
| 2026-11-09 | 0 | 26 | [`slmonker/Open-H3-Regenerate-2K-IC-ComfyUI`](https://huggingface.co/slmonker/Open-H3-Regenerate-2K-IC-ComfyUI) | video-to-video | comfyui, video-super-resolution, video-refinement, open-h3, license:other |
| 2026-11-03 | 0 | 5 | [`slmonker/TaoMate-HD-preview-comfy`](https://huggingface.co/slmonker/TaoMate-HD-preview-comfy) | text-to-video | comfyui, taomate, reference-to-video, license:other |
| 2026-10-10 | 0 | 1 | [`stale2000/LevelOfToken`](https://huggingface.co/stale2000/LevelOfToken) |  | level-of-token, video-generation, research, license:other |
| 2026-11-07 | 0 | 0 | [`taurusduan/MiniMax-H3-General-Motion-Continuity-Repair`](https://huggingface.co/taurusduan/MiniMax-H3-General-Motion-Continuity-Repair) |  | MINIMAX, MINIMAXH3, MOTION, en, zh, license:other |
| 2026-11-07 | 0 | 0 | [`taurusduan/rh-h3-speed-slider-1.1-lora`](https://huggingface.co/taurusduan/rh-h3-speed-slider-1.1-lora) |  | comfyui |
| 2026-11-21 | 0 | 1 | [`tazmannner/Dispatch-H3-LoRA`](https://huggingface.co/tazmannner/Dispatch-H3-LoRA) | text-to-video | comfyui, reference-to-video, 3d-cel-shaded, comic |
| 2026-11-09 | 0 | 35 | [`tazmannner/Frieren-H3-LoRA`](https://huggingface.co/tazmannner/Frieren-H3-LoRA) | image-to-video | comfyui, anime, audio |
| 2026-10-18 | 0 | 0 | [`tm-hf-repo/animation-h3-loras`](https://huggingface.co/tm-hf-repo/animation-h3-loras) |  |  |
| 2026-10-16 | 0 | 0 | [`unequaldesire/minimax-h3-loras`](https://huggingface.co/unequaldesire/minimax-h3-loras) |  |  |
| 2026-10-17 | 0 | 0 | [`vftfnn/h3-3d-bubu-loras`](https://huggingface.co/vftfnn/h3-3d-bubu-loras) |  |  |
| 2026-10-16 | 0 | 30 | [`witcherderivia/minimax-h3-image-restyle`](https://huggingface.co/witcherderivia/minimax-h3-image-restyle) | image-to-image | image-to-image, license:apache-2.0 |
| 2026-11-28 | 0 | 0 | [`wongteE/Qwen3.5-9B-Minimax-H3`](https://huggingface.co/wongteE/Qwen3.5-9B-Minimax-H3) | text-to-video | comfyui, qwen3.5, text-encoder, projection, en, license:apache-2.0 |
| 2026-09-16 | 0 | 0 | [`xcmsubs/arnld-h3-lora`](https://huggingface.co/xcmsubs/arnld-h3-lora) |  |  |
| 2026-10-01 | 0 | 0 | [`xcmsubs/arnschwa_h3_lora2`](https://huggingface.co/xcmsubs/arnschwa_h3_lora2) |  |  |
| 2026-11-28 | 0 | 1 | [`xiaoxiaoaa/MiniMax-H3-LoRA-silk-stockings`](https://huggingface.co/xiaoxiaoaa/MiniMax-H3-LoRA-silk-stockings) | text-to-image | text-to-image, comfyui, license:other |
| 2026-09-11 | 0 | 0 | [`yichengup/MiniMax-H3-LoRAs`](https://huggingface.co/yichengup/MiniMax-H3-LoRAs) |  | license:mit |
| 2026-08-30 | 0 | 0 | [`zeruel0413/h3-loras`](https://huggingface.co/zeruel0413/h3-loras) |  |  |

### 10-Apple-MLX

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-11-19 | 1083 | 1 | [`ddalcu/MiniMax-H3-Image-MLX-Serve-4bit`](https://huggingface.co/ddalcu/MiniMax-H3-Image-MLX-Serve-4bit) | text-to-image | mlx, minimax_h3_image, mlx-serve, apple-silicon, text-to-image, image-to-image |
| 2026-11-11 | 619 | 7 | [`VisualInference/MiniMax-H3-Image-MLX-bf16`](https://huggingface.co/VisualInference/MiniMax-H3-Image-MLX-bf16) | text-to-image | mlx, minimax-h3-image-mlx, apple-silicon, mac, macos, text-to-image |
| 2026-10-22 | 487 | 0 | [`ddalcu/FastH3-Omni-MLX-Serve-8bit`](https://huggingface.co/ddalcu/FastH3-Omni-MLX-Serve-8bit) | image-text-to-video | mlx, minimax_h3, mlx-serve, license:other |
| 2026-11-12 | 472 | 0 | [`devin-lai/MiniMax-H3-Image-mlx`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx) | text-to-image | mlx, apple-silicon, macos, text-to-image, image-to-image, image-editing |
| 2026-11-12 | 434 | 1 | [`devin-lai/MiniMax-H3-Image-mlx-shared`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-shared) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-11-12 | 419 | 0 | [`devin-lai/MiniMax-H3-Image-mlx-q4`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-q4) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-11-19 | 393 | 0 | [`ddalcu/MiniMax-H3-Image-MLX-Serve-8bit`](https://huggingface.co/ddalcu/MiniMax-H3-Image-MLX-Serve-8bit) | text-to-image | mlx, minimax_h3_image, mlx-serve, apple-silicon, text-to-image, image-to-image |
| 2026-10-31 | 332 | 0 | [`blackestk/MiniMax-H3-Ref2VA-MLX-pruned-Q8`](https://huggingface.co/blackestk/MiniMax-H3-Ref2VA-MLX-pruned-Q8) | image-text-to-video | mlx, apple-silicon, ref2va, license:other |
| 2026-11-11 | 323 | 0 | [`hancheng-ai/HyperFlow-H3-Flash-REF2VA-MLX-Serve-8bit`](https://huggingface.co/hancheng-ai/HyperFlow-H3-Flash-REF2VA-MLX-Serve-8bit) | image-to-video | mlx, minimax_h3, mlx-serve, hyperflow, license:other |
| 2026-11-11 | 316 | 0 | [`hancheng-ai/HyperFlow-H3-Flash-FL2VA-MLX-Serve-8bit`](https://huggingface.co/hancheng-ai/HyperFlow-H3-Flash-FL2VA-MLX-Serve-8bit) | text-to-video | mlx, minimax_h3, mlx-serve, hyperflow, license:other |
| 2026-10-31 | 285 | 0 | [`blackestk/MiniMax-H3-Ref2VA-MLX-pruned-Q4`](https://huggingface.co/blackestk/MiniMax-H3-Ref2VA-MLX-pruned-Q4) | image-text-to-video | mlx, apple-silicon, ref2va, license:other |
| 2026-11-11 | 238 | 0 | [`hancheng-ai/HyperFlow-H3-Flash-FL2VA-MLX-Serve-4bit`](https://huggingface.co/hancheng-ai/HyperFlow-H3-Flash-FL2VA-MLX-Serve-4bit) | text-to-video | mlx, minimax_h3, mlx-serve, hyperflow, license:other |
| 2026-11-11 | 234 | 0 | [`hancheng-ai/HyperFlow-H3-Flash-REF2VA-MLX-Serve-4bit`](https://huggingface.co/hancheng-ai/HyperFlow-H3-Flash-REF2VA-MLX-Serve-4bit) | image-to-video | mlx, minimax_h3, mlx-serve, hyperflow, license:other |
| 2026-11-11 | 166 | 7 | [`cguldogan/MiniMax-H3-Image-MLX-4bit`](https://huggingface.co/cguldogan/MiniMax-H3-Image-MLX-4bit) | text-to-image | mlx, minimax-h3-image-mlx, apple-silicon, text-to-image, image-editing, 4bit |
| 2026-11-11 | 147 | 1 | [`cguldogan/MiniMax-H3-Image-MLX-8bit`](https://huggingface.co/cguldogan/MiniMax-H3-Image-MLX-8bit) | text-to-image | mlx, minimax-h3-image-mlx, apple-silicon, text-to-image, image-editing, 8bit |
| 2026-10-30 | 120 | 3 | [`Mrbizarro/Pika-H3-Flex-MLX`](https://huggingface.co/Mrbizarro/Pika-H3-Flex-MLX) | image-to-video | mlx, pika_h3_flex_fl2va_mlx, apple-silicon, mac, video-generation, audio-generation |
| 2026-11-12 | 101 | 1 | [`devin-lai/MiniMax-H3-Image-mlx-packed12`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-packed12) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-11-12 | 94 | 0 | [`devin-lai/MiniMax-H3-Image-mlx-q8`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-q8) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-11-12 | 75 | 0 | [`devin-lai/MiniMax-H3-Image-mlx-bf16`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-bf16) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-11-12 | 65 | 0 | [`devin-lai/MiniMax-H3-Image-mlx-examples`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-examples) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-10-05 | 27 | 1 | [`Avdpro/H3-Portrait-Refiner-MLX`](https://huggingface.co/Avdpro/H3-Portrait-Refiner-MLX) | video-to-video | mlx, h3-portrait-refiner-mlx, license:other |
| 2026-10-09 | 12 | 0 | [`Avdpro/Meridian-H3-8bit-MLX`](https://huggingface.co/Avdpro/Meridian-H3-8bit-MLX) |  | minimax_h3 |
| 2026-09-09 | 7 | 1 | [`Vayden/Qwen3-VL-32B-H3-MLX-q8-vision-paged`](https://huggingface.co/Vayden/Qwen3-VL-32B-H3-MLX-q8-vision-paged) |  | mlx, minimax_h3, comfyui, qwen3-vl, quantized, license:other |
| 2026-09-09 | 1 | 0 | [`Vayden/MiniMax-H3-Ref2VA-MLX-q8-extended-paged`](https://huggingface.co/Vayden/MiniMax-H3-Ref2VA-MLX-q8-extended-paged) |  | mlx, comfyui, quantized, license:other |
| 2026-11-01 | 0 | 1 | [`Disrupt-linus/FastH3-Omni-MLX-INT4`](https://huggingface.co/Disrupt-linus/FastH3-Omni-MLX-INT4) | text-to-video | mlx, apple-silicon, video-generation, audio-generation, fasth3-omni, int4 |
| 2026-10-21 | 0 | 4 | [`FastVideo/FastH3-Omni-MLX`](https://huggingface.co/FastVideo/FastH3-Omni-MLX) |  | mlx, apple-silicon, fastvideo, fasth3-omni, benchmark, license:other |
| 2026-10-05 | 0 | 2 | [`FastVideo/FastVideo-FastH3-Trim-8-Step-MLX-INT6`](https://huggingface.co/FastVideo/FastVideo-FastH3-Trim-8-Step-MLX-INT6) |  | fastvideo, license:other |
| 2026-11-28 | 0 | 0 | [`Joyboyreturns/MiniMax-H3-Image-MLX-w8a8`](https://huggingface.co/Joyboyreturns/MiniMax-H3-Image-MLX-w8a8) | text-to-image | minimax-h3-image-mlx, mlx, apple-silicon, metal, w8a8, convrot |
| 2026-11-11 | 0 | 0 | [`Mrbizarro/MiniMax-H3-Image-MLX-8bit`](https://huggingface.co/Mrbizarro/MiniMax-H3-Image-MLX-8bit) | text-to-image | mlx, apple-silicon, mac, macos, local, offline |
| 2026-11-27 | 0 | 0 | [`SarthakRawool/MiniMax-H3-Image-MLX-8bit-LowMem`](https://huggingface.co/SarthakRawool/MiniMax-H3-Image-MLX-8bit-LowMem) | text-to-image | mlx, apple-silicon, text-to-image, minimax-h3-image, shuttrr, license:other |
| 2026-11-11 | 0 | 0 | [`Sawfwair/MiniMax-H3-Image-MLX-8bit`](https://huggingface.co/Sawfwair/MiniMax-H3-Image-MLX-8bit) | text-to-image | mlx, affine-q8, image-editing, text-to-image, license:other |
| 2026-11-14 | 0 | 0 | [`SceneWorks/minimax-h3-image-mlx`](https://huggingface.co/SceneWorks/minimax-h3-image-mlx) | text-to-image | minimax-h3-image, text-to-image, image-editing, mlx, candle, quantized |
| 2026-10-10 | 0 | 0 | [`Shiftedx/minimax-h3-mlx-attention16-mlp8-stream2`](https://huggingface.co/Shiftedx/minimax-h3-mlx-attention16-mlp8-stream2) | text-to-video | mlx, apple-silicon, block-streaming, comfyui, license:other |
| 2026-10-10 | 0 | 0 | [`Shiftedx/minimax-h3-mlx-bf16-stream2`](https://huggingface.co/Shiftedx/minimax-h3-mlx-bf16-stream2) | text-to-video | mlx, apple-silicon, block-streaming, comfyui, license:other |
| 2026-10-10 | 0 | 0 | [`Shiftedx/minimax-h3-mlx-core4-stream2`](https://huggingface.co/Shiftedx/minimax-h3-mlx-core4-stream2) | text-to-video | mlx, apple-silicon, block-streaming, comfyui, license:other |
| 2026-11-11 | 0 | 1 | [`anionex/h3-image-mlx`](https://huggingface.co/anionex/h3-image-mlx) | text-to-image | mlx, apple-silicon, h3-image, image-editing, text-to-image, en |
| 2026-11-29 | 0 | 0 | [`emee-ai/h3-image-mlx`](https://huggingface.co/emee-ai/h3-image-mlx) | text-to-image | mlx, apple-silicon, text-to-image, image-editing, comfyui, diffusion-single-file |
| 2026-10-09 | 0 | 0 | [`joshuaswarren/MiniMax-H3-int8-omarchy`](https://huggingface.co/joshuaswarren/MiniMax-H3-int8-omarchy) |  | mlx, video-generation, apple-silicon, linux, vulkan, int8 |
| 2026-11-20 | 0 | 0 | [`moonbox-dev/MiniMax-H3-Image-MLX`](https://huggingface.co/moonbox-dev/MiniMax-H3-Image-MLX) | text-to-image | mlx, moonbox, minimax-h3-image, text-to-image, diffusion-single-file, license:other |
| 2026-11-12 | 0 | 0 | [`moonbox-dev/hyperflow-h3-flash-MLX`](https://huggingface.co/moonbox-dev/hyperflow-h3-flash-MLX) | text-to-video | mlx, moonbox, hyperflow, video-generation, audio-generation, license:other |
| 2026-08-31 | 0 | 0 | [`shadow/mmh3turbo-bundles`](https://huggingface.co/shadow/mmh3turbo-bundles) | text-to-video | mlx, apple-silicon, minimax, license:mit |
| 2026-11-22 | 0 | 0 | [`vanch007/pi-H3-MLX`](https://huggingface.co/vanch007/pi-H3-MLX) | image-text-to-video | mlx, apple-silicon, pi-h3, license:other |
| 2026-09-09 | 0 | 0 | [`yvankob/minimax-h3-base-8bit-mlx-by-appautomaton`](https://huggingface.co/yvankob/minimax-h3-base-8bit-mlx-by-appautomaton) | text-to-video | mlx, apple-silicon, minimax, quantized, en, license:other |
| 2026-11-12 | 0 | 1 | [`zimageapp/MiniMax-H3-Image-MLX-Q4`](https://huggingface.co/zimageapp/MiniMax-H3-Image-MLX-Q4) | text-to-image | mlx, image-generation, image-editing, quantized, 4-bit, apple-silicon |

### 11-组件-VAE-TE-提示器

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-29 | 57985 | 96 | [`lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA`](https://huggingface.co/lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA) |  | qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-09-30 | 43107 | 125 | [`speach1sdef178/MiniMax-H3-X2-Detail-VAE`](https://huggingface.co/speach1sdef178/MiniMax-H3-X2-Detail-VAE) | image-to-video | minimax, comfyui, vae, video-vae, video-generation, x2-upscaling |
| 2026-09-25 | 41117 | 1 | [`ZawShiShawn/Gestura-MiniMax-H3-VAE-LiteRT`](https://huggingface.co/ZawShiShawn/Gestura-MiniMax-H3-VAE-LiteRT) | image-to-video | litert, tflite, android, video, quantized, vae |
| 2026-09-18 | 33651 | 6 | [`t8star/Taeh3-Comfy`](https://huggingface.co/t8star/Taeh3-Comfy) |  | comfyui, taeh3, vae, preview, zh, en |
| 2026-10-29 | 14205 | 3 | [`lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA`](https://huggingface.co/lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA) |  | qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-11-13 | 11741 | 5 | [`Merserk/MiniMax-H3-Image-Text-Encoder-INT4-ConvRot`](https://huggingface.co/Merserk/MiniMax-H3-Image-Text-Encoder-INT4-ConvRot) | text-to-image | comfyui, minimax-h3-image, text-encoder, qwen3-vl, qwen3.5, quantized |
| 2026-10-16 | 10048 | 16 | [`Efficient-Large-Model/Sol-H3-VAE`](https://huggingface.co/Efficient-Large-Model/Sol-H3-VAE) |  | vae, video |
| 2026-10-29 | 8432 | 14 | [`lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA`](https://huggingface.co/lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA) |  | qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-11-25 | 6814 | 92 | [`ostris/ostris_h3_image_vae`](https://huggingface.co/ostris/ostris_h3_image_vae) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-10-19 | 6645 | 2 | [`intel-ai/MiniMax-H3-MXFP8-DiT-MXFP4-TE-AutoRound`](https://huggingface.co/intel-ai/MiniMax-H3-MXFP8-DiT-MXFP4-TE-AutoRound) | text-to-video | mixed-precision, mxfp8, mxfp4, fp8, fp4, quantized |
| 2026-10-29 | 4131 | 6 | [`lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA`](https://huggingface.co/lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA) |  | qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-09-07 | 3083 | 2 | [`PuppetVision/qwen3vl-32b-minimax-h3-amd-rocm-optimized-comfy-triton`](https://huggingface.co/PuppetVision/qwen3vl-32b-minimax-h3-amd-rocm-optimized-comfy-triton) |  | comfyui, qwen3-vl, text-encoder, amd, rocm, rocm7 |
| 2026-10-09 | 2979 | 9 | [`FastVideo/FastH3-NVFP4-VAE-Decoder`](https://huggingface.co/FastVideo/FastH3-NVFP4-VAE-Decoder) |  | video, vae, decoder, nvfp4, fp4, blackwell |
| 2026-10-10 | 819 | 40 | [`lightx2v/LightVAE`](https://huggingface.co/lightx2v/LightVAE) | other | wan2.2, video-vae, video-generation, distillation, comfyui, wan2.1 |
| 2026-09-28 | 775 | 0 | [`mcbibi/Minimax_h3_latent_Upscaler`](https://huggingface.co/mcbibi/Minimax_h3_latent_Upscaler) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-11-22 | 764 | 0 | [`LeViAtHaN2K/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic`](https://huggingface.co/LeViAtHaN2K/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic) |  | gguf, qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt |
| 2026-09-29 | 634 | 0 | [`zhangccccc/Minimax_h3_latent_Upscaler`](https://huggingface.co/zhangccccc/Minimax_h3_latent_Upscaler) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-09-02 | 541 | 44 | [`Asirus/Minimax-H3-Latent-Upscaler-BF16-MAXQUALITY`](https://huggingface.co/Asirus/Minimax-H3-Latent-Upscaler-BF16-MAXQUALITY) |  | minimax_h3_latent_upscaler, minimax, h3, video-upscaler, latent-upscaler, bf16 |
| 2026-11-23 | 465 | 2 | [`LeViAtHaN2K/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic`](https://huggingface.co/LeViAtHaN2K/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic) |  | qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-09-23 | 419 | 0 | [`b-rosel/Minimax_h3_latent_Upscaler`](https://huggingface.co/b-rosel/Minimax_h3_latent_Upscaler) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-09-05 | 406 | 8 | [`pottokao/MiniMax-H3-TextEncoder-Qwen3VL-32B-abliterated-NVFP4-AWQ`](https://huggingface.co/pottokao/MiniMax-H3-TextEncoder-Qwen3VL-32B-abliterated-NVFP4-AWQ) | image-text-to-text | transformers, qwen3_vl, image-text-to-text, nvfp4, awq, modelopt |
| 2026-10-05 | 363 | 1 | [`KENIC-1/MiniMax-H3-bucket-embeddings-pruned`](https://huggingface.co/KENIC-1/MiniMax-H3-bucket-embeddings-pruned) |  | diffusion-single-file, comfyui, license:other |
| 2026-10-01 | 323 | 3 | [`corechan/MiniMax-H3-LightVAE`](https://huggingface.co/corechan/MiniMax-H3-LightVAE) | text-to-video | onnx, vae, video-generation, tensorrt, license:other |
| 2026-11-26 | 227 | 0 | [`ND911/ostris_h3_image_vae_int8_convrot`](https://huggingface.co/ND911/ostris_h3_image_vae_int8_convrot) | text-to-image | comfyui, vae, int8, convrot, quantization, text-to-image |
| 2026-11-09 | 225 | 0 | [`funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-oQ4e-mtp`](https://huggingface.co/funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-oQ4e-mtp) |  | mlx, qwen3_5, oq, quantized, mtp, 4-bit |
| 2026-11-09 | 184 | 0 | [`funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-oQ4e-fp16-mtp`](https://huggingface.co/funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-oQ4e-fp16-mtp) |  | mlx, qwen3_5, oq, quantized, mtp, 4-bit |
| 2026-11-16 | 183 | 2 | [`funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic`](https://huggingface.co/funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic) | image-text-to-text | transformers, qwen3_5, image-text-to-text, qwen3.5, qwen3.8, minimax |
| 2026-11-11 | 124 | 0 | [`funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-oQ4e-fp16-mtp`](https://huggingface.co/funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-oQ4e-fp16-mtp) |  | mlx, qwen3_5, oq, quantized, mtp, 4-bit |
| 2026-11-11 | 123 | 0 | [`funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-oQ4e-mtp`](https://huggingface.co/funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-oQ4e-mtp) |  | mlx, qwen3_5, oq, quantized, mtp, 4-bit |
| 2026-11-14 | 114 | 0 | [`SXIAOYAN/qwen3vl-32b-heretic-minimax-h3`](https://huggingface.co/SXIAOYAN/qwen3vl-32b-heretic-minimax-h3) | image-text-to-video | text-encoder, qwen3-vl, bfloat16, uncensored, abliterated, transformers |
| 2026-11-28 | 89 | 2 | [`kamahara/Qwen3-VL-PK-MiniMax-H3`](https://huggingface.co/kamahara/Qwen3-VL-PK-MiniMax-H3) |  | text-encoder, platos-key, ridge-regression, qwen3-vl, license:apache-2.0 |
| 2026-11-18 | 82 | 0 | [`Teriks/MiniMax-H3-Qwen3VL-text-encoder`](https://huggingface.co/Teriks/MiniMax-H3-Qwen3VL-text-encoder) |  | qwen3_vl, dgenerate, quantization, comfyui |
| 2026-11-20 | 64 | 0 | [`4kun/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-NVFP4A16`](https://huggingface.co/4kun/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-NVFP4A16) | image-text-to-text | transformers, qwen3_5, image-text-to-text, nvfp4, nvfp4a16, compressed-tensors |
| 2026-09-19 | 27 | 3 | [`ygugyg/Minimax-H3-Latent-Upscaler-BF16-MAXQUALITY`](https://huggingface.co/ygugyg/Minimax-H3-Latent-Upscaler-BF16-MAXQUALITY) |  | minimax_h3_latent_upscaler, minimax, h3, video-upscaler, latent-upscaler, bf16 |
| 2026-10-14 | 26 | 0 | [`diffusers-modular/MiniMax-H3-LightVAE`](https://huggingface.co/diffusers-modular/MiniMax-H3-LightVAE) | image-to-video | video, modular-diffusers, lightvae, license:apache-2.0 |
| 2026-11-25 | 19 | 0 | [`MonkeyMagic100/qwen3-vl-32b-affine-8bit`](https://huggingface.co/MonkeyMagic100/qwen3-vl-32b-affine-8bit) |  | qwen3_vl, qwen3-vl, text-encoder, vision-encoder, quantized, 8-bit |
| 2026-10-23 | 13 | 0 | [`vftfnn/MiniMax-H3-TE-bf16`](https://huggingface.co/vftfnn/MiniMax-H3-TE-bf16) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-07 | 0 | 1 | [`Allen987/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/Allen987/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-10-11 | 0 | 0 | [`Gurningllama/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot`](https://huggingface.co/Gurningllama/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot) | image-text-to-text | comfyui, h3, qwen3-vl, qwen3-vl-32b, heretic, abliterated |
| 2026-09-08 | 0 | 0 | [`Jackxuanxuan/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/Jackxuanxuan/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-11-12 | 0 | 5 | [`MidFR-CAI/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA_w4a8_convrot`](https://huggingface.co/MidFR-CAI/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA_w4a8_convrot) |  | quantized, comfyui |
| 2026-08-31 | 0 | 0 | [`PixelAlchemist123/Minimax_h3_latent_Upscaler`](https://huggingface.co/PixelAlchemist123/Minimax_h3_latent_Upscaler) |  |  |
| 2026-11-19 | 0 | 0 | [`Renedffd/ClipProj-MiniMax-H3`](https://huggingface.co/Renedffd/ClipProj-MiniMax-H3) | text-to-video | comfyui, qwen3-vl, text-encoder, license:mit |
| 2026-09-28 | 0 | 2 | [`RunningHubAI/rh-lsfqwen3vl-32b-minimax-h3-ultra-uncensored-heretic-int8-convrot.safetensors-checkpoint`](https://huggingface.co/RunningHubAI/rh-lsfqwen3vl-32b-minimax-h3-ultra-uncensored-heretic-int8-convrot.safetensors-checkpoint) | text-to-image | comfyui, checkpoint, text-to-image |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-prompt-rewriter-lora.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-prompt-rewriter-lora.safetensors-lora) |  |  |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-qwen3vl32b-prompt-generation-overlay-polaris-r16-plus-heretic-v2.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-qwen3vl32b-prompt-generation-overlay-polaris-r16-plus-heretic-v2.safetensors-lora) |  | comfyui |
| 2026-10-13 | 0 | 0 | [`blazex639/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot`](https://huggingface.co/blazex639/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot) | image-text-to-text | comfyui, h3, qwen3-vl, qwen3-vl-32b, heretic, abliterated |
| 2026-11-26 | 0 | 0 | [`cjbrigato/fast_h3_vae_v2_24l-INT8-CONVROT`](https://huggingface.co/cjbrigato/fast_h3_vae_v2_24l-INT8-CONVROT) |  |  |
| 2026-08-30 | 0 | 0 | [`cjpgxm/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/cjpgxm/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-09-09 | 0 | 0 | [`cuifurong/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/cuifurong/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-10-24 | 0 | 1 | [`czb2010/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/czb2010/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-10-29 | 0 | 3 | [`dully3865/Minimax_H3_seamless_anime_VAE`](https://huggingface.co/dully3865/Minimax_H3_seamless_anime_VAE) |  | onnx, vae, anime, illustration, video, license:other |
| 2026-09-14 | 0 | 3 | [`fretdr/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/fretdr/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-09-16 | 0 | 2 | [`jhong520/ClipProj-MiniMax-H3`](https://huggingface.co/jhong520/ClipProj-MiniMax-H3) | text-to-video | comfyui, qwen3-vl, text-encoder, license:mit |
| 2026-11-23 | 0 | 0 | [`kinetixfx/qwen3vl_32b_minimax_h3_action`](https://huggingface.co/kinetixfx/qwen3vl_32b_minimax_h3_action) |  |  |
| 2026-11-03 | 0 | 8 | [`kozak23/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA-REF2VA-Heretic-ARA_int8_convrot-ComfyUI`](https://huggingface.co/kozak23/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA-REF2VA-Heretic-ARA_int8_convrot-ComfyUI) |  | Minimax, H3, Prompt, Rewriter, Enhancer, Heretic |
| 2026-09-12 | 0 | 0 | [`lansen97/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/lansen97/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-09-01 | 0 | 27 | [`lihaoyun6/MiniMax-H3-VAE-ONNX`](https://huggingface.co/lihaoyun6/MiniMax-H3-VAE-ONNX) |  | onnx, license:apache-2.0 |
| 2026-09-29 | 0 | 4 | [`linjian257/minimax-h3-t1-image-vae-int8-convrot`](https://huggingface.co/linjian257/minimax-h3-t1-image-vae-int8-convrot) |  | comfyui, vae, int8, convrot |
| 2026-11-26 | 0 | 0 | [`loom-draft/pytraveler-MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-loom`](https://huggingface.co/loom-draft/pytraveler-MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-loom) | image-text-to-text | loom, loom-serve, gguf, strix-halo, radeon-r9700, vision |
| 2026-11-26 | 0 | 0 | [`loom-draft/pytraveler-MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-loom`](https://huggingface.co/loom-draft/pytraveler-MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-loom) | image-text-to-text | loom, loom-serve, gguf, strix-halo, radeon-r9700, vision |
| 2026-11-20 | 0 | 106 | [`lovartai/H3-VAE-MT`](https://huggingface.co/lovartai/H3-VAE-MT) |  | autoencoder, video-generation, license:other |
| 2026-10-30 | 0 | 0 | [`makisekurisu-jp/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B`](https://huggingface.co/makisekurisu-jp/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B) |  | comfyui, license:other |
| 2026-11-08 | 0 | 4 | [`siraxe/lightx2v_MiniMax-H3-Prompt-Rewriter_loras`](https://huggingface.co/siraxe/lightx2v_MiniMax-H3-Prompt-Rewriter_loras) |  | MiniMax H3, Prompt Rewriter, Qwen3.8-27B, en |
| 2026-09-27 | 0 | 4 | [`t8star/MinimaxH3-HyperVae-V2`](https://huggingface.co/t8star/MinimaxH3-HyperVae-V2) |  |  |
| 2026-11-10 | 0 | 0 | [`taurusduan/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/taurusduan/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-11-02 | 0 | 1 | [`taurusduan/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot`](https://huggingface.co/taurusduan/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot) | image-text-to-text | comfyui, h3, qwen3-vl, qwen3-vl-32b, heretic, abliterated |

### 12-题材角色LoRA含NSFW

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-24 | 541840 | 439 | [`OliviaRossi/Minimax-h3_Singularity-x-10Eros-Max_PRISM`](https://huggingface.co/OliviaRossi/Minimax-h3_Singularity-x-10Eros-Max_PRISM) |  | merge, ref2va, license:other |
| 2026-10-13 | 174465 | 4 | [`JoaoZaokk/10Eros-Max-beta6-W4A8-ConvRot`](https://huggingface.co/JoaoZaokk/10Eros-Max-beta6-W4A8-ConvRot) | image-text-to-video | diffusion-single-file, comfyui, video, audio, quantized, int4 |
| 2026-09-04 | 14727 | 18 | [`brurpo/DaSiWa-MiniMax-H3-Hybrid`](https://huggingface.co/brurpo/DaSiWa-MiniMax-H3-Hybrid) | image-text-to-video | comfyui, distilled, license:other |
| 2026-09-25 | 3548 | 2 | [`kalyaskye/h3-loras`](https://huggingface.co/kalyaskye/h3-loras) |  | not-for-all-audiences |
| 2026-10-10 | 2646 | 3 | [`berryber09/10Eros-Max-h3-turbo-beta6-pruned-w4a8`](https://huggingface.co/berryber09/10Eros-Max-h3-turbo-beta6-pruned-w4a8) | text-to-video | comfyui, w4a8, quantized, turbo, license:other |
| 2026-08-31 | 2095 | 2 | [`lynaNSFW/DaSiWa_MiniMax_H3`](https://huggingface.co/lynaNSFW/DaSiWa_MiniMax_H3) | text-to-image | text-to-image, template:diffusion-lora |
| 2026-11-05 | 1385 | 1 | [`ibyteohdear/10Eros-Max-Transformer_hybrid_beta5_VBVR_FUSED`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_hybrid_beta5_VBVR_FUSED) | image-to-video | audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-08 | 510 | 1 | [`nobodyatalliguess/minimax-h3-loras`](https://huggingface.co/nobodyatalliguess/minimax-h3-loras) |  | not-for-all-audiences, license:other |
| 2026-10-04 | 430 | 0 | [`f23gg/Deepthroat-Face-Fuck-Minimax-H3-I2V`](https://huggingface.co/f23gg/Deepthroat-Face-Fuck-Minimax-H3-I2V) | image-to-video | template:diffusion-lora, i2v |
| 2026-11-01 | 362 | 2 | [`ibyteohdear/10Eros-Max-Transformer_hybrid_beta5`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_hybrid_beta5) | image-to-video | audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-02 | 203 | 0 | [`nobodyatalliguess/fingering-h3-lora`](https://huggingface.co/nobodyatalliguess/fingering-h3-lora) |  | not-for-all-audiences, license:other |
| 2026-10-02 | 189 | 0 | [`nobodyatalliguess/epic-cumshots-h3-lora`](https://huggingface.co/nobodyatalliguess/epic-cumshots-h3-lora) |  | not-for-all-audiences, license:other |
| 2026-09-07 | 152 | 75 | [`SexGod1979/NaughtyTimes-MiniMax-H3`](https://huggingface.co/SexGod1979/NaughtyTimes-MiniMax-H3) |  | license:apache-2.0, not-for-all-audiences |
| 2026-10-03 | 126 | 0 | [`BluePrintSky/MinimaxH3Assets`](https://huggingface.co/BluePrintSky/MinimaxH3Assets) | text-to-image | text-to-image, template:diffusion-lora, license:other |
| 2026-10-15 | 107 | 5 | [`SexGod1979/MiniMax-H3-refmods`](https://huggingface.co/SexGod1979/MiniMax-H3-refmods) | text-to-video | transformers, license:apache-2.0, endpoints_compatible |
| 2026-09-13 | 73 | 1 | [`dubUhoo/AfterMidnight-MiniMax-H3-NSFW`](https://huggingface.co/dubUhoo/AfterMidnight-MiniMax-H3-NSFW) |  | license:apache-2.0, not-for-all-audiences |
| 2026-11-24 | 45 | 0 | [`johnnywalker007/PinkCherry-NSFW_MiniMax-H3`](https://huggingface.co/johnnywalker007/PinkCherry-NSFW_MiniMax-H3) | text-to-video | transformers, nsfw, nfaa, license:apache-2.0, endpoints_compatible, not-for-all-audiences |
| 2026-10-10 | 40 | 1 | [`neggy555/h3andgoo`](https://huggingface.co/neggy555/h3andgoo) | text-to-image | not-for-all-audiences, text-to-image, template:diffusion-lora |
| 2026-11-28 | 36 | 0 | [`Iskabdbski2917173/PinkCherry-NSFW_MiniMax-H3`](https://huggingface.co/Iskabdbski2917173/PinkCherry-NSFW_MiniMax-H3) | text-to-video | transformers, nsfw, nfaa, license:apache-2.0, endpoints_compatible, not-for-all-audiences |
| 2026-09-24 | 18 | 1 | [`Imfiilthyfrankdead/AfterMidnight-MiniMax-H3-NSFW`](https://huggingface.co/Imfiilthyfrankdead/AfterMidnight-MiniMax-H3-NSFW) |  | license:apache-2.0, not-for-all-audiences |
| 2026-09-19 | 18 | 0 | [`Scorpio1111/AfterMidnight-MiniMax-H3-NSFW`](https://huggingface.co/Scorpio1111/AfterMidnight-MiniMax-H3-NSFW) |  | license:apache-2.0, not-for-all-audiences |
| 2026-09-16 | 7 | 0 | [`concil859856/MiniMax-H3-Longvideos`](https://huggingface.co/concil859856/MiniMax-H3-Longvideos) | text-to-video | comfyui, comfyui-nodes, minimax, video, audio, not-for-all-audiences |
| 2026-09-16 | 6 | 0 | [`coeboy/PinkCherry_MiniMax-H3`](https://huggingface.co/coeboy/PinkCherry_MiniMax-H3) | text-to-video | transformers, license:apache-2.0, endpoints_compatible |
| 2026-10-29 | 0 | 2 | [`0001hmnt/F4C3SPL4SH_Cumshot_MiniMax_H3_LoRa_K3NK_masomenos`](https://huggingface.co/0001hmnt/F4C3SPL4SH_Cumshot_MiniMax_H3_LoRa_K3NK_masomenos) |  |  |
| 2026-10-29 | 0 | 0 | [`0001hmnt/Facial_CumShot_MM_H3_by_FunPhantom_Mejor`](https://huggingface.co/0001hmnt/Facial_CumShot_MM_H3_by_FunPhantom_Mejor) |  |  |
| 2026-10-07 | 0 | 0 | [`0xSojalSec/Minimax_H3-was-Zendaya`](https://huggingface.co/0xSojalSec/Minimax_H3-was-Zendaya) |  | license:apache-2.0 |
| 2026-09-15 | 0 | 4 | [`AiAngelGallery/AiAngelH3`](https://huggingface.co/AiAngelGallery/AiAngelH3) | image-to-video | comfyui, video, merge, not-for-all-audiences, license:other |
| 2026-09-23 | 0 | 0 | [`AliceThirty/PinkCherry_MiniMax-H3_pruned_int8_convrot`](https://huggingface.co/AliceThirty/PinkCherry_MiniMax-H3_pruned_int8_convrot) |  |  |
| 2026-09-05 | 0 | 0 | [`Appeltaartman/Minimax_H3-Margot_Robbie`](https://huggingface.co/Appeltaartman/Minimax_H3-Margot_Robbie) |  | license:apache-2.0 |
| 2026-11-10 | 0 | 0 | [`Darklock/10Eros-Max`](https://huggingface.co/Darklock/10Eros-Max) | image-text-to-video | license:other |
| 2026-09-26 | 0 | 0 | [`DevXCoder2025/10Eros-Max`](https://huggingface.co/DevXCoder2025/10Eros-Max) | image-text-to-video | not-for-all-audiences, license:other |
| 2026-09-08 | 0 | 0 | [`EllipsesMark/eromacks`](https://huggingface.co/EllipsesMark/eromacks) | image-text-to-video | not-for-all-audiences, license:other |
| 2026-10-20 | 0 | 2 | [`Gen3dx/titty_drop`](https://huggingface.co/Gen3dx/titty_drop) |  |  |
| 2026-09-09 | 0 | 0 | [`Jhjhhkj65/Minimax_H3-Sydney_Sweeney`](https://huggingface.co/Jhjhhkj65/Minimax_H3-Sydney_Sweeney) |  |  |
| 2026-10-03 | 0 | 0 | [`NazGulation/comfyui_model_minimaxH3_h3eros`](https://huggingface.co/NazGulation/comfyui_model_minimaxH3_h3eros) |  |  |
| 2026-10-03 | 0 | 0 | [`NazGulation/comfyui_model_minimaxH3_h3eros`](https://huggingface.co/NazGulation/comfyui_model_minimaxH3_h3eros) |  |  |
| 2026-09-14 | 0 | 17 | [`NeuralDreamer/h3ErosMax_beta5_turbo_lora`](https://huggingface.co/NeuralDreamer/h3ErosMax_beta5_turbo_lora) |  |  |
| 2026-11-22 | 0 | 60 | [`OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-Merge`](https://huggingface.co/OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-Merge) | image-to-video | comfyui, model-merge, int8, convrot, license:other |
| 2026-11-24 | 0 | 55 | [`OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-SingularityV2-TriPrism`](https://huggingface.co/OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-SingularityV2-TriPrism) | image-to-video | comfyui, model-merge, prism, int8, convrot, license:other |
| 2026-11-04 | 0 | 4 | [`Playtime-AI/Minimax-H3-Tit_Fuck`](https://huggingface.co/Playtime-AI/Minimax-H3-Tit_Fuck) |  |  |
| 2026-09-07 | 0 | 5 | [`Playtime-AI/Minimax_H3-Ace_Ventura`](https://huggingface.co/Playtime-AI/Minimax_H3-Ace_Ventura) |  | license:apache-2.0 |
| 2026-09-10 | 0 | 61 | [`Playtime-AI/Minimax_H3-Age_Slider`](https://huggingface.co/Playtime-AI/Minimax_H3-Age_Slider) |  | license:apache-2.0 |
| 2026-09-05 | 0 | 5 | [`Playtime-AI/Minimax_H3-Alan_Rickman`](https://huggingface.co/Playtime-AI/Minimax_H3-Alan_Rickman) |  | license:apache-2.0 |
| 2026-08-31 | 0 | 23 | [`Playtime-AI/Minimax_H3-Anya_Taylor_Joy`](https://huggingface.co/Playtime-AI/Minimax_H3-Anya_Taylor_Joy) |  | license:apache-2.0 |
| 2026-09-05 | 0 | 2 | [`Playtime-AI/Minimax_H3-Betty_Gilpin`](https://huggingface.co/Playtime-AI/Minimax_H3-Betty_Gilpin) |  | license:apache-2.0 |
| 2026-08-31 | 0 | 3 | [`Playtime-AI/Minimax_H3-Kiernan_Shipka`](https://huggingface.co/Playtime-AI/Minimax_H3-Kiernan_Shipka) |  | license:apache-2.0 |
| 2026-09-07 | 0 | 9 | [`Playtime-AI/Minimax_H3-Mia_Goth`](https://huggingface.co/Playtime-AI/Minimax_H3-Mia_Goth) |  | license:apache-2.0 |
| 2026-08-31 | 0 | 14 | [`Playtime-AI/Minimax_H3-Millie_Bobby_Brown`](https://huggingface.co/Playtime-AI/Minimax_H3-Millie_Bobby_Brown) |  | license:apache-2.0 |
| 2026-08-31 | 0 | 6 | [`Playtime-AI/Minimax_H3-Milly_Alcock`](https://huggingface.co/Playtime-AI/Minimax_H3-Milly_Alcock) |  | license:apache-2.0 |
| 2026-09-04 | 0 | 3 | [`Playtime-AI/Minimax_H3-Ricky_Gervais`](https://huggingface.co/Playtime-AI/Minimax_H3-Ricky_Gervais) |  | license:apache-2.0 |
| 2026-09-04 | 0 | 15 | [`Playtime-AI/Minimax_H3-Sasha_Grey`](https://huggingface.co/Playtime-AI/Minimax_H3-Sasha_Grey) |  | license:apache-2.0 |
| 2026-09-03 | 0 | 4 | [`Playtime-AI/Minimax_H3-The_Dude-Jeff_Bridges`](https://huggingface.co/Playtime-AI/Minimax_H3-The_Dude-Jeff_Bridges) |  | license:apache-2.0 |
| 2026-09-01 | 0 | 18 | [`Playtime-AI/Minimax_H3-Titty_Drop`](https://huggingface.co/Playtime-AI/Minimax_H3-Titty_Drop) |  | license:apache-2.0, not-for-all-audiences |
| 2026-09-23 | 0 | 0 | [`RunningHubAI/rh-10eros-max-h3-fl2va-beta1-pruned-unet`](https://huggingface.co/RunningHubAI/rh-10eros-max-h3-fl2va-beta1-pruned-unet) |  |  |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-10eros-max-h3-fl2va-pruned-int8-convrot-unet`](https://huggingface.co/RunningHubAI/rh-10eros-max-h3-fl2va-pruned-int8-convrot-unet) | text-to-video | comfyui, unet |
| 2026-10-16 | 0 | 0 | [`RunningHubAI/rh-10eros-max-h3-hybrid-beta5-int8-unet`](https://huggingface.co/RunningHubAI/rh-10eros-max-h3-hybrid-beta5-int8-unet) | text-to-video | comfyui, unet |
| 2026-09-29 | 0 | 0 | [`RunningHubAI/rh-10eros-max-h3-turbo-hybrid-beta3-int8-convrot-unet`](https://huggingface.co/RunningHubAI/rh-10eros-max-h3-turbo-hybrid-beta3-int8-convrot-unet) | text-to-video | comfyui, unet |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-h3jiggle-tit-physics-lora`](https://huggingface.co/RunningHubAI/rh-h3jiggle-tit-physics-lora) |  | comfyui |
| 2026-09-23 | 0 | 0 | [`RunningHubAI/rh-h3nsfwlora-lora`](https://huggingface.co/RunningHubAI/rh-h3nsfwlora-lora) |  | comfyui |
| 2026-09-26 | 0 | 1 | [`RunningHubAI/rh-h3nsfwlora-lora-2096782313941434370`](https://huggingface.co/RunningHubAI/rh-h3nsfwlora-lora-2096782313941434370) |  | comfyui |
| 2026-09-28 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-astro-nsfw-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-astro-nsfw-lora) |  | comfyui, not-for-all-audiences |
| 2026-11-15 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-cum-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-cum-lora) |  |  |
| 2026-09-23 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-10erosmax-beta1-pruned-compat-v001-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-10erosmax-beta1-pruned-compat-v001-t8-lora) |  | comfyui |
| 2026-10-02 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-mans-p-uncut-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-mans-p-uncut-lora) |  | comfyui |
| 2026-09-23 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4step-10erosmax-test4-pruned-curveproj1025-exp-v001-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4step-10erosmax-test4-pruned-curveproj1025-exp-v001-t8-lora) |  | comfyui |
| 2026-09-28 | 0 | 1 | [`RunningHubAI/rh-minimaxh3-dasiwa-10eros-hybird-8steps-turbo-lora`](https://huggingface.co/RunningHubAI/rh-minimaxh3-dasiwa-10eros-hybird-8steps-turbo-lora) |  | comfyui |
| 2026-10-25 | 0 | 2 | [`RunningHubAI/rh-minimaxh3-nsfw-lora`](https://huggingface.co/RunningHubAI/rh-minimaxh3-nsfw-lora) |  | comfyui, not-for-all-audiences |
| 2026-10-02 | 0 | 1 | [`RunningHubAI/rh-moawxx-female-pleasure-moans-body-writhing-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-moawxx-female-pleasure-moans-body-writhing-minimax-h3-lora) |  | comfyui |
| 2026-10-10 | 0 | 0 | [`Woovee/h3-10eros-beta5-runpod`](https://huggingface.co/Woovee/h3-10eros-beta5-runpod) |  |  |
| 2026-11-22 | 0 | 0 | [`chdp207/10Eros-Max`](https://huggingface.co/chdp207/10Eros-Max) | image-text-to-video | license:other |
| 2026-11-24 | 0 | 0 | [`chdp207/Minimax-H3-Sulphur3-10Erosmax-Merge`](https://huggingface.co/chdp207/Minimax-H3-Sulphur3-10Erosmax-Merge) | image-to-video | comfyui, model-merge, int8, convrot, license:other |
| 2026-11-12 | 0 | 0 | [`cokeadrink/h3-10eros-beta7-fix1-int8`](https://huggingface.co/cokeadrink/h3-10eros-beta7-fix1-int8) | image-text-to-video | comfyui, int8, convrot, runpod, model-cache, license:other |
| 2026-09-08 | 0 | 0 | [`h35656566/10Eros-Max`](https://huggingface.co/h35656566/10Eros-Max) | image-text-to-video | not-for-all-audiences, license:other |
| 2026-10-24 | 0 | 2 | [`kimjob/h3_NSFW_lora`](https://huggingface.co/kimjob/h3_NSFW_lora) |  | not-for-all-audiences |
| 2026-09-04 | 0 | 0 | [`kunalmiind/10Eros-Max`](https://huggingface.co/kunalmiind/10Eros-Max) | image-text-to-video | not-for-all-audiences, license:other |
| 2026-09-09 | 0 | 1 | [`laoda/DasiwaMinimaxH3_dasiwaHybrid8turboV1`](https://huggingface.co/laoda/DasiwaMinimaxH3_dasiwaHybrid8turboV1) | text-to-video | comfyui, video-generation, ref2va |
| 2026-09-16 | 0 | 0 | [`marin73tomas/minimax-h3-teneros-faststart-20260916`](https://huggingface.co/marin73tomas/minimax-h3-teneros-faststart-20260916) |  |  |
| 2026-09-30 | 0 | 0 | [`masra2/MiniMax-H3-Megan-Fox-LoRA`](https://huggingface.co/masra2/MiniMax-H3-Megan-Fox-LoRA) | text-to-video | peft, license:apache-2.0 |
| 2026-10-09 | 0 | 0 | [`matheus58457/10Eros-Max`](https://huggingface.co/matheus58457/10Eros-Max) | image-text-to-video | not-for-all-audiences, license:other |
| 2026-10-01 | 0 | 0 | [`maximsobolev275/PinkCherry-H3-V1-final-LoRA`](https://huggingface.co/maximsobolev275/PinkCherry-H3-V1-final-LoRA) |  |  |
| 2026-11-06 | 0 | 0 | [`mhh7icc/F4C3SPL4SH_Cumshot_MiniMax_H3_LoRa_K3NK_masomenos`](https://huggingface.co/mhh7icc/F4C3SPL4SH_Cumshot_MiniMax_H3_LoRa_K3NK_masomenos) |  |  |
| 2026-09-01 | 0 | 6 | [`nutboyai/minimaxH3-NSFW`](https://huggingface.co/nutboyai/minimaxH3-NSFW) |  | not-for-all-audiences |
| 2026-08-30 | 0 | 4 | [`nutboyai/minimaxH3-loras-NSFW`](https://huggingface.co/nutboyai/minimaxH3-loras-NSFW) |  | not-for-all-audiences |
| 2026-11-23 | 0 | 0 | [`orz99/10Eros-Max`](https://huggingface.co/orz99/10Eros-Max) | image-text-to-video | license:other |
| 2026-09-23 | 0 | 0 | [`rdvl89/blowjob-minimaxh3`](https://huggingface.co/rdvl89/blowjob-minimaxh3) |  | license:apache-2.0, not-for-all-audiences |
| 2026-10-08 | 0 | 0 | [`suryatmodulus/Minimax_H3-Zendaya`](https://huggingface.co/suryatmodulus/Minimax_H3-Zendaya) |  | license:apache-2.0 |
| 2026-09-04 | 0 | 7 | [`t8star/MinimaxH3-Dasiwa-10eros-hybird-8steps-turbo`](https://huggingface.co/t8star/MinimaxH3-Dasiwa-10eros-hybird-8steps-turbo) |  |  |
| 2026-10-26 | 0 | 0 | [`uzzal1/10Eros-Max`](https://huggingface.co/uzzal1/10Eros-Max) | image-text-to-video | license:other |
| 2026-10-14 | 0 | 0 | [`vdaular/10Eros-Max-h3-int8-convrot`](https://huggingface.co/vdaular/10Eros-Max-h3-int8-convrot) |  | comfyui, int8, convrot, diffusion-model, license:other |

### 13-微调合并实验

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-09-05 | 1123519 | 1032 | [`WarmBloodAban/Minimax-h3_Singularity`](https://huggingface.co/WarmBloodAban/Minimax-h3_Singularity) | image-to-video | video-generation, reference-to-video, comfyui, fine-tuned, hdr, singularity |
| 2026-09-03 | 391557 | 27 | [`t8star/Vdn-Minimax-H3-Comfy`](https://huggingface.co/t8star/Vdn-Minimax-H3-Comfy) | text-to-video | comfyui, video-generation, audio-generation, openvdn, license:other |
| 2026-10-27 | 90789 | 45 | [`Deno2026/MiniMax-H3-DenoMix`](https://huggingface.co/Deno2026/MiniMax-H3-DenoMix) | image-text-to-video | diffusion-single-file, reference-to-video, video-generation, comfyui, int8, merge |
| 2026-11-03 | 32486 | 25 | [`OliviaRossi/Minimax-H3-Hybrid-DMAD-PDMD`](https://huggingface.co/OliviaRossi/Minimax-H3-Hybrid-DMAD-PDMD) | text-to-video | video-generation, comfyui, quantized, int8, w6a8, convrot |
| 2026-10-11 | 21970 | 7 | [`Efficient-Large-Model/StreamRender-H3`](https://huggingface.co/Efficient-Large-Model/StreamRender-H3) |  | video-generation, streaming, interactive, world-model, license:other |
| 2026-11-22 | 13157 | 25 | [`sandpies/cleantie-v2Sing-hybrid`](https://huggingface.co/sandpies/cleantie-v2Sing-hybrid) | image-to-video | diffusion-single-file, comfyui, ref2va, fl2va, hybrid, prism-v2 |
| 2026-09-02 | 2090 | 366 | [`OpenVDN/vdn-minimax-h3`](https://huggingface.co/OpenVDN/vdn-minimax-h3) | text-to-video | arxiv:2609.20744, license:other |
| 2026-10-30 | 1799 | 4 | [`hyukudan/Pika-H3-Flex-Hybrid-b30-49`](https://huggingface.co/hyukudan/Pika-H3-Flex-Hybrid-b30-49) | image-to-video | pika-h3-flex, comfyui, video-generation, license:other |
| 2026-09-16 | 1775 | 194 | [`XGENlabs/XGEN-JING`](https://huggingface.co/XGENlabs/XGEN-JING) | image-text-to-video | diffusion-single-file, xgen-jing, world-model, egocentric, video-generation, en |
| 2026-09-11 | 1496 | 0 | [`EllipsesMark/Minimax-h3_Singularity`](https://huggingface.co/EllipsesMark/Minimax-h3_Singularity) | image-to-video | video-generation, reference-to-video, comfyui, fine-tuned, hdr, singularity |
| 2026-09-18 | 1115 | 0 | [`fkyyy/MiniMax-H3-comfy-slim`](https://huggingface.co/fkyyy/MiniMax-H3-comfy-slim) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-02 | 1101 | 0 | [`wsxxxx/MiniMax-H3`](https://huggingface.co/wsxxxx/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-10-02 | 965 | 0 | [`wxx2785/MiniMax-H3`](https://huggingface.co/wxx2785/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-03 | 758 | 1 | [`kevin-mi/VDN-H3-overlay`](https://huggingface.co/kevin-mi/VDN-H3-overlay) |  | sglang, sglang-diffusion, model-overlay, video-deltanet, license:other |
| 2026-08-30 | 552 | 0 | [`serieuxalphonse/MiniMax-H3`](https://huggingface.co/serieuxalphonse/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-18 | 551 | 0 | [`keyyj/MiniMax-H3`](https://huggingface.co/keyyj/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-05 | 528 | 0 | [`EllipsesMark/MiniMax-H3-ComfyUI`](https://huggingface.co/EllipsesMark/MiniMax-H3-ComfyUI) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-19 | 466 | 1 | [`QrusherZA/H3_Hybrid_Merge_Prism`](https://huggingface.co/QrusherZA/H3_Hybrid_Merge_Prism) | image-text-to-video | comfyui, hybrid, adaln, pruned, video-generation, license:other |
| 2026-08-30 | 439 | 0 | [`Zidane29/MiniMax-H3`](https://huggingface.co/Zidane29/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-10-22 | 255 | 1 | [`yichengup/MiniMax-H3-x-Z-Image-hybrid`](https://huggingface.co/yichengup/MiniMax-H3-x-Z-Image-hybrid) | image-to-video | minimax, z-image, fl2va, ref2va, hybrid, bf16 |
| 2026-09-10 | 164 | 1 | [`ibyteohdear/MiniMax-H3-LightX8-Fused-fl2v`](https://huggingface.co/ibyteohdear/MiniMax-H3-LightX8-Fused-fl2v) | image-text-to-video | license:other |
| 2026-10-28 | 150 | 4 | [`PedroMarinhoDev/MiniMax-H3-Experimental`](https://huggingface.co/PedroMarinhoDev/MiniMax-H3-Experimental) | image-to-video | comfyui, video-generation, int8, license:other |
| 2026-10-30 | 91 | 1 | [`jsm0661/MiniMax-H3-DenoMix`](https://huggingface.co/jsm0661/MiniMax-H3-DenoMix) | image-text-to-video | diffusion-single-file, reference-to-video, video-generation, comfyui, int8, merge |
| 2026-11-10 | 74 | 0 | [`QrusherZA/H3_LoRA_Resize_Experimental`](https://huggingface.co/QrusherZA/H3_LoRA_Resize_Experimental) |  | comfyui, video-generation |
| 2026-10-05 | 34 | 0 | [`KENIC-1/MiniMax-H3-BF16`](https://huggingface.co/KENIC-1/MiniMax-H3-BF16) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-h25-hybrid-multiref-293`](https://huggingface.co/AI-KSK/minimax-h3-h25-hybrid-multiref-293) |  |  |
| 2026-10-04 | 0 | 1 | [`GSsmart/XGEN-GSsmart-JING`](https://huggingface.co/GSsmart/XGEN-GSsmart-JING) | image-text-to-video | xgen-jing, world-model, egocentric, video-generation, en, zh |
| 2026-09-08 | 0 | 0 | [`Jackxuanxuan/MiniMax-H3-experimental`](https://huggingface.co/Jackxuanxuan/MiniMax-H3-experimental) |  |  |
| 2026-10-05 | 0 | 0 | [`KENIC-1/MiniMax-H3-BF16-ggsh`](https://huggingface.co/KENIC-1/MiniMax-H3-BF16-ggsh) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-24 | 0 | 4 | [`PRISSETIK/Minimax-H3-Sulphur3-Singularity13-Merge`](https://huggingface.co/PRISSETIK/Minimax-H3-Sulphur3-Singularity13-Merge) |  | comfyui, ref2va, model-merge, task-arithmetic, int8, convrot |
| 2026-10-10 | 0 | 3 | [`QrusherZA/MiniMaxH3_Experimental`](https://huggingface.co/QrusherZA/MiniMaxH3_Experimental) |  |  |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-dasiwaminimaxh3-dasiwaref2vahybridv1-0-unet`](https://huggingface.co/RunningHubAI/rh-dasiwaminimaxh3-dasiwaref2vahybridv1-0-unet) | text-to-video | comfyui, unet |
| 2026-09-25 | 0 | 1 | [`RunningHubAI/rh-dasiwaminimaxh3-dasiwaref2vahybridv1.0-unet`](https://huggingface.co/RunningHubAI/rh-dasiwaminimaxh3-dasiwaref2vahybridv1.0-unet) | text-to-video | comfyui, unet |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-feihou-h3-remix-enhancer-lora`](https://huggingface.co/RunningHubAI/rh-feihou-h3-remix-enhancer-lora) |  | comfyui |
| 2026-11-17 | 0 | 0 | [`RunningHubAI/rh-h3-wan2.2-i2v-motion-rank1024-test0.2-lora`](https://huggingface.co/RunningHubAI/rh-h3-wan2.2-i2v-motion-rank1024-test0.2-lora) |  |  |
| 2026-10-17 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-tests-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-tests-lora) |  | comfyui |
| 2026-09-28 | 0 | 0 | [`SEVUNX/minimax_H3_merged`](https://huggingface.co/SEVUNX/minimax_H3_merged) |  |  |
| 2026-11-13 | 0 | 4 | [`SimpleTuner/minimax-h3-image-LoRA-experiments`](https://huggingface.co/SimpleTuner/minimax-h3-image-LoRA-experiments) |  | simpletuner, minimax-h3-image, experiments, license:other |
| 2026-09-14 | 0 | 0 | [`Stonerao/MiniMax-H3`](https://huggingface.co/Stonerao/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-24 | 0 | 0 | [`ai-mixed/minimax-h3-image`](https://huggingface.co/ai-mixed/minimax-h3-image) |  |  |
| 2026-10-22 | 0 | 2 | [`angelarose210/A_MiniMax_H3_hybrids_blocks_0-24_plus_token_refiner_only`](https://huggingface.co/angelarose210/A_MiniMax_H3_hybrids_blocks_0-24_plus_token_refiner_only) |  | license:apache-2.0 |
| 2026-09-01 | 0 | 7 | [`diobrando0/MiniMax-H3-fl2va-ref2va-hybrids-bf16`](https://huggingface.co/diobrando0/MiniMax-H3-fl2va-ref2va-hybrids-bf16) | text-to-video | video-generation, diffusion-transformer, merge, hybrid, comfyui, license:other |
| 2026-10-06 | 0 | 1 | [`jashansinghTT/minimax-h3-blackhole`](https://huggingface.co/jashansinghTT/minimax-h3-blackhole) | image-text-to-video | blackhole, p150, p300x2, tt-dit-server, tt-model-cache, tt-model-catalog |
| 2026-09-20 | 0 | 0 | [`liskasYR/XGEN-JING`](https://huggingface.co/liskasYR/XGEN-JING) | image-text-to-video | xgen-jing, world-model, egocentric, video-generation, en, zh |
| 2026-09-12 | 0 | 1 | [`qq2845547190/Minimax-H3-fl2va-ref2va-hybrid-models`](https://huggingface.co/qq2845547190/Minimax-H3-fl2va-ref2va-hybrid-models) | text-to-video | video-generation, diffusion-transformer, merge, hybrid, license:other |
| 2026-10-16 | 0 | 0 | [`shen940127/Minimax-H3-fl2va-ref2va-hybrid-models`](https://huggingface.co/shen940127/Minimax-H3-fl2va-ref2va-hybrid-models) | text-to-video | video-generation, diffusion-transformer, merge, hybrid, license:other |
| 2026-09-29 | 0 | 0 | [`steveo23/Minimax-H3-fl2va-ref2va-hybrid-models`](https://huggingface.co/steveo23/Minimax-H3-fl2va-ref2va-hybrid-models) | text-to-video | video-generation, diffusion-transformer, merge, hybrid, license:other |
| 2026-09-10 | 0 | 0 | [`tttaini/Minimax-H3-fl2va-ref2va-hybrid-models`](https://huggingface.co/tttaini/Minimax-H3-fl2va-ref2va-hybrid-models) | text-to-video | video-generation, diffusion-transformer, merge, hybrid, license:other |
| 2026-11-28 | 0 | 0 | [`vienduong88/Minimax-H3-DDMix`](https://huggingface.co/vienduong88/Minimax-H3-DDMix) |  | license:apache-2.0 |
| 2026-09-03 | 0 | 1 | [`yantongrui/Minimax-H3-fl2va-ref2va-hybrid-models`](https://huggingface.co/yantongrui/Minimax-H3-fl2va-ref2va-hybrid-models) | text-to-video | video-generation, diffusion-transformer, merge, hybrid, license:other |
| 2026-10-03 | 0 | 1 | [`z1771485039/minimax-h3-selflift-bundle`](https://huggingface.co/z1771485039/minimax-h3-selflift-bundle) |  | comfyui, license:other |

### 14-工作流工具箱

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-13 | 93658 | 0 | [`ramusgill/comfyui-colab-flash`](https://huggingface.co/ramusgill/comfyui-colab-flash) |  | comfyui, qwen-image-edit, colab, blackwell, cuda13, license:apache-2.0 |
| 2026-10-28 | 6750 | 10 | [`father558/H3-Open-Regenerate-2K-ComfyUI-r128`](https://huggingface.co/father558/H3-Open-Regenerate-2K-ComfyUI-r128) |  | comfyui, video-refinement |
| 2026-10-08 | 49 | 13 | [`Aazeus/Spark-H3`](https://huggingface.co/Aazeus/Spark-H3) | text-to-video | sparse-attention, block-sparse, inference-acceleration, triton, comfyui, license:apache-2.0 |
| 2026-11-18 | 43 | 0 | [`Russ1on/MiniMax-H3-Multishot-Workflow`](https://huggingface.co/Russ1on/MiniMax-H3-Multishot-Workflow) | text-to-video | comfyui, video-generation, workflow, audio-video, license:apache-2.0 |
| 2026-09-19 | 34 | 16 | [`LaDruid/MiniMax-H3-Multishot-Workflow`](https://huggingface.co/LaDruid/MiniMax-H3-Multishot-Workflow) | text-to-video | comfyui, video-generation, workflow, audio-video, license:apache-2.0 |
| 2026-09-30 | 7 | 2 | [`OzzyGT/minimax_h3_preview_blocks`](https://huggingface.co/OzzyGT/minimax_h3_preview_blocks) | text-to-video | text-to-audio, modular-diffusers, diffusion, minimax, preview, license:apache-2.0 |
| 2026-10-31 | 0 | 3 | [`AI-KSK/minimax-h3-refmod-workflows-327`](https://huggingface.co/AI-KSK/minimax-h3-refmod-workflows-327) |  |  |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-ten-official-workflows-288`](https://huggingface.co/AI-KSK/minimax-h3-ten-official-workflows-288) |  |  |
| 2026-10-16 | 0 | 2 | [`COMFYUI4NOOBS/workflows`](https://huggingface.co/COMFYUI4NOOBS/workflows) |  | comfyui, workflow, refmod, license:other |
| 2026-09-12 | 0 | 0 | [`Jackxuanxuan/minimax-h3-toolkit`](https://huggingface.co/Jackxuanxuan/minimax-h3-toolkit) |  | license:apache-2.0 |
| 2026-09-02 | 0 | 27 | [`PoopMan333/H3_Easy_Ref2V_Workflow`](https://huggingface.co/PoopMan333/H3_Easy_Ref2V_Workflow) | video-to-video | comfyui, workflow, ref2v, prompt-enhancer, character-replacement, v2v |
| 2026-09-30 | 0 | 0 | [`StellarVoyager/MiniMax-H3-SpeedKit-RTX5090Dv2`](https://huggingface.co/StellarVoyager/MiniMax-H3-SpeedKit-RTX5090Dv2) |  | comfyui, inference, acceleration, rtx-5090, sm120, int8 |
| 2026-11-05 | 0 | 5 | [`Thelocallab/Pika-H3-Flex-ComfyUI-Workflow`](https://huggingface.co/Thelocallab/Pika-H3-Flex-ComfyUI-Workflow) | image-to-video | comfyui, workflow, pika-h3-flex, reference-to-video, license:other |
| 2026-09-30 | 0 | 0 | [`Work-Fisher/MiniMax-H3-Wuxia-Fight-Workflow`](https://huggingface.co/Work-Fisher/MiniMax-H3-Wuxia-Fight-Workflow) | image-to-video | comfyui, comfyui-workflow, video-generation, en, zh |
| 2026-10-07 | 0 | 7 | [`comfyanonymous/minimax_h3_experiments`](https://huggingface.co/comfyanonymous/minimax_h3_experiments) |  |  |
| 2026-09-07 | 0 | 2 | [`jayseanbrambila/minimax-h3-prompt-workflow-toolkit`](https://huggingface.co/jayseanbrambila/minimax-h3-prompt-workflow-toolkit) | image-to-video | video-generation, prompt-engineering, ai-video, commercial-video, product-video, advertising |
| 2026-10-07 | 0 | 9 | [`jinwyp/MinimaxH3_4K_ComfyUI`](https://huggingface.co/jinwyp/MinimaxH3_4K_ComfyUI) |  | license:mit |
| 2026-10-04 | 0 | 0 | [`manateelazycat/MiniMax-H3-Runtime`](https://huggingface.co/manateelazycat/MiniMax-H3-Runtime) |  | jetson, docker, license:other |
| 2026-10-06 | 0 | 18 | [`sandpies/ComfyUI-H3-Video-Upsampler`](https://huggingface.co/sandpies/ComfyUI-H3-Video-Upsampler) |  | comfyui, video-upscale, license:other |
| 2026-11-14 | 0 | 6 | [`sandpies/ComfyUI-SandTie-PromptRig`](https://huggingface.co/sandpies/ComfyUI-SandTie-PromptRig) |  | comfyui, hailuo-h3, custom-node, prompt-engineering, ref2va, i2va |
| 2026-11-20 | 0 | 1 | [`vishenwei/minimax-h3-image-comfyui-workflows`](https://huggingface.co/vishenwei/minimax-h3-image-comfyui-workflows) | text-to-image | comfyui, workflow, text-to-image, image-editing, license:apache-2.0 |
| 2026-11-14 | 0 | 128 | [`vyrekai/minimax-h3-image-comfyui-workflows`](https://huggingface.co/vyrekai/minimax-h3-image-comfyui-workflows) | text-to-image | comfyui, workflow, text-to-image, image-editing, license:apache-2.0 |
| 2026-11-19 | 0 | 6 | [`vyrekai/recavsr-video-upscale-comfyui-workflows`](https://huggingface.co/vyrekai/recavsr-video-upscale-comfyui-workflows) |  | comfyui, workflow, video-upscaling, super-resolution, recavsr, license:apache-2.0 |

### 15-镜像转载与其它

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-11-04 | 1049856 | 378 | [`VideoRebirthAI/hyperflow-h3-flash`](https://huggingface.co/VideoRebirthAI/hyperflow-h3-flash) | image-text-to-video | gguf, hyperflow-h3, reference-to-video, few-step, int8, bf16 |
| 2026-10-31 | 888085 | 1519 | [`SulphurAI/Sulphur-3`](https://huggingface.co/SulphurAI/Sulphur-3) |  | license:other |
| 2026-09-17 | 379549 | 9 | [`AiAngelGallery/ComfyPod-Models`](https://huggingface.co/AiAngelGallery/ComfyPod-Models) |  | comfyui, krea-2, scail-2, mirror, license:other |
| 2026-11-12 | 119970 | 430 | [`Lakonik/pi-H3`](https://huggingface.co/Lakonik/pi-H3) | image-text-to-video | flow-matching, distillation, comfyui, arxiv:2611.22287, license:other |
| 2026-11-21 | 74467 | 39 | [`H3-Tiny/MiniMax-H3-Tiny-ComfyUI`](https://huggingface.co/H3-Tiny/MiniMax-H3-Tiny-ComfyUI) | text-to-video | diffusion-single-file, video-generation, audio-generation, comfyui, pruning, h3-tiny |
| 2026-10-31 | 21899 | 24 | [`Alissonerdx/Molmo2-8B-Minimax-H3`](https://huggingface.co/Alissonerdx/Molmo2-8B-Minimax-H3) | image-text-to-text | molmo2, int8, convrot, custom-code, molmopoint, nvfp4-awq |
| 2026-10-23 | 16544 | 198 | [`LiconStudio/Minimax-H3-VBVR`](https://huggingface.co/LiconStudio/Minimax-H3-VBVR) |  | dataset:Video-Reason/VBVR-Pro-SFT-Video, license:apache-2.0 |
| 2026-10-30 | 13435 | 52 | [`MATLOWAI/H3-Dials`](https://huggingface.co/MATLOWAI/H3-Dials) |  | comfyui, video, steering, dials, license:other |
| 2026-11-26 | 12229 | 151 | [`Alissonerdx/TE-PK-Minimax-H3`](https://huggingface.co/Alissonerdx/TE-PK-Minimax-H3) |  | comfyui, text-encoder, platos-key, ridge-regression, qwen3.5, gemma4 |
| 2026-11-10 | 9523 | 10 | [`Woovee/MiniMax-H3-Image-LowVRAM`](https://huggingface.co/Woovee/MiniMax-H3-Image-LowVRAM) | text-to-image | comfyui, quantized, image-to-image, text-to-image, license:other |
| 2026-10-31 | 7600 | 2 | [`Harsha001/Pika-H3-Flex-ROCmFPX`](https://huggingface.co/Harsha001/Pika-H3-Flex-ROCmFPX) | image-to-video | gguf, rocmfpx, rocmfp4, amd, rocm, strix-halo |
| 2026-11-16 | 7081 | 43 | [`Wuli-art/Gemma4-for-MiniMax-H3-Prompt-Extend`](https://huggingface.co/Wuli-art/Gemma4-for-MiniMax-H3-Prompt-Extend) | image-to-video | zh, en, license:apache-2.0 |
| 2026-11-23 | 4947 | 0 | [`ibyteohdear/Sulphur-3`](https://huggingface.co/ibyteohdear/Sulphur-3) | image-to-video | audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-09-28 | 3425 | 0 | [`ibuildproducts/MiniMax-H3`](https://huggingface.co/ibuildproducts/MiniMax-H3) | image-text-to-video | license:other |
| 2026-10-27 | 3397 | 334 | [`PrunaAI/P-Image-OSS`](https://huggingface.co/PrunaAI/P-Image-OSS) | text-to-image | text-to-image, image-to-image, image-generation, image-editing, prompt-upsampling, modular-diffusers |
| 2026-11-03 | 3292 | 1 | [`Fluid-Motion-AI/minimax-h3-weights`](https://huggingface.co/Fluid-Motion-AI/minimax-h3-weights) | image-text-to-video | license:other |
| 2026-10-31 | 3261 | 3 | [`eatyet/Heptagram_MNH3_series`](https://huggingface.co/eatyet/Heptagram_MNH3_series) | image-text-to-video | heptagram, video-generation, reference-to-video, full-finetune, checkpoint-merge, turbo |
| 2026-10-29 | 2540 | 6 | [`WAS/Pika-H3-Flex-PTD`](https://huggingface.co/WAS/Pika-H3-Flex-PTD) | image-to-video | pika, ptd, comfyui, video-generation, reference-to-video, few-step |
| 2026-10-05 | 2229 | 0 | [`A20labs/MiniMax-H3`](https://huggingface.co/A20labs/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-10 | 2187 | 6 | [`pmczip/MiniMaxH3_RefMod`](https://huggingface.co/pmczip/MiniMaxH3_RefMod) | text-to-video | RefMod, ref2vid, t2v, photorealistic, woman, celebrity |
| 2026-09-01 | 2035 | 0 | [`saluca-labs/MiniMax-H3`](https://huggingface.co/saluca-labs/MiniMax-H3) | image-text-to-video | license:other |
| 2026-09-28 | 2021 | 0 | [`alexterieur2026/MiniMax-H3`](https://huggingface.co/alexterieur2026/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-12 | 1944 | 1 | [`manateelazycat/MiniMax-H3-Duo-AIPod`](https://huggingface.co/manateelazycat/MiniMax-H3-Duo-AIPod) | text-to-video | jetson-thor, multi-gpu, ai-pod, license:other |
| 2026-09-18 | 1735 | 0 | [`baselquants/MiniMax-H3`](https://huggingface.co/baselquants/MiniMax-H3) | image-text-to-video | license:other |
| 2026-09-25 | 1675 | 0 | [`baharedorsa/MiniMax-H3`](https://huggingface.co/baharedorsa/MiniMax-H3) | image-text-to-video | license:other |
| 2026-09-26 | 1631 | 0 | [`Zane91/MiniMax-H3`](https://huggingface.co/Zane91/MiniMax-H3) | image-text-to-video | license:other |
| 2026-10-13 | 1612 | 2 | [`786King786/MiniMax-H3-copy`](https://huggingface.co/786King786/MiniMax-H3-copy) | image-text-to-video | license:other |
| 2026-09-05 | 1598 | 0 | [`xiaogongshou/MiniMax-H3`](https://huggingface.co/xiaogongshou/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-08 | 1557 | 2 | [`nodevorg/studio-models-h3`](https://huggingface.co/nodevorg/studio-models-h3) |  | diffusion-single-file, comfyui, hyperflow-h3, pi-h3, h3-tiny, h3-vae-mt |
| 2026-11-22 | 1467 | 0 | [`chdp207/Sulphur-3`](https://huggingface.co/chdp207/Sulphur-3) |  | license:other |
| 2026-10-01 | 1445 | 0 | [`addlabsviral/minimax-h3-combined`](https://huggingface.co/addlabsviral/minimax-h3-combined) | image-text-to-video | zero-gpu, license:other |
| 2026-11-10 | 1416 | 2 | [`PotatoForge/P-H3-Image-W4A4`](https://huggingface.co/PotatoForge/P-H3-Image-W4A4) | text-to-image | diffusion-single-file, comfyui, text-to-image, image-to-image, image-generation, image-editing |
| 2026-11-12 | 1370 | 1 | [`namcut18/MiniMax-H3`](https://huggingface.co/namcut18/MiniMax-H3) | image-text-to-video | en, vi, license:other |
| 2026-11-25 | 1367 | 0 | [`Infinity-io/MiniMax-H3`](https://huggingface.co/Infinity-io/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-08 | 1348 | 3 | [`binglingzhimeng/MiniMax-H3-b25-49-full`](https://huggingface.co/binglingzhimeng/MiniMax-H3-b25-49-full) |  | comfyui, video-generation, model-merge, int8, convrot, license:apache-2.0 |
| 2026-11-19 | 1346 | 15 | [`kabachuha/ReDiverse-MiniMax-H3-Comfy`](https://huggingface.co/kabachuha/ReDiverse-MiniMax-H3-Comfy) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-12 | 1259 | 1 | [`infosave/MiniMax-H3-Image-cmf`](https://huggingface.co/infosave/MiniMax-H3-Image-cmf) | text-to-image | cortiq, cmf, quantized, q4tp, cuda, nvidia |
| 2026-11-17 | 1191 | 0 | [`mirtorabilo/MiniMax-H3`](https://huggingface.co/mirtorabilo/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-01 | 1178 | 0 | [`Ozzy787/MiniMax-H3`](https://huggingface.co/Ozzy787/MiniMax-H3) | image-text-to-video | license:other |
| 2026-08-30 | 1153 | 0 | [`CosminDM/MiniMax-H3`](https://huggingface.co/CosminDM/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-13 | 1133 | 0 | [`jayalakshimi/hyperflow-h3-flash`](https://huggingface.co/jayalakshimi/hyperflow-h3-flash) | image-text-to-video | gguf, hyperflow-h3, reference-to-video, few-step, int8, comfyui |
| 2026-11-17 | 1127 | 0 | [`lichnew/MiniMax-H3`](https://huggingface.co/lichnew/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-18 | 1119 | 0 | [`DuSpectra/MiniMax-H3`](https://huggingface.co/DuSpectra/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-26 | 1108 | 0 | [`Uhvg856/MiniMax-H3`](https://huggingface.co/Uhvg856/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-14 | 1108 | 0 | [`donx10th/MiniMax-H3`](https://huggingface.co/donx10th/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-16 | 1080 | 0 | [`Jinstudio/MiniMax-H3`](https://huggingface.co/Jinstudio/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-09-21 | 1059 | 0 | [`CRullo/MiniMax-H3`](https://huggingface.co/CRullo/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-10 | 1037 | 0 | [`AndersonRR54/MiniMax-H3`](https://huggingface.co/AndersonRR54/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-24 | 1027 | 0 | [`Yujinpgz/MiniMax-H3`](https://huggingface.co/Yujinpgz/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-10-11 | 1020 | 0 | [`Rahsauce/MiniMax-H3`](https://huggingface.co/Rahsauce/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-18 | 1010 | 0 | [`csa5188/MiniMax-H3`](https://huggingface.co/csa5188/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-21 | 992 | 0 | [`nokkela-ai/MiniMax-H3`](https://huggingface.co/nokkela-ai/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-08-30 | 985 | 1 | [`beike97/MiniMax-H3`](https://huggingface.co/beike97/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-15 | 973 | 3 | [`shaohao011/LynnReal-Hand-Base-1.0`](https://huggingface.co/shaohao011/LynnReal-Hand-Base-1.0) | image-to-video | lynnreal-hand, arxiv:2611.21479, world-model, hand-control, hand-controlled-video-generation, video-generation |
| 2026-09-19 | 966 | 0 | [`Nadun29/MiniMax-H3`](https://huggingface.co/Nadun29/MiniMax-H3) | image-text-to-video | license:other |
| 2026-09-02 | 929 | 0 | [`star08/MiniMax-H3`](https://huggingface.co/star08/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-03 | 925 | 0 | [`landtml/minimax-h3-worker-weights`](https://huggingface.co/landtml/minimax-h3-worker-weights) |  | comfyui, mirror, license:other |
| 2026-11-19 | 920 | 0 | [`akshay42/MiniMax-H3-Image`](https://huggingface.co/akshay42/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-10-21 | 909 | 0 | [`Hikari999/MiniMax-H3`](https://huggingface.co/Hikari999/MiniMax-H3) | image-text-to-video | license:other |
| 2026-10-23 | 904 | 0 | [`bpravin56784/MiniMax-H3`](https://huggingface.co/bpravin56784/MiniMax-H3) | image-text-to-video | license:other |
| 2026-10-28 | 900 | 0 | [`Mk1227/MiniMax-H3`](https://huggingface.co/Mk1227/MiniMax-H3) | image-text-to-video | license:other |
| 2026-08-31 | 873 | 0 | [`nyxtesla/MiniMax-H3`](https://huggingface.co/nyxtesla/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-12 | 872 | 0 | [`Jay-33/MiniMax-H3`](https://huggingface.co/Jay-33/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-26 | 865 | 0 | [`aevionlabs/MiniMax-H3`](https://huggingface.co/aevionlabs/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-19 | 855 | 6 | [`H3-Tiny/MiniMax-H3-Tiny-14B-OKD-Ref2VA-v0.1`](https://huggingface.co/H3-Tiny/MiniMax-H3-Tiny-14B-OKD-Ref2VA-v0.1) | text-to-video | video-generation, audio-generation, reference-to-video, pruning, h3-tiny, license:other |
| 2026-09-22 | 847 | 0 | [`zhanglangdawang/MiniMax-H3`](https://huggingface.co/zhanglangdawang/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-21 | 827 | 0 | [`Marclebo/MiniMax-H3`](https://huggingface.co/Marclebo/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-24 | 826 | 0 | [`Poij-cv1/MiniMax-H3`](https://huggingface.co/Poij-cv1/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-10-27 | 812 | 0 | [`Microguy1/MiniMax-H3-DUPLI`](https://huggingface.co/Microguy1/MiniMax-H3-DUPLI) | image-text-to-video | license:other |
| 2026-11-10 | 783 | 0 | [`suryatmodulus/MiniMax-H3-Image`](https://huggingface.co/suryatmodulus/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-10-27 | 766 | 0 | [`Woovee/h3-prism-runpod`](https://huggingface.co/Woovee/h3-prism-runpod) | image-text-to-video | comfyui, runpod, reference-to-video, license:other |
| 2026-11-04 | 762 | 0 | [`FenomAI/Minimax-h3_Singularity`](https://huggingface.co/FenomAI/Minimax-h3_Singularity) | image-to-video | video-generation, reference-to-video, comfyui, fine-tuned, hdr, singularity |
| 2026-11-16 | 762 | 0 | [`Jinstudio/MiniMax-H3-Image`](https://huggingface.co/Jinstudio/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-23 | 738 | 0 | [`Infinity-io/MiniMax-H3-Image`](https://huggingface.co/Infinity-io/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-04 | 737 | 0 | [`gongchengyun/MiniMax-H3`](https://huggingface.co/gongchengyun/MiniMax-H3) | image-text-to-video | license:other |
| 2026-10-24 | 736 | 0 | [`Nymgogo757/MiniMax-H3`](https://huggingface.co/Nymgogo757/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-09 | 732 | 1 | [`George0667/MiniMax_Temporal_Upscaler`](https://huggingface.co/George0667/MiniMax_Temporal_Upscaler) |  | latent-upscaler, latent-space-upscaling, video-super-resolution, video-frame-interpolation, super-resolution, comfyui |
| 2026-11-21 | 725 | 0 | [`nokkela-ai/MiniMax-H3-Image`](https://huggingface.co/nokkela-ai/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-09-01 | 715 | 0 | [`skySakir/MiniMax-H3`](https://huggingface.co/skySakir/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-08 | 711 | 0 | [`MistyViolet/MiniMax_H3`](https://huggingface.co/MistyViolet/MiniMax_H3) |  | gguf, endpoints_compatible, imatrix, conversational |
| 2026-11-09 | 709 | 0 | [`Giantneitz/MiniMax-H3`](https://huggingface.co/Giantneitz/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-11-20 | 685 | 1 | [`AgentAnon/MiniMax-H3-Image`](https://huggingface.co/AgentAnon/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-24 | 659 | 0 | [`wg1103/MiniMax-H3`](https://huggingface.co/wg1103/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-09 | 658 | 0 | [`kai19870423/MiniMax-H3`](https://huggingface.co/kai19870423/MiniMax-H3) | image-text-to-video | sv, en, fr, de, es, nl |
| 2026-09-11 | 654 | 0 | [`jon52638973/MiniMax-H3`](https://huggingface.co/jon52638973/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-17 | 648 | 1 | [`lichnew/MiniMax-H3-Image`](https://huggingface.co/lichnew/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-09-18 | 634 | 0 | [`lin929/MiniMax-H3`](https://huggingface.co/lin929/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-09 | 613 | 0 | [`ms13d/h3-olivia-tp2-pieces`](https://huggingface.co/ms13d/h3-olivia-tp2-pieces) |  | tensor-parallel, int8, license:other |
| 2026-09-09 | 609 | 1 | [`Rurbino/MiniMax-H3`](https://huggingface.co/Rurbino/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-20 | 607 | 0 | [`nesoai-qa-org/MiniMaxAI-MiniMax-H3-Image`](https://huggingface.co/nesoai-qa-org/MiniMaxAI-MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-10-09 | 596 | 0 | [`dubin1232/MiniMax-H3`](https://huggingface.co/dubin1232/MiniMax-H3) | image-text-to-video | license:other |
| 2026-10-23 | 589 | 0 | [`Gogotogya/MiniMax-H3`](https://huggingface.co/Gogotogya/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-10 | 579 | 0 | [`Russ1on/MiniMax-H3`](https://huggingface.co/Russ1on/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-10-27 | 579 | 0 | [`gitbigbang/MiniMax-H3`](https://huggingface.co/gitbigbang/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-19 | 578 | 0 | [`Infinix-io/MiniMax-H3-Image`](https://huggingface.co/Infinix-io/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-12 | 557 | 0 | [`Microguy1/MiniMax-H3-Image-DUPLI`](https://huggingface.co/Microguy1/MiniMax-H3-Image-DUPLI) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-26 | 554 | 0 | [`aevionlabs/MiniMax-H3-Image`](https://huggingface.co/aevionlabs/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-09-30 | 547 | 0 | [`Ismailsalman444/MiniMax-H3`](https://huggingface.co/Ismailsalman444/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-12 | 536 | 1 | [`hhq88001/MiniMax-H3-Image`](https://huggingface.co/hhq88001/MiniMax-H3-Image) | text-to-image | diffusion-single-file, comfyui, text-to-image, license:other |
| 2026-09-24 | 532 | 0 | [`1ST-PLACE-WINNER/MiniMax-H3`](https://huggingface.co/1ST-PLACE-WINNER/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-19 | 531 | 0 | [`Kasiura/MiniMax-H3-Image`](https://huggingface.co/Kasiura/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-10-05 | 530 | 0 | [`x-atm-x/MiniMax-H3`](https://huggingface.co/x-atm-x/MiniMax-H3) | image-text-to-video | doi:10.57967/hf/10784, license:other |
| 2026-09-03 | 526 | 1 | [`wudingdeet/MiniMax-H3`](https://huggingface.co/wudingdeet/MiniMax-H3) | image-text-to-video | license:other |
| 2026-10-24 | 520 | 0 | [`lowhigh/MiniMax-H3`](https://huggingface.co/lowhigh/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-23 | 514 | 0 | [`ibyteohdear/Sulphur-3_VBVR_FUSED`](https://huggingface.co/ibyteohdear/Sulphur-3_VBVR_FUSED) | image-to-video | audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-24 | 507 | 0 | [`zouchangcheng/MiniMax-H3`](https://huggingface.co/zouchangcheng/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-15 | 504 | 0 | [`liumouren1314/MiniMax-H3-Image`](https://huggingface.co/liumouren1314/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-10-06 | 470 | 0 | [`dware/MiniMax-H3`](https://huggingface.co/dware/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-24 | 462 | 0 | [`Dima133722/MiniMax-H3-Tiny-ComfyUI`](https://huggingface.co/Dima133722/MiniMax-H3-Tiny-ComfyUI) | text-to-video | diffusion-single-file, video-generation, audio-generation, comfyui, pruning, h3-tiny |
| 2026-11-08 | 455 | 0 | [`chenzs/H3-Latent-Upscaler-3D-BF16`](https://huggingface.co/chenzs/H3-Latent-Upscaler-3D-BF16) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-10-12 | 446 | 1 | [`Codydaoust/MiniMax-H3`](https://huggingface.co/Codydaoust/MiniMax-H3) | image-text-to-video | license:other |
| 2026-10-07 | 425 | 0 | [`pradeepkumar2772/MiniMax-H3`](https://huggingface.co/pradeepkumar2772/MiniMax-H3) | image-text-to-video | license:other |
| 2026-10-10 | 412 | 0 | [`vdaular/MiniMax-H3`](https://huggingface.co/vdaular/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-04 | 375 | 1 | [`OzzyGT/P_H3_Image_sdnq_dynamic_4bit`](https://huggingface.co/OzzyGT/P_H3_Image_sdnq_dynamic_4bit) | text-to-image | image-generation, image-editing, p-h3-image, sdnq, text-to-image, en |
| 2026-09-29 | 360 | 4 | [`t8star/semantic_bridge_T8-comic-combat`](https://huggingface.co/t8star/semantic_bridge_T8-comic-combat) |  | comfyui, semantic-bridge, anime, combat, license:apache-2.0 |
| 2026-10-21 | 358 | 0 | [`naveenma/MiniMax-H3`](https://huggingface.co/naveenma/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-21 | 347 | 0 | [`EclipseMist/Sulphur-3`](https://huggingface.co/EclipseMist/Sulphur-3) |  | license:other |
| 2026-09-28 | 343 | 16 | [`Efficient-Large-Model/SoL-Refiner-LTX-2.5-for-MiniMax-H3`](https://huggingface.co/Efficient-Large-Model/SoL-Refiner-LTX-2.5-for-MiniMax-H3) |  | diffusers:SoLRefinerH3Pipeline |
| 2026-10-19 | 336 | 0 | [`Gavining/Minimax_h3_latent_Upscaler`](https://huggingface.co/Gavining/Minimax_h3_latent_Upscaler) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-09-27 | 331 | 0 | [`aleksyuk/h3-comfy-video`](https://huggingface.co/aleksyuk/h3-comfy-video) |  | comfyui, video, license:other |
| 2026-11-14 | 327 | 1 | [`A1597404395/Minimax_h3_latent_Upscaler`](https://huggingface.co/A1597404395/Minimax_h3_latent_Upscaler) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-11-21 | 322 | 0 | [`siyarajput/MiniMax-H3-Image-Backup`](https://huggingface.co/siyarajput/MiniMax-H3-Image-Backup) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-10-25 | 317 | 0 | [`adamantiumacnt/MiniMax-H3`](https://huggingface.co/adamantiumacnt/MiniMax-H3) | image-text-to-video | license:other |
| 2026-09-21 | 315 | 0 | [`saramara/MiniMax-H3`](https://huggingface.co/saramara/MiniMax-H3) | image-text-to-video | license:other |
| 2026-10-27 | 307 | 0 | [`fkyyy/MiniMax-H3-comfy-r2v-slim`](https://huggingface.co/fkyyy/MiniMax-H3-comfy-r2v-slim) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-24 | 304 | 0 | [`Terrygmx/Sulphur-3`](https://huggingface.co/Terrygmx/Sulphur-3) |  | license:other |
| 2026-11-10 | 298 | 1 | [`toxicdog/MiniMax-H3-Image`](https://huggingface.co/toxicdog/MiniMax-H3-Image) | text-to-image | diffusion-single-file, comfyui, text-to-image, license:other |
| 2026-11-24 | 295 | 0 | [`Felldude/MiniMax-H3-Image-BnB-NF4-Diffusers`](https://huggingface.co/Felldude/MiniMax-H3-Image-BnB-NF4-Diffusers) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-11 | 271 | 1 | [`OzzyGT/minimax_h3_image_sdnq_dynamic_4bit`](https://huggingface.co/OzzyGT/minimax_h3_image_sdnq_dynamic_4bit) | text-to-image | image-generation, image-editing, sdnq, text-to-image, en, license:other |
| 2026-11-21 | 250 | 0 | [`orz99/Sulphur-3`](https://huggingface.co/orz99/Sulphur-3) |  | license:other |
| 2026-10-18 | 246 | 0 | [`AEmotionStudio/H3-RefCap`](https://huggingface.co/AEmotionStudio/H3-RefCap) |  | comfyui, refcap |
| 2026-11-22 | 238 | 0 | [`EllipsesMark/soulfure`](https://huggingface.co/EllipsesMark/soulfure) |  | license:other |
| 2026-11-28 | 238 | 0 | [`Goghor/TE-PK-Minimax-H3`](https://huggingface.co/Goghor/TE-PK-Minimax-H3) |  | comfyui, text-encoder, platos-key, ridge-regression, qwen3.5, gemma4 |
| 2026-10-25 | 220 | 0 | [`Rin247/MiniMax-H3`](https://huggingface.co/Rin247/MiniMax-H3) |  | quantized, mecha, weight-only, diffusers:MiniMaxH3ModularPipeline |
| 2026-11-26 | 187 | 0 | [`D0na1d/Sulphur-3`](https://huggingface.co/D0na1d/Sulphur-3) |  | license:other |
| 2026-10-13 | 185 | 0 | [`Syninlab/Megan-M1`](https://huggingface.co/Syninlab/Megan-M1) | image-text-to-video | license:other |
| 2026-11-26 | 177 | 0 | [`maomao1714/Sulphur-3`](https://huggingface.co/maomao1714/Sulphur-3) |  | license:other |
| 2026-11-27 | 166 | 0 | [`jackxuhaha/Sulphur-3`](https://huggingface.co/jackxuhaha/Sulphur-3) |  | license:other |
| 2026-11-16 | 161 | 9 | [`DiffSynth-Studio/MiniMax-H3-Image-EntroPack`](https://huggingface.co/DiffSynth-Studio/MiniMax-H3-Image-EntroPack) |  |  |
| 2026-11-28 | 117 | 1 | [`hahah33/Sulphur-3`](https://huggingface.co/hahah33/Sulphur-3) |  | license:other |
| 2026-11-16 | 117 | 0 | [`nop60000/MiniMax-H3-Image`](https://huggingface.co/nop60000/MiniMax-H3-Image) | text-to-image | diffusion-single-file, comfyui, text-to-image, license:other |
| 2026-10-27 | 110 | 2 | [`wanyi2026/Minimax-H3-R2VA-Veda-Preview`](https://huggingface.co/wanyi2026/Minimax-H3-R2VA-Veda-Preview) | text-to-video | veda_tile_score_predictor, ref-to-video, video, audio, sparse-attention, block-sparse |
| 2026-11-10 | 92 | 0 | [`nigelimmanuel/h3-swap-models`](https://huggingface.co/nigelimmanuel/h3-swap-models) |  | comfyui, license:other |
| 2026-11-22 | 88 | 0 | [`igorls/universal-conditioner`](https://huggingface.co/igorls/universal-conditioner) |  | diffusion-single-file, comfyui, text-encoder, adapter, qwen-image, license:other |
| 2026-11-27 | 83 | 0 | [`KalponicStudio/MiniMax-H3-Image-Ojon`](https://huggingface.co/KalponicStudio/MiniMax-H3-Image-Ojon) | text-to-image | gguf, image-generation, w4a8, w6a8, comfyui, ojon |
| 2026-11-12 | 82 | 0 | [`alkyum/neverseen-minimax-h3-image`](https://huggingface.co/alkyum/neverseen-minimax-h3-image) |  | gguf |
| 2026-11-07 | 78 | 0 | [`taurusduan/Minimax-H3-VBVR`](https://huggingface.co/taurusduan/Minimax-H3-VBVR) |  | dataset:Video-Reason/VBVR-Pro-SFT-Video, license:apache-2.0 |
| 2026-11-19 | 74 | 5 | [`nihui-szyl/h3-ncnn`](https://huggingface.co/nihui-szyl/h3-ncnn) | image-to-video | h3-ncnn, ncnn, vulkan, license:other |
| 2026-11-11 | 70 | 0 | [`OzzyGT/minimax_h3_image_sdnq_dynamic_8bit`](https://huggingface.co/OzzyGT/minimax_h3_image_sdnq_dynamic_8bit) | text-to-image | image-generation, image-editing, sdnq, text-to-image, en, license:other |
| 2026-11-27 | 69 | 0 | [`KalponicStudio/Molmo2-8B-H3Encoder-Ojon`](https://huggingface.co/KalponicStudio/Molmo2-8B-H3Encoder-Ojon) |  | gguf, molmo2, vlm, text-encoder, comfyui, quantized |
| 2026-11-10 | 67 | 0 | [`cmjones1966/MiniMax-H3-Longvideos`](https://huggingface.co/cmjones1966/MiniMax-H3-Longvideos) | text-to-video | comfyui, comfyui-nodes, minimax, video, audio, not-for-all-audiences |
| 2026-11-16 | 66 | 0 | [`Jinstudio/MiniMax-H3-Image-PE`](https://huggingface.co/Jinstudio/MiniMax-H3-Image-PE) | text-generation | transformers, qwen3_5, image-text-to-text, prompt-expansion, text-to-image, fp4 |
| 2026-11-12 | 64 | 0 | [`yujiepan/minimax-h3-image-tiny-random`](https://huggingface.co/yujiepan/minimax-h3-image-tiny-random) | text-to-image | text-to-image |
| 2026-11-04 | 52 | 0 | [`OzzyGT/P_H3_Image_sdnq_dynamic_8bit`](https://huggingface.co/OzzyGT/P_H3_Image_sdnq_dynamic_8bit) | text-to-image | image-generation, image-editing, p-h3-image, sdnq, text-to-image, en |
| 2026-09-03 | 52 | 17 | [`junchaoh-cs/SolarWM-H3-33B`](https://huggingface.co/junchaoh-cs/SolarWM-H3-33B) |  | pytorch, world-model, video-generation, camera-control, long-horizon-video, arxiv:2609.02886 |
| 2026-11-12 | 49 | 0 | [`tiny-random/minimax-h3-image`](https://huggingface.co/tiny-random/minimax-h3-image) | text-to-image | text-to-image |
| 2026-11-20 | 48 | 0 | [`johndpope/dir-diffusion-h3-dwd`](https://huggingface.co/johndpope/dir-diffusion-h3-dwd) |  | dwd, dir, video-generation, decoder, research, arxiv:2611.22287 |
| 2026-11-23 | 46 | 1 | [`Makdiz/minimax-h3-aoti`](https://huggingface.co/Makdiz/minimax-h3-aoti) |  | aoti, license:other |
| 2026-11-21 | 45 | 1 | [`AXERA-TECH/MiniMax-H3-Image-AX8860`](https://huggingface.co/AXERA-TECH/MiniMax-H3-Image-AX8860) |  |  |
| 2026-11-24 | 44 | 0 | [`Cxrlee/minimax-h3-huihui-abliterated-encoder-4bit-50l`](https://huggingface.co/Cxrlee/minimax-h3-huihui-abliterated-encoder-4bit-50l) | image-text-to-text | transformers, qwen3_vl, image-text-to-text, qwen3-vl, abliterated, nf4 |
| 2026-11-27 | 44 | 0 | [`KalponicStudio/P-H3-Image-Ojon`](https://huggingface.co/KalponicStudio/P-H3-Image-Ojon) | text-to-image | gguf, image-generation, w4a8, comfyui, ojon, quantized |
| 2026-11-10 | 43 | 0 | [`alkyum/neverseen-minimax-h3`](https://huggingface.co/alkyum/neverseen-minimax-h3) |  | gguf |
| 2026-10-18 | 39 | 0 | [`sabi123456/MosaiChunk-H3-Conditioning`](https://huggingface.co/sabi123456/MosaiChunk-H3-Conditioning) |  | comfyui, mosaichunk, raven, conditioning, video-generation, experimental |
| 2026-11-19 | 36 | 0 | [`alibaybay/dualspace-h3-generator`](https://huggingface.co/alibaybay/dualspace-h3-generator) | image-to-video | comfyui, zerogpu, video-generator, rest-api, license:apache-2.0 |
| 2026-11-20 | 35 | 0 | [`bhismaperkasa/d3w4_minimaxh3`](https://huggingface.co/bhismaperkasa/d3w4_minimaxh3) |  |  |
| 2026-10-08 | 35 | 0 | [`opikdeopay/ads-custom-model`](https://huggingface.co/opikdeopay/ads-custom-model) | text-to-image | comfyui, ads-forge, video-generation, text-to-image, ltx-video, krea2 |
| 2026-11-27 | 32 | 0 | [`KalponicStudio/PRISM-H3-Video-Ojon`](https://huggingface.co/KalponicStudio/PRISM-H3-Video-Ojon) | image-to-video | video, comfyui, quantized, ojon, license:other |
| 2026-10-28 | 30 | 0 | [`Granddyser/H3-Steady-Lab`](https://huggingface.co/Granddyser/H3-Steady-Lab) |  | comfyui, video-generation, experimental, license:apache-2.0 |
| 2026-11-19 | 27 | 0 | [`alibaybay/dualspace-h3-clip`](https://huggingface.co/alibaybay/dualspace-h3-clip) |  | comfyui, zerogpu, clip, text-encoder, license:apache-2.0 |
| 2026-11-03 | 25 | 0 | [`TechnoBaptist/P-H3-Image`](https://huggingface.co/TechnoBaptist/P-H3-Image) | text-to-image | text-to-image, image-to-image, image-generation, image-editing, prompt-upsampling, modular-diffusers |
| 2026-11-28 | 25 | 0 | [`zkwr1081/PinkCherry-MiniMax-H3-Reference`](https://huggingface.co/zkwr1081/PinkCherry-MiniMax-H3-Reference) | text-to-video | transformers, reference-mirror, not-for-all-audiences, license:apache-2.0, endpoints_compatible |
| 2026-10-14 | 22 | 0 | [`KENIC-1/Minimax-H3-Latent-Upscaler-BF16-MAXQUALITY`](https://huggingface.co/KENIC-1/Minimax-H3-Latent-Upscaler-BF16-MAXQUALITY) |  | minimax_h3_latent_upscaler, minimax, h3, video-upscaler, latent-upscaler, bf16 |
| 2026-11-27 | 19 | 0 | [`SKYMYTH/PlatoKeys`](https://huggingface.co/SKYMYTH/PlatoKeys) |  | comfyui, plato-keys, ridge, cross-encoder, qwen3-vl, qwen3.5 |
| 2026-09-11 | 19 | 0 | [`zhangtaolab/FungiHelixSeek-H3`](https://huggingface.co/zhangtaolab/FungiHelixSeek-H3) | text-classification | transformers, HelixSeek, text-classification, dna-foundation-model, fungi, genomics |
| 2026-11-12 | 13 | 0 | [`Harsha001/MiniMax-H3-Image-ROCmFPX`](https://huggingface.co/Harsha001/MiniMax-H3-Image-ROCmFPX) | text-to-image | gguf, rocmfpx, rocmfp4, amd, rocm, vulkan |
| 2026-09-03 | 8 | 0 | [`TheMindExpansionNetwork/worldweaver_t2v_Minimax_H3_v2`](https://huggingface.co/TheMindExpansionNetwork/worldweaver_t2v_Minimax_H3_v2) |  |  |
| 2026-10-17 | 7 | 1 | [`Asirus/MiniMax-H3-Ref2VA-PDMD-4NFE-1p0`](https://huggingface.co/Asirus/MiniMax-H3-Ref2VA-PDMD-4NFE-1p0) |  | ref2va, pdmd-4nfe, int8, convrot |
| 2026-09-02 | 7 | 0 | [`TheMindExpansionNetwork/m1nd3xp4nd3r_Minimax_H3_T2V`](https://huggingface.co/TheMindExpansionNetwork/m1nd3xp4nd3r_Minimax_H3_T2V) |  |  |
| 2026-11-29 | 7 | 0 | [`andrewbobrov38/MiniMax-H3`](https://huggingface.co/andrewbobrov38/MiniMax-H3) |  | diffusion-single-file, onnx, gguf |
| 2026-10-23 | 7 | 0 | [`vftfnn/MiniMax-H3-ComfyOrg`](https://huggingface.co/vftfnn/MiniMax-H3-ComfyOrg) |  | diffusion-single-file, comfyui, license:other |
| 2026-10-26 | 6 | 9 | [`Asirus/MiniMax-H3-Ref2VA-NEXORA`](https://huggingface.co/Asirus/MiniMax-H3-Ref2VA-NEXORA) | image-text-to-video | comfyui, ref2va, video-generation, audio-video, int8, convrot |
| 2026-09-02 | 6 | 0 | [`TheMindExpansionNetwork/BudNSpud_T2V_Minimax_H3_v1`](https://huggingface.co/TheMindExpansionNetwork/BudNSpud_T2V_Minimax_H3_v1) |  |  |
| 2026-11-26 | 5 | 0 | [`mimba/minimax-h3`](https://huggingface.co/mimba/minimax-h3) | image-text-to-video | license:other, diffusers:MiniMaxH3ModularPipeline |
| 2026-11-13 | 4 | 0 | [`Agnilis/Timeline-H3-Optimized-Weights`](https://huggingface.co/Agnilis/Timeline-H3-Optimized-Weights) | image-to-video | comfyui, video, license:other |
| 2026-09-03 | 4 | 0 | [`TheMindExpansionNetwork/fyr3_t2v_minimax_h3_v2`](https://huggingface.co/TheMindExpansionNetwork/fyr3_t2v_minimax_h3_v2) |  |  |
| 2026-09-03 | 3 | 0 | [`TheMindExpansionNetwork/stawberryman_t2v_Minimax_H3_v2`](https://huggingface.co/TheMindExpansionNetwork/stawberryman_t2v_Minimax_H3_v2) |  |  |
| 2026-10-27 | 2 | 0 | [`yuanhaiguang/MiniMax-H3-Ref2VA-RunPod-4files`](https://huggingface.co/yuanhaiguang/MiniMax-H3-Ref2VA-RunPod-4files) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-01 | 0 | 0 | [`0001hmnt/H3_Vagina`](https://huggingface.co/0001hmnt/H3_Vagina) |  | not-for-all-audiences |
| 2026-10-21 | 0 | 3 | [`0xSojalSec/Minimax_H3-Anya_Taylor_Joy`](https://huggingface.co/0xSojalSec/Minimax_H3-Anya_Taylor_Joy) |  | license:apache-2.0 |
| 2026-11-11 | 0 | 5 | [`AI-KSK/MiniMax-H3-Image-Full-BF16-ComfyUI`](https://huggingface.co/AI-KSK/MiniMax-H3-Image-Full-BF16-ComfyUI) | text-to-image | comfyui, minimax-h3-image, bf16, unpruned, image-editing, text-to-image |
| 2026-11-01 | 0 | 0 | [`AI-KSK/h3-character-swap-sam-vdn8-323`](https://huggingface.co/AI-KSK/h3-character-swap-sam-vdn8-323) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/h3-hero-shot-qwen21-composite-314`](https://huggingface.co/AI-KSK/h3-hero-shot-qwen21-composite-314) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-action-director-9-presets-318`](https://huggingface.co/AI-KSK/minimax-h3-action-director-9-presets-318) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-character-pose-director-309`](https://huggingface.co/AI-KSK/minimax-h3-character-pose-director-309) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-cn2-video-control-315`](https://huggingface.co/AI-KSK/minimax-h3-cn2-video-control-315) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-depth-video-311`](https://huggingface.co/AI-KSK/minimax-h3-depth-video-311) |  |  |
| 2026-11-12 | 0 | 0 | [`AI-KSK/minimax-h3-digital-human-329`](https://huggingface.co/AI-KSK/minimax-h3-digital-human-329) |  |  |
| 2026-11-14 | 0 | 0 | [`AI-KSK/minimax-h3-image-33b-331`](https://huggingface.co/AI-KSK/minimax-h3-image-33b-331) |  |  |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-keyframe-timeline-two-graphs-300`](https://huggingface.co/AI-KSK/minimax-h3-keyframe-timeline-two-graphs-300) |  |  |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-martial-arts-two-graphs-301`](https://huggingface.co/AI-KSK/minimax-h3-martial-arts-two-graphs-301) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-martial-taomate-305`](https://huggingface.co/AI-KSK/minimax-h3-martial-taomate-305) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-role-swap-reference-edit-313`](https://huggingface.co/AI-KSK/minimax-h3-role-swap-reference-edit-313) |  |  |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-two-stage-three-graphs-296`](https://huggingface.co/AI-KSK/minimax-h3-two-stage-three-graphs-296) |  |  |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-ultra-hd-routes-304`](https://huggingface.co/AI-KSK/minimax-h3-ultra-hd-routes-304) |  |  |
| 2026-11-27 | 0 | 0 | [`AI-KSK/minimax-h3-vbvr-v2-video-reasoning`](https://huggingface.co/AI-KSK/minimax-h3-vbvr-v2-video-reasoning) | image-to-video | comfyui, runninghub, vbvr-v2, video-generation, video-reasoning, license:other |
| 2026-11-02 | 0 | 1 | [`AI-KSK/minimax-h3-video-upscale-six-routes-294`](https://huggingface.co/AI-KSK/minimax-h3-video-upscale-six-routes-294) |  |  |
| 2026-11-02 | 0 | 1 | [`AI-KSK/minimax-h3-voxcpm-digital-human-289`](https://huggingface.co/AI-KSK/minimax-h3-voxcpm-digital-human-289) |  |  |
| 2026-10-17 | 0 | 0 | [`AIxFuneStudio/Bombshell_Bliss_MiniMax_H3`](https://huggingface.co/AIxFuneStudio/Bombshell_Bliss_MiniMax_H3) |  | license:other |
| 2026-10-23 | 0 | 0 | [`AIxFuneStudio/Retro_Futuristic_MiniMax_H3`](https://huggingface.co/AIxFuneStudio/Retro_Futuristic_MiniMax_H3) |  | license:other |
| 2026-11-17 | 0 | 0 | [`ARSADR/mickmumpitz-h3-filmmaking`](https://huggingface.co/ARSADR/mickmumpitz-h3-filmmaking) |  | comfyui, video-generation, anime, filmmaking |
| 2026-11-22 | 0 | 1 | [`AbstractFramework/minimax-h3-4bit`](https://huggingface.co/AbstractFramework/minimax-h3-4bit) | text-to-video | mlx-gen, mlx, mflux, apple-silicon, 4-bit, mixed-q4 |
| 2026-11-22 | 0 | 3 | [`AbstractFramework/minimax-h3-8bit`](https://huggingface.co/AbstractFramework/minimax-h3-8bit) | text-to-video | mlx-gen, mlx, mflux, apple-silicon, 8-bit, mixed-q8-bf16 |
| 2026-11-23 | 0 | 0 | [`AbstractFramework/minimax-h3-bf16`](https://huggingface.co/AbstractFramework/minimax-h3-bf16) | text-to-video | mlx-gen, mlx, mflux, apple-silicon, bf16, video-generation |
| 2026-11-10 | 0 | 0 | [`Allmette/MiniMax-H3-Lite`](https://huggingface.co/Allmette/MiniMax-H3-Lite) |  |  |
| 2026-09-20 | 0 | 0 | [`Andri1987/FaceSwap_MiniMaxH3_REF2VA`](https://huggingface.co/Andri1987/FaceSwap_MiniMaxH3_REF2VA) |  | license:apache-2.0 |
| 2026-11-26 | 0 | 0 | [`Andyson/LongLive-H3`](https://huggingface.co/Andyson/LongLive-H3) | text-to-video | en, zh, license:other |
| 2026-09-27 | 0 | 0 | [`Balkhaev/MiniMax-H3-RunPod`](https://huggingface.co/Balkhaev/MiniMax-H3-RunPod) |  | license:other |
| 2026-11-21 | 0 | 1 | [`BobMcoy/Minimax-H3-Temporal-Latent-Upscaler`](https://huggingface.co/BobMcoy/Minimax-H3-Temporal-Latent-Upscaler) |  |  |
| 2026-10-03 | 0 | 16 | [`Charlietooth/Animatediff_style_Minimax_H3`](https://huggingface.co/Charlietooth/Animatediff_style_Minimax_H3) |  |  |
| 2026-11-26 | 0 | 0 | [`CoachBate/Wuli-art-Gemma4-for-MiniMax-H3-Prompt-Extend-Uncensored`](https://huggingface.co/CoachBate/Wuli-art-Gemma4-for-MiniMax-H3-Prompt-Extend-Uncensored) | text-generation | gguf, ollama, llama.cpp, prompt-enhancement, gemma4, uncensored |
| 2026-11-29 | 0 | 0 | [`Cy-mon/Kaia-MiniMax-H3`](https://huggingface.co/Cy-mon/Kaia-MiniMax-H3) |  |  |
| 2026-11-29 | 0 | 0 | [`Cy-mon/Kaia-MiniMax-H3-Ref2VA`](https://huggingface.co/Cy-mon/Kaia-MiniMax-H3-Ref2VA) |  |  |
| 2026-11-12 | 0 | 3 | [`DeepNeuralNerd/Minimax_H3_Image_Prompt_Upsampler_Uncensored_Heretic`](https://huggingface.co/DeepNeuralNerd/Minimax_H3_Image_Prompt_Upsampler_Uncensored_Heretic) |  | comfyui, prompt-upsampling, p-h3-image, qwen3.5, heretic, int8 |
| 2026-10-31 | 0 | 7 | [`DutchIT/minimax-prompt-enhancer`](https://huggingface.co/DutchIT/minimax-prompt-enhancer) | image-text-to-text | prompt-enhancer, reference-to-video, ollama, qwen3-vl, image-text-to-text, license:apache-2.0 |
| 2026-11-11 | 0 | 1 | [`EllaPriest45/MinimaxH3Image_base`](https://huggingface.co/EllaPriest45/MinimaxH3Image_base) |  |  |
| 2026-09-15 | 0 | 0 | [`EllipsesMark/MiniMax-H3_comfy`](https://huggingface.co/EllipsesMark/MiniMax-H3_comfy) |  |  |
| 2026-11-07 | 0 | 0 | [`EllipsesMark/minimaxh3_characters`](https://huggingface.co/EllipsesMark/minimaxh3_characters) |  | license:apache-2.0 |
| 2026-11-23 | 0 | 0 | [`FardoX/MiniMax-H3-Image-rapido`](https://huggingface.co/FardoX/MiniMax-H3-Image-rapido) | text-to-image | 2-bit, quantized, text-to-image, image-editing, 16gb-gpu, license:other |
| 2026-10-15 | 0 | 1 | [`Felox/e-art`](https://huggingface.co/Felox/e-art) | text-to-image | comfyui, comfyui-workflow, workflow, text-to-image, image-to-image, image-editing |
| 2026-11-02 | 0 | 2 | [`FriendsforHumanity/Pika-H3-Flex-FRef2VA`](https://huggingface.co/FriendsforHumanity/Pika-H3-Flex-FRef2VA) | image-to-video | pika-h3-flex, comfyui, modular-diffusers, video-generation, reference-to-video, license:apache-2.0 |
| 2026-10-22 | 0 | 0 | [`Geargate1/MinimaxH3_Actions`](https://huggingface.co/Geargate1/MinimaxH3_Actions) |  |  |
| 2026-11-03 | 0 | 0 | [`George-Costanza/minimax-h3-reference-files`](https://huggingface.co/George-Costanza/minimax-h3-reference-files) |  |  |
| 2026-09-25 | 0 | 1 | [`Georgiy1108/Georgiy-Max-H3`](https://huggingface.co/Georgiy1108/Georgiy-Max-H3) |  |  |
| 2026-10-16 | 0 | 2 | [`Ghosty-Smoka/MiniMax-H3`](https://huggingface.co/Ghosty-Smoka/MiniMax-H3) |  |  |
| 2026-09-15 | 0 | 5 | [`Gonzaluigi/minimax-h3-refmods`](https://huggingface.co/Gonzaluigi/minimax-h3-refmods) |  |  |
| 2026-10-11 | 0 | 0 | [`He1207/AmanoAkira_Style_MiniMaxH3`](https://huggingface.co/He1207/AmanoAkira_Style_MiniMaxH3) |  | license:apache-2.0 |
| 2026-09-04 | 0 | 0 | [`Heouzen/minimax-h3_sks_noel`](https://huggingface.co/Heouzen/minimax-h3_sks_noel) |  |  |
| 2026-09-04 | 0 | 0 | [`Heouzen/minimax-h3_sks_rikel_r16`](https://huggingface.co/Heouzen/minimax-h3_sks_rikel_r16) |  |  |
| 2026-09-18 | 0 | 0 | [`Hoaschen06135/MINIMAXH3V3_Yz_tar`](https://huggingface.co/Hoaschen06135/MINIMAXH3V3_Yz_tar) |  |  |
| 2026-09-23 | 0 | 0 | [`Hoaschen06135/Minimaxh3HyLan`](https://huggingface.co/Hoaschen06135/Minimaxh3HyLan) |  |  |
| 2026-10-08 | 0 | 1 | [`Ijaadddd/Minimax-h3-mis-insrt`](https://huggingface.co/Ijaadddd/Minimax-h3-mis-insrt) |  | license:apache-2.0 |
| 2026-10-11 | 0 | 2 | [`Ijaadddd/minimax-h3-video-reasoning`](https://huggingface.co/Ijaadddd/minimax-h3-video-reasoning) |  | license:apache-2.0 |
| 2026-10-19 | 0 | 0 | [`Isi99999/Minimax-H3`](https://huggingface.co/Isi99999/Minimax-H3) |  |  |
| 2026-10-16 | 0 | 0 | [`ItBitter/minimaxh3`](https://huggingface.co/ItBitter/minimaxh3) |  | license:apache-2.0 |
| 2026-11-26 | 0 | 0 | [`Jim507735/Minimax-H3-LongVideo`](https://huggingface.co/Jim507735/Minimax-H3-LongVideo) |  |  |
| 2026-09-22 | 0 | 1 | [`Jojocodex/ComfyUI-H3-WushuBridge`](https://huggingface.co/Jojocodex/ComfyUI-H3-WushuBridge) | other | comfyui, custom-nodes, wushu, fighting, semantic-bridge, other |
| 2026-11-10 | 0 | 0 | [`Jx2567/minimax-h3`](https://huggingface.co/Jx2567/minimax-h3) |  | license:unlicense |
| 2026-10-14 | 0 | 6 | [`KENIC-1/minimax_h3_latent_upscaler_3d_fp16_V2`](https://huggingface.co/KENIC-1/minimax_h3_latent_upscaler_3d_fp16_V2) |  |  |
| 2026-09-19 | 0 | 0 | [`KazumaSensei/MiniMax-H3`](https://huggingface.co/KazumaSensei/MiniMax-H3) |  |  |
| 2026-09-25 | 0 | 23 | [`LiseTY/Minimax-H3-ref2v_Anime_2_Realism`](https://huggingface.co/LiseTY/Minimax-H3-ref2v_Anime_2_Realism) |  | license:other |
| 2026-10-13 | 0 | 0 | [`Madaoer-Otaku/Oneira_example_weights`](https://huggingface.co/Madaoer-Otaku/Oneira_example_weights) |  | license:mit |
| 2026-10-30 | 0 | 0 | [`MilaHartmann/mila-minimax-h3`](https://huggingface.co/MilaHartmann/mila-minimax-h3) |  |  |
| 2026-11-29 | 0 | 0 | [`Myii/MiniMax-H3-Ref2VA-42GB`](https://huggingface.co/Myii/MiniMax-H3-Ref2VA-42GB) |  |  |
| 2026-10-15 | 0 | 0 | [`NazGulation/comfyui_model_minimaxH3_V2`](https://huggingface.co/NazGulation/comfyui_model_minimaxH3_V2) |  | onnx |
| 2026-10-15 | 0 | 0 | [`NorbyQWEN/minimax_H3_diffusion_models`](https://huggingface.co/NorbyQWEN/minimax_H3_diffusion_models) |  |  |
| 2026-11-26 | 0 | 0 | [`PYTHAI/MiniMax-H3-fork`](https://huggingface.co/PYTHAI/MiniMax-H3-fork) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-08 | 0 | 6 | [`Plaguekind/H3-ImageEdit`](https://huggingface.co/Plaguekind/H3-ImageEdit) |  |  |
| 2026-10-31 | 0 | 1 | [`Playtime-AI/H3_MOVIES_and_MUSIC_VIDEOS`](https://huggingface.co/Playtime-AI/H3_MOVIES_and_MUSIC_VIDEOS) |  |  |
| 2026-11-09 | 0 | 9 | [`Playtime-AI/MM-H3-Chiaroscuro_Lighting_V2.1`](https://huggingface.co/Playtime-AI/MM-H3-Chiaroscuro_Lighting_V2.1) |  | license:apache-2.0 |
| 2026-09-20 | 0 | 5 | [`Playtime-AI/MM-H3-Chuck_Norris`](https://huggingface.co/Playtime-AI/MM-H3-Chuck_Norris) |  | license:apache-2.0 |
| 2026-11-29 | 0 | 3 | [`Playtime-AI/MM-H3-Cinematic_Lighting`](https://huggingface.co/Playtime-AI/MM-H3-Cinematic_Lighting) |  | license:apache-2.0 |
| 2026-11-28 | 0 | 1 | [`Playtime-AI/MM-H3-Skinny_Fat_Slider`](https://huggingface.co/Playtime-AI/MM-H3-Skinny_Fat_Slider) |  | license:apache-2.0 |
| 2026-09-20 | 0 | 23 | [`Playtime-AI/MM-H3-Weight_Slider`](https://huggingface.co/Playtime-AI/MM-H3-Weight_Slider) |  | license:apache-2.0 |
| 2026-10-12 | 0 | 5 | [`Playtime-AI/Minimax_H3-Shelley_Duvall`](https://huggingface.co/Playtime-AI/Minimax_H3-Shelley_Duvall) |  | license:apache-2.0 |
| 2026-10-12 | 0 | 3 | [`Playtime-AI/Minimax_H3-Zoey_Dechanel`](https://huggingface.co/Playtime-AI/Minimax_H3-Zoey_Dechanel) |  |  |
| 2026-10-31 | 0 | 3 | [`Playtime-AI/Multimax-H3-Split_Tongue`](https://huggingface.co/Playtime-AI/Multimax-H3-Split_Tongue) |  |  |
| 2026-11-10 | 0 | 3 | [`PotatoForge/Minimax-H3-Image-W4A4`](https://huggingface.co/PotatoForge/Minimax-H3-Image-W4A4) | text-to-image | minimax-h3-image, w4a4, quantization, comfyui, text-to-image, license:other |
| 2026-11-14 | 0 | 0 | [`Ptrex666/MiniMax-H3`](https://huggingface.co/Ptrex666/MiniMax-H3) |  |  |
| 2026-09-11 | 0 | 0 | [`Raretutor/Minimax-H3-Prompts-ComfyUI`](https://huggingface.co/Raretutor/Minimax-H3-Prompts-ComfyUI) |  | license:apache-2.0 |
| 2026-11-19 | 0 | 0 | [`Richard-ZZZZZ/ominiwm-h3-av-dmd-iter2795`](https://huggingface.co/Richard-ZZZZZ/ominiwm-h3-av-dmd-iter2795) |  | dmd, audio-video, ominiwm, license:other |
| 2026-11-27 | 0 | 0 | [`SceneWorks/minimax-h3-candle`](https://huggingface.co/SceneWorks/minimax-h3-candle) | text-to-video | candle, gguf-blocks, video-generation, audio-generation, license:other |
| 2026-11-14 | 0 | 1 | [`SceneWorks/minimax-h3-image-pe`](https://huggingface.co/SceneWorks/minimax-h3-image-pe) | text-generation | mlx, minimax-h3-image, prompt-expansion, qwen3_5, candle, quantized |
| 2026-11-21 | 0 | 37 | [`Sentinel7/minimax-h3-image`](https://huggingface.co/Sentinel7/minimax-h3-image) |  |  |
| 2026-11-18 | 0 | 0 | [`SimpleTuner/minimax-h3-image-training-assistant-v4`](https://huggingface.co/SimpleTuner/minimax-h3-image-training-assistant-v4) |  |  |
| 2026-11-20 | 0 | 0 | [`StableDiffusionVN/Minimax-H3-Image`](https://huggingface.co/StableDiffusionVN/Minimax-H3-Image) |  | license:apache-2.0 |
| 2026-11-10 | 0 | 1 | [`StillDeadcode/minimax-h3-i8`](https://huggingface.co/StillDeadcode/minimax-h3-i8) | text-to-video | radiance, rocm, amd, rdna4, int8, w8a8 |
| 2026-10-17 | 0 | 0 | [`T0ddy/frame-room-minimax-h3-prompt-mastery-exact`](https://huggingface.co/T0ddy/frame-room-minimax-h3-prompt-mastery-exact) |  |  |
| 2026-11-22 | 0 | 0 | [`TattoodJake/MiniMaxH3-Good-shot`](https://huggingface.co/TattoodJake/MiniMaxH3-Good-shot) |  | license:other |
| 2026-10-22 | 0 | 0 | [`Teddooo/MinimaxH3Hairy`](https://huggingface.co/Teddooo/MinimaxH3Hairy) |  |  |
| 2026-09-24 | 0 | 0 | [`Teddooo/MinimaxH3I2V`](https://huggingface.co/Teddooo/MinimaxH3I2V) |  |  |
| 2026-11-19 | 0 | 0 | [`Tomoali/MiniMax-H3-Image-ryzen-ai-npu`](https://huggingface.co/Tomoali/MiniMax-H3-Image-ryzen-ai-npu) | text-to-image | onnxruntime, onnx, ryzen-ai, npu, int4, minimax-h3-image |
| 2026-09-06 | 0 | 0 | [`Unicuser/minimaxh3`](https://huggingface.co/Unicuser/minimaxh3) |  | license:apache-2.0 |
| 2026-09-15 | 0 | 230 | [`UntMods/FaceSwap_MiniMaxH3_REF2VA`](https://huggingface.co/UntMods/FaceSwap_MiniMaxH3_REF2VA) |  | license:apache-2.0 |
| 2026-11-10 | 0 | 0 | [`VD123DV/MiniMax-H3-h3x`](https://huggingface.co/VD123DV/MiniMax-H3-h3x) |  | not-for-all-audiences, license:other |
| 2026-09-23 | 0 | 0 | [`Varlan97/minimaxh3`](https://huggingface.co/Varlan97/minimaxh3) |  | license:unknown |
| 2026-11-12 | 0 | 1 | [`Walkerb09/Director-demo`](https://huggingface.co/Walkerb09/Director-demo) |  | comfyui, video-generation, ai-filmmaking, vast-ai, license:mit |
| 2026-10-08 | 0 | 0 | [`Wham13/FaceSwap_MiniMaxH3_REF2VA`](https://huggingface.co/Wham13/FaceSwap_MiniMaxH3_REF2VA) |  | license:apache-2.0 |
| 2026-11-02 | 0 | 1 | [`Woovee/h3-prism-dmad-pdmd-runpod`](https://huggingface.co/Woovee/h3-prism-dmad-pdmd-runpod) | image-text-to-video | license:other |
| 2026-11-22 | 0 | 0 | [`Woovee/pi-h3-runpod`](https://huggingface.co/Woovee/pi-h3-runpod) | image-text-to-video | comfyui, distillation, license:other |
| 2026-11-01 | 0 | 0 | [`Woovee/pika-h3-flex-runpod`](https://huggingface.co/Woovee/pika-h3-flex-runpod) | image-text-to-video | comfyui, video-generation, license:other |
| 2026-09-28 | 0 | 0 | [`ZeyuLing/HFTrainer-MiniMax-H3-Base-FL2VA`](https://huggingface.co/ZeyuLing/HFTrainer-MiniMax-H3-Base-FL2VA) | text-to-video | hftrainer, license:other |
| 2026-11-03 | 0 | 0 | [`Zwaigani/minimax-h3`](https://huggingface.co/Zwaigani/minimax-h3) |  |  |
| 2026-11-17 | 0 | 0 | [`alaintural/synctile-h3`](https://huggingface.co/alaintural/synctile-h3) |  | comfyui, comfyui-node, video-upscaling, video-generation, 4k, tiled-diffusion |
| 2026-11-29 | 0 | 0 | [`annahahn/vajunnie-summer-26-minimax-h3-image`](https://huggingface.co/annahahn/vajunnie-summer-26-minimax-h3-image) |  |  |
| 2026-10-17 | 0 | 8 | [`aptech0081/H3-Character-Sheet-Creator`](https://huggingface.co/aptech0081/H3-Character-Sheet-Creator) | image-to-image | comfyui, workflow, character-sheet, image-to-image, en |
| 2026-10-08 | 0 | 0 | [`ascsda/FaceSwap_MiniMaxH3_REF2VA`](https://huggingface.co/ascsda/FaceSwap_MiniMaxH3_REF2VA) |  | license:apache-2.0 |
| 2026-11-23 | 0 | 0 | [`axonlabsai/h3-sift`](https://huggingface.co/axonlabsai/h3-sift) |  | video-generation, audio-video, distillation, svd, low-bit, license:other |
| 2026-11-17 | 0 | 0 | [`ayanoby/hexanima-r2v-packs`](https://huggingface.co/ayanoby/hexanima-r2v-packs) | image-to-video | hexanima, qualcomm, hexagon, npu, android, license:other |
| 2026-09-22 | 0 | 0 | [`boffee/MiniMax-H3-Piper`](https://huggingface.co/boffee/MiniMax-H3-Piper) |  |  |
| 2026-11-06 | 0 | 0 | [`bp-5193/MiniMax-H3`](https://huggingface.co/bp-5193/MiniMax-H3) |  |  |
| 2026-11-18 | 0 | 0 | [`bp-5193/MiniMax-H3-Singularity`](https://huggingface.co/bp-5193/MiniMax-H3-Singularity) |  |  |
| 2026-11-22 | 0 | 0 | [`bp-5193/MiniMax-H3-Small`](https://huggingface.co/bp-5193/MiniMax-H3-Small) |  |  |
| 2026-09-17 | 0 | 0 | [`bumasura/minimax-h3`](https://huggingface.co/bumasura/minimax-h3) |  |  |
| 2026-09-16 | 0 | 0 | [`carrot124/minimaxh3`](https://huggingface.co/carrot124/minimaxh3) |  |  |
| 2026-09-17 | 0 | 0 | [`carrot124/minimaxh3-i2v`](https://huggingface.co/carrot124/minimaxh3-i2v) |  |  |
| 2026-09-17 | 0 | 1 | [`carrot124/minimaxh3-r2v`](https://huggingface.co/carrot124/minimaxh3-r2v) |  |  |
| 2026-09-27 | 0 | 0 | [`cglearned/Minimax_H3_Face_Cut`](https://huggingface.co/cglearned/Minimax_H3_Face_Cut) |  |  |
| 2026-11-22 | 0 | 0 | [`chdp207/h3`](https://huggingface.co/chdp207/h3) |  | not-for-all-audiences |
| 2026-09-27 | 0 | 0 | [`chengxi1014/minimax-h3-comfyui-slim`](https://huggingface.co/chengxi1014/minimax-h3-comfyui-slim) |  | license:other |
| 2026-09-08 | 0 | 1 | [`chfm/redcraft-minimax-h3`](https://huggingface.co/chfm/redcraft-minimax-h3) |  |  |
| 2026-10-05 | 0 | 0 | [`diffusers-modular/minimax-h3-refmod`](https://huggingface.co/diffusers-modular/minimax-h3-refmod) |  | modular-diffusers, video-generation, license:apache-2.0 |
| 2026-09-11 | 0 | 3 | [`drawthingsai/MiniMax-H3`](https://huggingface.co/drawthingsai/MiniMax-H3) | image-text-to-video | license:other |
| 2026-11-20 | 0 | 0 | [`drawthingsai/MiniMax-H3-Image`](https://huggingface.co/drawthingsai/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-28 | 0 | 0 | [`elismasilva/minimax_h3_video_custom_blocks`](https://huggingface.co/elismasilva/minimax_h3_video_custom_blocks) |  |  |
| 2026-10-10 | 0 | 4 | [`epfl-vita/PTD-weights`](https://huggingface.co/epfl-vita/PTD-weights) | text-to-video | video-generation, audio-generation, distillation, few-step, arxiv:2610.11498, license:other |
| 2026-11-02 | 0 | 0 | [`fesvhtr/PGH-minimax-h3-v3b-point-tokens-sanity`](https://huggingface.co/fesvhtr/PGH-minimax-h3-v3b-point-tokens-sanity) | image-to-video |  |
| 2026-11-24 | 0 | 0 | [`funzik/h3`](https://huggingface.co/funzik/h3) |  | not-for-all-audiences |
| 2026-11-23 | 0 | 0 | [`ganbozza/minimaxh3`](https://huggingface.co/ganbozza/minimaxh3) |  |  |
| 2026-10-15 | 0 | 0 | [`genjun/minimax_h3_repackaged`](https://huggingface.co/genjun/minimax_h3_repackaged) |  | en, license:mit |
| 2026-10-28 | 0 | 0 | [`gwd200/minimax-h3-weights`](https://huggingface.co/gwd200/minimax-h3-weights) | image-to-video | comfyui, license:other |
| 2026-11-07 | 0 | 0 | [`haipv0203/minimax-h3-studio`](https://huggingface.co/haipv0203/minimax-h3-studio) |  |  |
| 2026-11-26 | 0 | 0 | [`haubnh/FrameRush-Minimax-H3`](https://huggingface.co/haubnh/FrameRush-Minimax-H3) |  |  |
| 2026-09-07 | 0 | 1 | [`honeysandhu/MinimaxH3`](https://huggingface.co/honeysandhu/MinimaxH3) |  |  |
| 2026-11-19 | 0 | 0 | [`intel-ai/MiniMax-H3-MXFP-Comfy`](https://huggingface.co/intel-ai/MiniMax-H3-MXFP-Comfy) | text-to-video | comfyui, diffusion-single-file, audio-video, quantization, mxfp8, mxfp4 |
| 2026-11-19 | 0 | 0 | [`jameskernedy/h3-pinkcherry-server`](https://huggingface.co/jameskernedy/h3-pinkcherry-server) | feature-extraction | transformers, custom-server, nsfw, reference-to-video, video-with-audio, comfyui |
| 2026-11-17 | 0 | 0 | [`jeffreying/MinimaxH3`](https://huggingface.co/jeffreying/MinimaxH3) |  | license:apache-2.0 |
| 2026-10-30 | 0 | 0 | [`jeon230/Minimax-H3-Dr1000`](https://huggingface.co/jeon230/Minimax-H3-Dr1000) |  |  |
| 2026-11-19 | 0 | 0 | [`jiey-jp/minimax-h3-image-comfy`](https://huggingface.co/jiey-jp/minimax-h3-image-comfy) | text-to-image | comfyui, text-to-image, license:other |
| 2026-09-04 | 0 | 5 | [`jinksa77/Minimax_H3`](https://huggingface.co/jinksa77/Minimax_H3) |  |  |
| 2026-11-11 | 0 | 0 | [`jt6jgy/minimaxh3image`](https://huggingface.co/jt6jgy/minimaxh3image) |  |  |
| 2026-10-25 | 0 | 0 | [`jt6jgy/minimaxh3models`](https://huggingface.co/jt6jgy/minimaxh3models) |  |  |
| 2026-10-22 | 0 | 0 | [`kanye9118/MiniMax-H3-FL2VA`](https://huggingface.co/kanye9118/MiniMax-H3-FL2VA) |  |  |
| 2026-09-09 | 0 | 0 | [`keyoung/MiniMaxH3_SMPL`](https://huggingface.co/keyoung/MiniMaxH3_SMPL) |  |  |
| 2026-10-19 | 0 | 0 | [`khanglam0504/Minimax-H3-Lumio`](https://huggingface.co/khanglam0504/Minimax-H3-Lumio) |  |  |
| 2026-10-06 | 0 | 0 | [`kirk86413/faster-anime-h3`](https://huggingface.co/kirk86413/faster-anime-h3) |  |  |
| 2026-11-24 | 0 | 0 | [`klassas/minimax-h3-image-slim`](https://huggingface.co/klassas/minimax-h3-image-slim) |  |  |
| 2026-09-24 | 0 | 2 | [`kogehek/DaSiWa_MiniMax_H3`](https://huggingface.co/kogehek/DaSiWa_MiniMax_H3) |  | license:other |
| 2026-11-01 | 0 | 0 | [`kylinfires/minimax-h3-rdna2-windows`](https://huggingface.co/kylinfires/minimax-h3-rdna2-windows) |  | amd, rocm, rdna2, gfx1030, windows, stable-diffusion.cpp |
| 2026-11-26 | 0 | 0 | [`linkqpsfa/minimax-h3-i2v-weights`](https://huggingface.co/linkqpsfa/minimax-h3-i2v-weights) |  |  |
| 2026-11-28 | 0 | 0 | [`linkqpsfa/minimax-h3-image-edit-weights`](https://huggingface.co/linkqpsfa/minimax-h3-image-edit-weights) |  |  |
| 2026-11-26 | 0 | 0 | [`linkqpsfa/minimax-h3-unc-i2v-weights`](https://huggingface.co/linkqpsfa/minimax-h3-unc-i2v-weights) |  |  |
| 2026-10-11 | 0 | 0 | [`luoke013/MinimaxH3CinematicRealism`](https://huggingface.co/luoke013/MinimaxH3CinematicRealism) |  |  |
| 2026-09-05 | 0 | 69 | [`malcolmrey/minimaxh3`](https://huggingface.co/malcolmrey/minimaxh3) |  | license:apache-2.0 |
| 2026-11-10 | 0 | 1 | [`manateelazycat/MiniMax-H3-Image-AIPod`](https://huggingface.co/manateelazycat/MiniMax-H3-Image-AIPod) | text-to-image | jetson, sglang, minimax-h3-image, text-to-image, license:other |
| 2026-10-15 | 0 | 1 | [`ml-resources/MiniMax-H3-16G-HiFi`](https://huggingface.co/ml-resources/MiniMax-H3-16G-HiFi) |  | license:other |
| 2026-11-10 | 0 | 2 | [`nativ-community/MiniMax-H3-Image-4bit`](https://huggingface.co/nativ-community/MiniMax-H3-Image-4bit) | text-to-image | mlx-vlm, mlx, minimax-h3-image, image-editing, 4-bit, quantized |
| 2026-11-10 | 0 | 1 | [`nativ-community/MiniMax-H3-Image-8bit`](https://huggingface.co/nativ-community/MiniMax-H3-Image-8bit) | text-to-image | mlx-vlm, mlx, minimax-h3-image, image-editing, 8-bit, quantized |
| 2026-08-31 | 0 | 15 | [`orangesouth/MinimaxH3CinematicRealism`](https://huggingface.co/orangesouth/MinimaxH3CinematicRealism) |  |  |
| 2026-10-12 | 0 | 1 | [`pianzhikuang/world_h3_dense_stage0_SolarWM`](https://huggingface.co/pianzhikuang/world_h3_dense_stage0_SolarWM) | image-to-video | pytorch, world-model, camera-control, dense, stage0, license:other |
| 2026-10-12 | 0 | 0 | [`pianzhikuang/world_h3_dense_stage0_epoch3_minwm`](https://huggingface.co/pianzhikuang/world_h3_dense_stage0_epoch3_minwm) | text-to-video | pytorch, world-model, camera-control, dense, stage0, license:other |
| 2026-10-12 | 0 | 0 | [`pianzhikuang/world_h3_dense_stage1_first_frame_minwm`](https://huggingface.co/pianzhikuang/world_h3_dense_stage1_first_frame_minwm) | image-to-video | pytorch, world-model, camera-control, dense, stage1, license:other |
| 2026-10-21 | 0 | 0 | [`pianzhikuang/world_h3_dense_stage_2_minwm`](https://huggingface.co/pianzhikuang/world_h3_dense_stage_2_minwm) | image-to-video | pytorch, world-model, camera-control, dense, stage2, ode-distillation |
| 2026-10-12 | 0 | 0 | [`pianzhikuang/world_h3_vdn_stage0_SolarWM`](https://huggingface.co/pianzhikuang/world_h3_vdn_stage0_SolarWM) | image-to-video | pytorch, world-model, camera-control, vdn, stage0, license:other |
| 2026-10-12 | 0 | 1 | [`pianzhikuang/world_h3_vdn_stage0_epoch3_minwm`](https://huggingface.co/pianzhikuang/world_h3_vdn_stage0_epoch3_minwm) | text-to-video | pytorch, world-model, camera-control, vdn, stage0, license:other |
| 2026-10-12 | 0 | 1 | [`pianzhikuang/world_h3_vdn_stage_1_first_frame_minwm`](https://huggingface.co/pianzhikuang/world_h3_vdn_stage_1_first_frame_minwm) | image-to-video | pytorch, world-model, camera-control, vdn, stage1, license:other |
| 2026-11-13 | 0 | 0 | [`pinvou/minimax-h3-image-comfyui`](https://huggingface.co/pinvou/minimax-h3-image-comfyui) |  |  |
| 2026-11-22 | 0 | 2 | [`pocis/MiniMax-H3-Video-PixelHead`](https://huggingface.co/pocis/MiniMax-H3-Video-PixelHead) | text-to-video | comfyui, video-generation, pixel-head, pixel-decoder, fastframes, vae |
| 2026-09-13 | 0 | 1 | [`pridewar/ACT-Minimax-H3`](https://huggingface.co/pridewar/ACT-Minimax-H3) |  | license:apache-2.0 |
| 2026-09-20 | 0 | 1 | [`pridewar/BHM-Minimax-H3`](https://huggingface.co/pridewar/BHM-Minimax-H3) |  | license:apache-2.0 |
| 2026-09-13 | 0 | 1 | [`pridewar/BM-Minimax-H3`](https://huggingface.co/pridewar/BM-Minimax-H3) |  | license:apache-2.0 |
| 2026-09-12 | 0 | 1 | [`pridewar/NAFASP-Minimax-H3`](https://huggingface.co/pridewar/NAFASP-Minimax-H3) |  | license:apache-2.0 |
| 2026-10-03 | 0 | 0 | [`r232e2/MinimaxH3`](https://huggingface.co/r232e2/MinimaxH3) |  |  |
| 2026-09-23 | 0 | 0 | [`rdvl89/cumshot-minimaxh3`](https://huggingface.co/rdvl89/cumshot-minimaxh3) |  | license:apache-2.0 |
| 2026-09-08 | 0 | 1 | [`sinatra-rd/real-dream-minimax-h3`](https://huggingface.co/sinatra-rd/real-dream-minimax-h3) |  |  |
| 2026-09-08 | 0 | 9 | [`smart-bobo/MiniMax-H3`](https://huggingface.co/smart-bobo/MiniMax-H3) |  | license:cc-by-4.0 |
| 2026-09-17 | 0 | 0 | [`smith1302/Minimaxh3`](https://huggingface.co/smith1302/Minimaxh3) |  |  |
| 2026-09-07 | 0 | 0 | [`songyu123/minimax_h3_worship_it_v_0.6`](https://huggingface.co/songyu123/minimax_h3_worship_it_v_0.6) |  | license:mit |
| 2026-11-10 | 0 | 0 | [`stimi/minimax-h3-lite-api`](https://huggingface.co/stimi/minimax-h3-lite-api) | image-text-to-video | reference-to-video, lip-sync, audio-to-video, api, apimodels, en |
| 2026-10-21 | 0 | 2 | [`supermind/Minimax-H3-tiled-upsampler`](https://huggingface.co/supermind/Minimax-H3-tiled-upsampler) |  |  |
| 2026-11-25 | 0 | 1 | [`tanglei4423/minimaxH3`](https://huggingface.co/tanglei4423/minimaxH3) |  | license:other |
| 2026-10-07 | 0 | 4 | [`tsolful/minimaxh3_tests`](https://huggingface.co/tsolful/minimaxh3_tests) |  |  |
| 2026-09-10 | 0 | 2 | [`tubbymeatball/MinimaxH3-CumWalk`](https://huggingface.co/tubbymeatball/MinimaxH3-CumWalk) |  |  |
| 2026-09-29 | 0 | 0 | [`vftfnn/h3-3d-t48`](https://huggingface.co/vftfnn/h3-3d-t48) |  |  |
| 2026-09-30 | 0 | 0 | [`vftfnn/h3-t53`](https://huggingface.co/vftfnn/h3-t53) |  |  |
| 2026-09-30 | 0 | 0 | [`vidGen654/minimax-h3-r2v-comfyui`](https://huggingface.co/vidGen654/minimax-h3-r2v-comfyui) |  |  |
| 2026-11-12 | 0 | 0 | [`vml12/MiniMax-H3-Ext`](https://huggingface.co/vml12/MiniMax-H3-Ext) |  |  |
| 2026-11-08 | 0 | 7 | [`vyrekai/Viggle-Remake-Easy-ComfyUI`](https://huggingface.co/vyrekai/Viggle-Remake-Easy-ComfyUI) | video-to-video | comfyui, workflow, viggle, license:mit |
| 2026-10-14 | 0 | 0 | [`xiaosuanweilai/MiniMax-H3`](https://huggingface.co/xiaosuanweilai/MiniMax-H3) |  | license:apache-2.0 |
| 2026-10-20 | 0 | 1 | [`xiaoxiong-one/minimax-h3-xiaoxiong`](https://huggingface.co/xiaoxiong-one/minimax-h3-xiaoxiong) |  |  |
| 2026-10-28 | 0 | 0 | [`xxnuo/MiniMax-H3-Sol`](https://huggingface.co/xxnuo/MiniMax-H3-Sol) |  | video-generation, model-mirror, license:other |
| 2026-09-17 | 0 | 0 | [`xxx1311/minimax-h3`](https://huggingface.co/xxx1311/minimax-h3) |  |  |
| 2026-09-17 | 0 | 2 | [`yang1975/MinimaxH3_Actions`](https://huggingface.co/yang1975/MinimaxH3_Actions) |  |  |
| 2026-11-03 | 0 | 5 | [`yeowon/MiniMax-H3-Rung-Omega`](https://huggingface.co/yeowon/MiniMax-H3-Rung-Omega) | image-to-video | comfyui, video-generation, diffusion-transformer, quantization, ternary, balanced-base3 |
| 2026-11-02 | 0 | 1 | [`yj0942/H3MD-Director`](https://huggingface.co/yj0942/H3MD-Director) |  | comfyui, video, long-video, workflow, license:agpl-3.0 |
| 2026-11-24 | 0 | 0 | [`yj0942/H3MD-Expression`](https://huggingface.co/yj0942/H3MD-Expression) |  | comfyui, liveportrait, facial-expression, refmod, license:agpl-3.0 |
| 2026-11-03 | 0 | 0 | [`yuanhaiguang/minimax-h3-slim`](https://huggingface.co/yuanhaiguang/minimax-h3-slim) |  | license:other |
| 2026-10-31 | 0 | 1 | [`yxmmhkd/minimax-h3-models`](https://huggingface.co/yxmmhkd/minimax-h3-models) |  |  |
| 2026-11-23 | 0 | 0 | [`z1771485039/minimax-h3-ref2va-bundle`](https://huggingface.co/z1771485039/minimax-h3-ref2va-bundle) |  | comfyui, license:other |

## 说明

- **15-镜像转载与其它**：多为同名镜像、个人备份、或尚未细分类的仓；使用前请核对 `base_model` 与文件哈希。
- **12-题材角色 LoRA**：含 NSFW / 名人向适配器，仅作索引，不代表推荐。
- 新增仓的分类由仓名/标签关键词自动归类（上一版已收录仓沿用原分类），个别仓可能归类偏差，以卡页为准。
- 快照文件：`hf_last3m.json`（同日 API 导出，按本页分类与下载量排序）。
