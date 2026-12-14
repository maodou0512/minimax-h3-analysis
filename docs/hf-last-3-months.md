# Hugging Face 近 3 个月 MiniMax H3 相关仓完整清单

> 覆盖窗口：**2026-09-14 → 2026-12-14**（滚动 3 个月；官方基座 `MiniMaxAI/MiniMax-H3` 与 `Comfy-Org/MiniMax-H3` 为锚点保留）。
> 收录：**1457** 个 HF 模型仓（Hub API 检索 + 关键词过滤）。
> `创建日` = `createdAt`；`下载量/Likes` 为抓取快照（2026-12-14），会随时间变化。
> 选型与硬件详解见 [community-versions.md](community-versions.md)；本页追求**近 3 个月全量索引**。
> 官方开源公告日：**2026-08-03**；图像模型 MiniMax-H3-Image 仓建于 2026-11-03。
> 检索方法沿用 2026-11-30 版：`search=` 关键词（MiniMax-H3 / minimax_h3 / FastH3 / H3-GGUF / H3-NVFP4 / H3-LoRA / H3-Turbo / H3-ControlNet / H3-MLX / H3-int8 / H3-fp8 / H3-SVDQuant / H3-Fun / MiniMax-H3-Image 等）+ `filter=` 标签（`minimax-h3`、`fasth3`、`base_model:MiniMaxAI/MiniMax-H3`），全部分页到底；对上一版已收录、本次搜索漏检的仓逐个直连核验（恢复 74 仓）；排除同名非视频仓。

## 自 2026-12-07 快照以来的变化

- 上一版 **1454** 仓（窗口 09-07 → 12-07）→ 本版 **1457** 仓（净增 **+3**）；窗口前移到 2026-09-14，**因 `createdAt` 早于 09-14 而移出 81 仓**（两个官方锚点除外）。
- 新收录 **97** 仓。
- 直连 API 返回 401（已删除/转私有）而剔除：**13** 仓（`taurusduan/Minimax-H3-Turbo-Fusion`、`supermansundies/Minimax-H3-Image-Pose-Transfer-Lora`、`Playtime-AI/MM-H3-Amazon_Position_BETA`、`Playtime-AI/Minimax-H3-Tit_Fuck`、`Playtime-AI/Minimax_H3-Zoey_Dechanel`、`Playtime-AI/Minimax_H3-Shelley_Duvall`、`Playtime-AI/MM-H3-Chiaroscuro_Lighting_V2.1`、`Playtime-AI/MM-H3-Cinematic_Lighting`、`Playtime-AI/MM-H3-Weight_Slider`、`Playtime-AI/MM-H3-Skinny_Fat_Slider`、`Playtime-AI/MM-H3-Chuck_Norris`、`Playtime-AI/H3_MOVIES_and_MUSIC_VIDEOS`、`Playtime-AI/Multimax-H3-Split_Tongue`）。
- 值得关注（新仓，按下载量）：
  - [`sfumato-ai/AnyFlow2-H3-safetensors`](https://huggingface.co/sfumato-ai/AnyFlow2-H3-safetensors)（2026-12-07，下载 32767，Likes 4）
  - [`CCP6/DopeRef`](https://huggingface.co/CCP6/DopeRef)（2026-12-10，下载 10713，Likes 38）
  - [`MobiusDevelopment/MiniMax-H3-Uncensored-Q4_K_M`](https://huggingface.co/MobiusDevelopment/MiniMax-H3-Uncensored-Q4_K_M)（2026-12-07，下载 10610，Likes 3）
  - [`TensorForger/Steppe-H3-Video`](https://huggingface.co/TensorForger/Steppe-H3-Video)（2026-12-08，下载 9895，Likes 19）
  - [`Comfy-Org/SenseNova-Realita`](https://huggingface.co/Comfy-Org/SenseNova-Realita)（2026-12-10，下载 2959，Likes 28）
  - [`di7-556-ai/hyperflow-h3-flash`](https://huggingface.co/di7-556-ai/hyperflow-h3-flash)（2026-12-09，下载 1675，Likes 0）
  - [`aaaaxiaoxu/Ascend-H3`](https://huggingface.co/aaaaxiaoxu/Ascend-H3)（2026-12-08，下载 1427，Likes 6）
  - [`cokeadrink/h3-10eros-v1-hybrid-int8`](https://huggingface.co/cokeadrink/h3-10eros-v1-hybrid-int8)（2026-12-07，下载 1355，Likes 0）
  - [`n4than101/Minimax-h3_Singularity`](https://huggingface.co/n4than101/Minimax-h3_Singularity)（2026-12-12，下载 1090，Likes 0）
  - [`ibyteohdear/Sulphur-3-tri-turbo_216`](https://huggingface.co/ibyteohdear/Sulphur-3-tri-turbo_216)（2026-12-05，下载 920，Likes 0）
- 分类为关键词自动归类（旧仓沿用原分类），个别仓可能偏差，以卡页为准；同名非视频/非 H3 仓可能混入，以卡页为准。

## 分类统计

| 类别 | 数量 | 较 12-07 |
| --- | ---: | ---: |
| 01-官方基座 | 3 | +0 |
| 02-Comfy官方生态重打包 | 3 | +1 |
| 03-量化与剪枝权重 | 126 | +6 |
| 04-GGUF量化 | 88 | +2 |
| 05-Turbo少步加速 | 171 | -7 |
| 06-加速LoRA-Acc | 9 | +0 |
| 07-FastH3蒸馏 | 57 | +0 |
| 08-ControlNet控制 | 5 | +1 |
| 09-风格题材LoRA | 345 | +6 |
| 10-Apple-MLX | 49 | +0 |
| 11-组件-VAE-TE-提示器 | 61 | -2 |
| 12-题材角色LoRA含NSFW | 65 | -9 |
| 13-微调合并实验 | 80 | +16 |
| 14-工作流工具箱 | 26 | +1 |
| 15-镜像转载与其它 | 369 | -12 |
| **合计** | **1457** | **+3** |

## 完整分表

### 01-官方基座

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-07-28 | 5971605 | 7252 | [`MiniMaxAI/MiniMax-H3`](https://huggingface.co/MiniMaxAI/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-03 | 1112612 | 1649 | [`MiniMaxAI/MiniMax-H3-Image`](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-08 | 6520 | 105 | [`MiniMaxAI/MiniMax-H3-Image-PE`](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image-PE) | text-generation | transformers, qwen3_5, image-text-to-text, prompt-expansion, text-to-image, fp4 |

### 02-Comfy官方生态重打包

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-07-30 | 33732660 | 2830 | [`Comfy-Org/MiniMax-H3`](https://huggingface.co/Comfy-Org/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-08 | 6052515 | 577 | [`Comfy-Org/MiniMax-H3-Image`](https://huggingface.co/Comfy-Org/MiniMax-H3-Image) | text-to-image | diffusion-single-file, comfyui, text-to-image, license:other |
| 2026-12-10 | 2959 | 28 | [`Comfy-Org/SenseNova-Realita`](https://huggingface.co/Comfy-Org/SenseNova-Realita) |  | diffusion-single-file, comfyui, license:other |

### 03-量化与剪枝权重

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-11-29 | 1214311 | 38 | [`sfumato-ai/MiniMax-H3-INT4`](https://huggingface.co/sfumato-ai/MiniMax-H3-INT4) | image-to-video | minimax-h3-image, video-generation, audio-video-generation, text-to-image, int4, w4a8 |
| 2026-09-22 | 327737 | 142 | [`Winnougan/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI`](https://huggingface.co/Winnougan/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI) | image-to-video | comfyui, video-generation, image-to-video, text-to-video, model-merge, quantization |
| 2026-12-02 | 286403 | 8 | [`sfumato-ai/MiniMax-H3-NVFP4`](https://huggingface.co/sfumato-ai/MiniMax-H3-NVFP4) | image-to-video | minimax-h3-image, video-generation, audio-video-generation, text-to-image, nvfp4, fp4 |
| 2026-11-07 | 156288 | 58 | [`BennyDaBall/HyperFlow-H3-Flash-INT8-ComfyUI`](https://huggingface.co/BennyDaBall/HyperFlow-H3-Flash-INT8-ComfyUI) | image-text-to-video | hyperflow-h3, comfyui, int8, convrot, unofficial, audio-video-generation |
| 2026-10-21 | 100549 | 38 | [`WAS/Minimax-h3_Singularity_v2_pruned`](https://huggingface.co/WAS/Minimax-h3_Singularity_v2_pruned) | image-to-video | comfyui, video-generation, text-to-video, image-to-video, reference-to-video, pruned |
| 2026-11-10 | 66714 | 40 | [`unsloth/MiniMax-H3-Image-FP8`](https://huggingface.co/unsloth/MiniMax-H3-Image-FP8) | text-to-image | fp8, int8, unsloth, quantized, image-generation, image-editing |
| 2026-12-06 | 56442 | 0 | [`sfumato-ai/Viggle-Remake-INT4`](https://huggingface.co/sfumato-ai/Viggle-Remake-INT4) | video-to-video | viggle-remake, video-editing, character-replacement, video-to-video, int4, w4a8 |
| 2026-11-15 | 45045 | 44 | [`tuanlai001/H3-IMAGE-PE-HERETIC-NVFP4-COMFYUI`](https://huggingface.co/tuanlai001/H3-IMAGE-PE-HERETIC-NVFP4-COMFYUI) | text-generation | diffusion-single-file, prompt-expansion, text-to-image, fp4, sglang, text-generation |
| 2026-12-06 | 39093 | 0 | [`sfumato-ai/Viggle-Remake-NVFP4`](https://huggingface.co/sfumato-ai/Viggle-Remake-NVFP4) | video-to-video | viggle-remake, video-editing, character-replacement, video-to-video, nvfp4, fp4 |
| 2026-11-24 | 34711 | 7 | [`n3k0d3v/Sulphur3-INT8-ConvRot`](https://huggingface.co/n3k0d3v/Sulphur3-INT8-ConvRot) | text-to-video | sulphur-3, int8, convrot, comfyui, text-to-video, image-to-video |
| 2026-11-10 | 27557 | 16 | [`LSDJesus/MiniMax-H3-Image-fp8-nvfp4`](https://huggingface.co/LSDJesus/MiniMax-H3-Image-fp8-nvfp4) | text-to-image | diffusion-single-file, comfyui, fp8, nvfp4, text-to-image, image-editing |
| 2026-11-13 | 26586 | 8 | [`BennyDaBall/MiniMax-H3-Image-ComfyUI-NVFP4`](https://huggingface.co/BennyDaBall/MiniMax-H3-Image-ComfyUI-NVFP4) | text-to-image | diffusion-single-file, comfyui, nvfp4, quantized, image-editing, blackwell |
| 2026-11-15 | 18219 | 5 | [`BennyDaBall/HyperFlow-H3-Flash-NVFP4-ComfyUI`](https://huggingface.co/BennyDaBall/HyperFlow-H3-Flash-NVFP4-ComfyUI) | text-to-video | diffusion-single-file, comfyui, nvfp4, quantized, text-to-video, image-to-video |
| 2026-10-22 | 16281 | 27 | [`Abiray/Minimax-h3-Singularity-V2-Pruned`](https://huggingface.co/Abiray/Minimax-h3-Singularity-V2-Pruned) | image-to-video | text-to-video, image-to-video, comfyui, int8, w4a8, quantized |
| 2026-10-19 | 15825 | 3 | [`robertbschuette/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI`](https://huggingface.co/robertbschuette/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI) | image-to-video | comfyui, video-generation, image-to-video, text-to-video, model-merge, quantization |
| 2026-09-28 | 11886 | 38 | [`QuantFunc/Minimax-H3-Quantfunc-4bit`](https://huggingface.co/QuantFunc/Minimax-H3-Quantfunc-4bit) | text-to-video | custom_minimax_h3, video-generation, text-to-video, image-to-video, audio-video-generation, quantized |
| 2026-11-25 | 10868 | 4 | [`Jianqiao1/MiniMax-H3-Image-Lossless-Pruned-ComfyUI`](https://huggingface.co/Jianqiao1/MiniMax-H3-Image-Lossless-Pruned-ComfyUI) | text-to-image | quantized, stable-diffusion.cpp, image-generation, image-editing, text-to-image, license:other |
| 2026-09-30 | 10462 | 9 | [`binglingzhimeng/minimax_h3_hybrid_fl2va_ref2va_b25-49_w6a8`](https://huggingface.co/binglingzhimeng/minimax_h3_hybrid_fl2va_ref2va_b25-49_w6a8) | image-to-video | text-to-video, image-to-video, audio-video-generation, comfyui, hybrid, w6a8 |
| 2026-11-02 | 9906 | 1 | [`taurusduan/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI`](https://huggingface.co/taurusduan/Cobijada_Minimax-H3_Hybrid_Pruned_ComfyUI) | image-to-video | comfyui, video-generation, image-to-video, text-to-video, model-merge, quantization |
| 2026-09-28 | 9257 | 1 | [`binglingzhimeng/minimax_h3_hybrid_fl2va_ref2va_b25-49_w4a8_mixed`](https://huggingface.co/binglingzhimeng/minimax_h3_hybrid_fl2va_ref2va_b25-49_w4a8_mixed) | image-to-video | text-to-video, image-to-video, audio-video-generation, comfyui, hybrid, w4a8 |
| 2026-11-25 | 9155 | 6 | [`tuanlai001/Gemma4-for-MiniMax-H3-Prompt-Extend-Heretic`](https://huggingface.co/tuanlai001/Gemma4-for-MiniMax-H3-Prompt-Extend-Heretic) | text-generation | diffusion-single-file, prompt-enhancement, comfyui, nvfp4, int8, text-generation |
| 2026-11-12 | 6473 | 9 | [`yichengup/minimax_h3-tyc-zs05-ltxqnorm-int8-convrot`](https://huggingface.co/yichengup/minimax_h3-tyc-zs05-ltxqnorm-int8-convrot) | image-to-video | comfyui, int8, image-to-video, audio-video, license:other |
| 2026-11-19 | 6442 | 4 | [`H3-Tiny/MiniMax-H3-Tiny-17B-Pruned-Ref2VA`](https://huggingface.co/H3-Tiny/MiniMax-H3-Tiny-17B-Pruned-Ref2VA) | text-to-video | video-generation, audio-generation, reference-to-video, pruning, h3-tiny, text-to-video |
| 2026-10-22 | 5803 | 3 | [`indhic-ai/Minimax-h3_Singularity_v2_pruned`](https://huggingface.co/indhic-ai/Minimax-h3_Singularity_v2_pruned) | image-to-video | comfyui, int8, convrot, pruned, reference-to-video, image-to-video |
| 2026-09-30 | 3715 | 11 | [`szwagros/SoL-Refiner-LTX-2.5-H3-int8-convrot`](https://huggingface.co/szwagros/SoL-Refiner-LTX-2.5-H3-int8-convrot) | video-to-video | video, video-to-video, upscaling, ltx-2.5, int8, convrot |
| 2026-11-20 | 3708 | 7 | [`H3-Tiny/MiniMax-H3-Tiny-17B-Pruned-FL2VA`](https://huggingface.co/H3-Tiny/MiniMax-H3-Tiny-17B-Pruned-FL2VA) | image-to-video | video-generation, audio-generation, image-to-video, text-to-video, first-last-frame, pruning |
| 2026-10-14 | 3433 | 0 | [`intel-ai/MiniMax-H3-MXFP8-CT-AutoRound`](https://huggingface.co/intel-ai/MiniMax-H3-MXFP8-CT-AutoRound) | text-to-video | text-to-video, text-to-audio-video, image-to-video, audio-video-generation, multimodal, mxfp8 |
| 2026-09-16 | 3337 | 11 | [`sandpies/Minimax-H3-fl2va-ref2va-hybrid-unpruned-int8`](https://huggingface.co/sandpies/Minimax-H3-fl2va-ref2va-hybrid-unpruned-int8) |  | comfyui, minimax, video, audio, diffusion, hybrid |
| 2026-11-01 | 3320 | 3 | [`Spectrallic/MiniMax-H3-DMAD-int8-convrot`](https://huggingface.co/Spectrallic/MiniMax-H3-DMAD-int8-convrot) | text-to-video | diffusion-single-file, int8, convrot, dmad, distillation, few-step |
| 2026-11-11 | 3032 | 3 | [`online2311/MiniMax-H3-Image-PE-ComfyUI-NVFP4`](https://huggingface.co/online2311/MiniMax-H3-Image-PE-ComfyUI-NVFP4) | text-generation | comfyui, nvfp4, text-encoder, prompt-expansion, text-to-image, text-generation |
| 2026-12-04 | 2827 | 10 | [`OrientLuna/MiniMini-H3-FL2VA`](https://huggingface.co/OrientLuna/MiniMini-H3-FL2VA) | image-to-video | video-generation, audio-generation, svdquant, quantized, minimini-h3, orbit-x2v |
| 2026-09-15 | 2771 | 1 | [`wukaikevin/MiniMax-H3-Singularity-Ref2VA-NVFP4`](https://huggingface.co/wukaikevin/MiniMax-H3-Singularity-Ref2VA-NVFP4) |  | nvfp4, quantization, video-generation, ref2va, license:apache-2.0 |
| 2026-11-16 | 2628 | 2 | [`ibyteohdear/MiniMax-H3-Pruned-LightX8-hybrid-Fused`](https://huggingface.co/ibyteohdear/MiniMax-H3-Pruned-LightX8-hybrid-Fused) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-21 | 2587 | 0 | [`cokeadrink/minimax-h3-fl2va-pruned-bf16`](https://huggingface.co/cokeadrink/minimax-h3-fl2va-pruned-bf16) | text-to-video | diffusion-single-file, comfyui, bf16, audio-video-generation, text-to-video, license:other |
| 2026-11-10 | 1944 | 4 | [`tsolful/Minimax_H3_Image_INT6_INT4GPTQ`](https://huggingface.co/tsolful/Minimax_H3_Image_INT6_INT4GPTQ) | text-to-image | diffusion-single-file, text-to-image, comfyui, diffusion, minimax-h3-image, int4 |
| 2026-10-27 | 1725 | 0 | [`cokeadrink/minimax-h3-int8-base-ref2va`](https://huggingface.co/cokeadrink/minimax-h3-int8-base-ref2va) | text-to-video | comfyui, runpod, int8, reference-to-video, text-to-video, license:other |
| 2026-11-10 | 1545 | 3 | [`taurusduan/MiniMax-H3-x-Z-Image-hybrid`](https://huggingface.co/taurusduan/MiniMax-H3-x-Z-Image-hybrid) | image-to-video | minimax, z-image, fl2va, ref2va, hybrid, bf16 |
| 2026-09-18 | 1464 | 1 | [`t8star/Meridian-Comfy`](https://huggingface.co/t8star/Meridian-Comfy) | video-to-video | comfyui, meridian, video-to-video, camera-control, int8, convrot |
| 2026-12-07 | 1355 | 0 | [`cokeadrink/h3-10eros-v1-hybrid-int8`](https://huggingface.co/cokeadrink/h3-10eros-v1-hybrid-int8) |  | runpod, model-cache, license:other |
| 2026-12-12 | 1090 | 0 | [`n4than101/Minimax-h3_Singularity`](https://huggingface.co/n4than101/Minimax-h3_Singularity) | image-to-video | video-generation, text-to-video, image-to-video, video-to-video, reference-to-video, comfyui |
| 2026-11-16 | 1055 | 1 | [`AIModelMaestro/MiniMax-H3-Image-NVFP4`](https://huggingface.co/AIModelMaestro/MiniMax-H3-Image-NVFP4) | text-to-image | comfyui, nvfp4, quantized, text-to-image, image-to-image, image-editing |
| 2026-11-20 | 965 | 4 | [`hoidhxd/HyperFlow-H3-Flash-INT8-ComfyUI-Hybrid`](https://huggingface.co/hoidhxd/HyperFlow-H3-Flash-INT8-ComfyUI-Hybrid) | image-text-to-video | hyperflow-h3, comfyui, int8, convrot, hybrid-model, unofficial |
| 2026-11-30 | 645 | 0 | [`ibyteohdear/10Eros_Max_raw_v1.0_ref2va`](https://huggingface.co/ibyteohdear/10Eros_Max_raw_v1.0_ref2va) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-11-22 | 607 | 0 | [`MIHUJIOUY/MiniMax-H3-FP4`](https://huggingface.co/MIHUJIOUY/MiniMax-H3-FP4) | image-to-video | text-to-video, image-to-video, nvfp4, fp4, blackwell, quantized |
| 2026-10-22 | 589 | 7 | [`Winnougan/MiniMax-H3-PTD-LoRAs-Quantized-ComfyUI`](https://huggingface.co/Winnougan/MiniMax-H3-PTD-LoRAs-Quantized-ComfyUI) |  | lora, comfyui, video-generation, audio-video, few-step, distillation |
| 2026-12-04 | 467 | 5 | [`OrientLuna/MiniMini-H3-Ref2VA`](https://huggingface.co/OrientLuna/MiniMini-H3-Ref2VA) | video-to-video | video-generation, audio-generation, reference-to-video, svdquant, quantized, minimini-h3 |
| 2026-12-06 | 460 | 0 | [`informedviewz/Huihui-Qwen3-VL-32B-Instruct-abliterated-Comfy`](https://huggingface.co/informedviewz/Huihui-Qwen3-VL-32B-Instruct-abliterated-Comfy) |  | comfyui, text-encoder, qwen3-vl, int8, license:apache-2.0 |
| 2026-11-01 | 400 | 5 | [`FastVideo/Pika-H3-Flex-NVFP4-QAD`](https://huggingface.co/FastVideo/Pika-H3-Flex-NVFP4-QAD) | image-to-video | video-generation, text-to-audio-video, image-to-video, reference-to-video, fastvideo, pika-h3-flex |
| 2026-12-12 | 384 | 1 | [`IHaBiS/MiniMax-H3-FITQ`](https://huggingface.co/IHaBiS/MiniMax-H3-FITQ) | text-to-video | comfyui, quantization, fitq, int8-convrot, ldlq, gptaq |
| 2026-12-05 | 289 | 1 | [`RationallyPrime/Minimax-h3-Singularity-ref2va-v2-NVFP4`](https://huggingface.co/RationallyPrime/Minimax-h3-Singularity-ref2va-v2-NVFP4) | image-to-video | singularity, nvfp4, quantized, reference-to-video, comfyui, diffusion-single-file |
| 2026-12-06 | 197 | 0 | [`RationallyPrime/Minimax-h3-Singularity-ref2va-v2-Pruned`](https://huggingface.co/RationallyPrime/Minimax-h3-Singularity-ref2va-v2-Pruned) | image-to-video | comfyui, ref2va, pruned, nvfp4, image-to-video, license:other |
| 2026-09-25 | 187 | 0 | [`Ziyaad30/minimax-h3-fp8`](https://huggingface.co/Ziyaad30/minimax-h3-fp8) | text-to-video | minimax, h3, quantization, quantized, fp8, float8 |
| 2026-11-10 | 181 | 1 | [`WaveCut/MiniMax-H3-Image-Pruned`](https://huggingface.co/WaveCut/MiniMax-H3-Image-Pruned) | text-to-image | minimax-h3-image, text-to-image, image-editing, pruned, license:other |
| 2026-11-11 | 180 | 1 | [`EliovpAI/MiniMax-H3-Image-FP8-Paiton-RDNA4`](https://huggingface.co/EliovpAI/MiniMax-H3-Image-FP8-Paiton-RDNA4) | text-to-image | minimax-h3-image, image-editing, fp8, amd, rocm, rdna4 |
| 2026-09-28 | 180 | 16 | [`isichan-ai/MiniMax-H3-FL2VA-norefiner`](https://huggingface.co/isichan-ai/MiniMax-H3-FL2VA-norefiner) |  | comfyui, video-generation, int8, license:other |
| 2026-11-10 | 163 | 7 | [`WaveCut/MiniMax-H3-Image-OrbitQuant-W4A8`](https://huggingface.co/WaveCut/MiniMax-H3-Image-OrbitQuant-W4A8) | text-to-image | orbitquant, w4a8, 4-bit, gptq, quantized, text-to-image |
| 2026-09-24 | 144 | 0 | [`aiinfluencer00/Viggle-Animate-ComfyUI`](https://huggingface.co/aiinfluencer00/Viggle-Animate-ComfyUI) | video-to-video | video-generation, character-replacement, viggle, comfyui, int8, convrot |
| 2026-12-04 | 136 | 0 | [`OrientLuna/MiniMini-H3-Regen2K`](https://huggingface.co/OrientLuna/MiniMini-H3-Regen2K) | video-to-video | super-resolution, regen2k, svdquant, cjk-text-preservation, minimini-h3, orbit-x2v |
| 2026-11-15 | 131 | 1 | [`EliovpAI/MiniMax-H3-FP8-Paiton-RDNA4`](https://huggingface.co/EliovpAI/MiniMax-H3-FP8-Paiton-RDNA4) | text-to-video | paiton, video-generation, audio-video-generation, reference-to-video, amd, rocm |
| 2026-12-12 | 124 | 0 | [`IHaBiS/MiniMax-H3-Image-FITQ`](https://huggingface.co/IHaBiS/MiniMax-H3-Image-FITQ) | text-to-image | comfyui, quantization, fitq, int8-convrot, ldlq, gptaq |
| 2026-12-06 | 109 | 3 | [`HelioAI/Helio-MiniMax-H3-Ultra`](https://huggingface.co/HelioAI/Helio-MiniMax-H3-Ultra) | text-to-video | helioai, text-to-video, image-to-video, audio-video-generation, synchronized-audio-video, fl2va |
| 2026-11-10 | 100 | 2 | [`prithivMLmods/MiniMax-H3-Image-PE-NVFP4-MTP-Repacked`](https://huggingface.co/prithivMLmods/MiniMax-H3-Image-PE-NVFP4-MTP-Repacked) | image-text-to-text | transformers, qwen3_5, image-text-to-text, mtp, speculative-decoding, text-generation-inference |
| 2026-10-06 | 96 | 0 | [`zzdfildd/Viggle-Animate-ComfyUI`](https://huggingface.co/zzdfildd/Viggle-Animate-ComfyUI) | video-to-video | video-generation, character-replacement, viggle, comfyui, int8, convrot |
| 2026-09-23 | 79 | 0 | [`kato96/Viggle-Animate-ComfyUI`](https://huggingface.co/kato96/Viggle-Animate-ComfyUI) | video-to-video | video-generation, character-replacement, viggle, comfyui, int8, convrot |
| 2026-12-12 | 52 | 0 | [`Xylolabs/MiniMax-H3-Image-Tenstorrent-Tensix`](https://huggingface.co/Xylolabs/MiniMax-H3-Image-Tenstorrent-Tensix) | text-to-image | tenstorrent, tensix, quantized, bfloat8_b, bfloat4_b, text-to-image |
| 2026-11-02 | 44 | 2 | [`FastVideo/Pika-H3-Flex-NVFP4-FP4Attn-QAD`](https://huggingface.co/FastVideo/Pika-H3-Flex-NVFP4-FP4Attn-QAD) | image-to-video | video-generation, text-to-audio-video, image-to-video, reference-to-video, fastvideo, pika-h3-flex |
| 2026-10-07 | 38 | 2 | [`ai-server-mgr/MiniMax-H3-SDNQ-uint4`](https://huggingface.co/ai-server-mgr/MiniMax-H3-SDNQ-uint4) | image-text-to-video | sdnq, uint4, quantized, text-to-audio-video, image-to-audio-video, reference-to-audio-video |
| 2026-11-11 | 34 | 0 | [`SD-Next/MiniMax-H3-Image-SDNQ-uint4-svd-hadamard-dynamic`](https://huggingface.co/SD-Next/MiniMax-H3-Image-SDNQ-uint4-svd-hadamard-dynamic) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, sdnq, quantization |
| 2026-10-25 | 30 | 0 | [`lightweight/MiniMax-H3-Pruned-full`](https://huggingface.co/lightweight/MiniMax-H3-Pruned-full) | image-to-video | pruned, mirror, image-to-video, license:other |
| 2026-10-15 | 28 | 2 | [`az420/MiniMax-H3-Pruned-INT8-Image-Training-Fused`](https://huggingface.co/az420/MiniMax-H3-Pruned-INT8-Image-Training-Fused) |  | diffusion-single-file, image-training, lora, license:other |
| 2026-10-27 | 27 | 1 | [`ParisNeo/MiniMax-H3-FL2VA-FP8`](https://huggingface.co/ParisNeo/MiniMax-H3-FL2VA-FP8) | image-to-video | vllm, vllm-omni, fp8, text-to-video, image-to-video, minimax |
| 2026-12-11 | 22 | 0 | [`colinb83/SenseNova-Realita-V1.0-NVFP4`](https://huggingface.co/colinb83/SenseNova-Realita-V1.0-NVFP4) | image-to-video | nvfp4, blackwell, lightx2v, talking-head, audio-driven, image-to-video |
| 2026-10-28 | 18 | 0 | [`addlabsviral/minimax-h3-fp8`](https://huggingface.co/addlabsviral/minimax-h3-fp8) |  | license:other, diffusers:MiniMaxH3ModularPipeline |
| 2026-12-09 | 15 | 0 | [`linkqpsfa/qwen3vl-32b-heretic-h3-nvfp4-weights`](https://huggingface.co/linkqpsfa/qwen3vl-32b-heretic-h3-nvfp4-weights) |  | comfyui, text-encoder, qwen3-vl, nvfp4, not-for-all-audiences, license:apache-2.0 |
| 2026-12-08 | 13 | 0 | [`suryatmodulus/P-Image-OSS`](https://huggingface.co/suryatmodulus/P-Image-OSS) | text-to-image | text-to-image, image-to-image, image-generation, image-editing, prompt-upsampling, modular-diffusers |
| 2026-12-13 | 13 | 0 | [`ibyteohdear/Sulphur-3-I-fuse-mike-t-v2`](https://huggingface.co/ibyteohdear/Sulphur-3-I-fuse-mike-t-v2) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-09 | 10 | 1 | [`Ziyaad30/MiniMax-H3-Pruned`](https://huggingface.co/Ziyaad30/MiniMax-H3-Pruned) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, text-to-audio-video, image-to-audio-video, reference-to-audio-video |
| 2026-12-11 | 9 | 0 | [`ibyteohdear/MiniMax-H3-Pruned-full`](https://huggingface.co/ibyteohdear/MiniMax-H3-Pruned-full) | image-to-video | pruned, mirror, image-to-video, license:other |
| 2026-12-12 | 8 | 0 | [`Xylolabs/MiniMax-H3-Image-NVFP4`](https://huggingface.co/Xylolabs/MiniMax-H3-Image-NVFP4) | text-to-image | diffusion-single-file, comfyui, nvfp4, quantized, text-to-image, license:other |
| 2026-10-24 | 4 | 0 | [`ZhenYaoWang/sol-h3-fp8-5090`](https://huggingface.co/ZhenYaoWang/sol-h3-fp8-5090) |  |  |
| 2026-11-29 | 2 | 0 | [`yeowon/MiniMax-H3-U-HTQ-Omega`](https://huggingface.co/yeowon/MiniMax-H3-U-HTQ-Omega) | image-to-video | diffusion-transformer, quantization, u-htq-omega, trellis-quantization, hadamard, lcap |
| 2026-11-25 | 1 | 30 | [`nvidia/MiniMax-H3-NVFP4`](https://huggingface.co/nvidia/MiniMax-H3-NVFP4) | text-to-video | Model Optimizer, nvidia, ModelOpt, MiniMax, quantized, NVFP4 |
| 2026-12-12 | 1 | 0 | [`toxicdog/MiniMax-H3-Image-INT4-ConvRot`](https://huggingface.co/toxicdog/MiniMax-H3-Image-INT4-ConvRot) | text-to-image | diffusion-single-file, comfyui, image-generation, image-editing, minimax-h3-image, int4 |
| 2026-10-25 | 0 | 4 | [`Bunsei/MiniMax-H3-Ref2VA-FP8-Radiance`](https://huggingface.co/Bunsei/MiniMax-H3-Ref2VA-FP8-Radiance) | image-to-video | radiance, rad, fp8, rocm, video-generation, reference-to-video |
| 2026-11-26 | 0 | 1 | [`Maximilian228/MiniMax-H3-pi-H3-NVFP4-GPTQ`](https://huggingface.co/Maximilian228/MiniMax-H3-pi-H3-NVFP4-GPTQ) | text-to-video | comfyui, nvfp4, gptq, text-to-video, image-to-video, video-generation |
| 2026-12-11 | 0 | 1 | [`Lwei3341/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/Lwei3341/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-09-16 | 0 | 0 | [`xt111/MiniMax-H3-NVFP4`](https://huggingface.co/xt111/MiniMax-H3-NVFP4) | text-to-video | comfyui, nvfp4, quantized, video, text-to-video, license:other |
| 2026-09-17 | 0 | 7 | [`cicalooo/MiniMax-H3-hybrid-b45-49-rtx3090-w4a8-int8`](https://huggingface.co/cicalooo/MiniMax-H3-hybrid-b45-49-rtx3090-w4a8-int8) | text-to-video | comfyui, video-generation, text-to-video, image-to-video, audio-video-generation, diffusion-transformer |
| 2026-09-21 | 0 | 1 | [`JoyFusionAI/dt-minimax-h3`](https://huggingface.co/JoyFusionAI/dt-minimax-h3) | text-to-video | draw-things, s4nnc, text-to-video, license:other |
| 2026-09-22 | 0 | 0 | [`Felldude/QWEN_32B_Comfy_MinimaxH3_Pruned_FP32`](https://huggingface.co/Felldude/QWEN_32B_Comfy_MinimaxH3_Pruned_FP32) | text-generation | transformers, text-generation, arxiv:2505.09388, license:apache-2.0, endpoints_compatible |
| 2026-09-24 | 0 | 0 | [`JeffDing/MiniMax_h3_int8_demo`](https://huggingface.co/JeffDing/MiniMax_h3_int8_demo) |  |  |
| 2026-09-25 | 0 | 3 | [`RunningHubAI/rh-minimax-h3-hybrid-fl2va-ref2va-b25-49-int8-r-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-hybrid-fl2va-ref2va-b25-49-int8-r-unet) | text-to-video | comfyui, unet, text-to-video |
| 2026-09-27 | 0 | 1 | [`nrxdkx/minimax_h3_fl2va_pruned_int8_convrot`](https://huggingface.co/nrxdkx/minimax_h3_fl2va_pruned_int8_convrot) |  |  |
| 2026-10-05 | 0 | 0 | [`Labourer/makautini_MINIMAX_H3_merged_int8_v1.safetensors`](https://huggingface.co/Labourer/makautini_MINIMAX_H3_merged_int8_v1.safetensors) |  |  |
| 2026-10-05 | 0 | 0 | [`x-atm-x/MiniMax-H3-FP8`](https://huggingface.co/x-atm-x/MiniMax-H3-FP8) | image-text-to-video | fp8, int8, quantized, text-to-video, image-to-video, video-generation |
| 2026-10-10 | 0 | 0 | [`cnmds/minimax-h3-tp2-int8-561a6211`](https://huggingface.co/cnmds/minimax-h3-tp2-int8-561a6211) |  |  |
| 2026-10-10 | 0 | 3 | [`jeuzu/Dasiwa_MiniMax_H3_V4_int8`](https://huggingface.co/jeuzu/Dasiwa_MiniMax_H3_V4_int8) |  |  |
| 2026-10-18 | 0 | 5 | [`StillDeadcode/minimax-h3-fp8`](https://huggingface.co/StillDeadcode/minimax-h3-fp8) | text-to-video | radiance, rocm, amd, rdna4, fp8, text-to-video |
| 2026-10-25 | 0 | 1 | [`gearwave00001/MiniMax-H3-dasiwaHybridV4-fp8-rad`](https://huggingface.co/gearwave00001/MiniMax-H3-dasiwaHybridV4-fp8-rad) | text-to-video | radiance, rocm, amd, rdna4, fp8, text-to-video |
| 2026-10-26 | 0 | 0 | [`Yi30/MiniMax-H3-FL2VA-SVD-MXFP4`](https://huggingface.co/Yi30/MiniMax-H3-FL2VA-SVD-MXFP4) | image-text-to-video | vllm-omni, fl2va, text-to-video, image-to-video, image-text-to-video, text-to-audio-video |
| 2026-11-03 | 0 | 1 | [`wsjLL/MiniMax-H3-NVFP4`](https://huggingface.co/wsjLL/MiniMax-H3-NVFP4) | text-to-video | comfyui, nvfp4, quantized, video, text-to-video, license:other |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2va-pruned-int8-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2va-pruned-int8-unet) | text-to-video | comfyui, unet, text-to-video |
| 2026-11-04 | 0 | 3 | [`RunningHubAI/rh-minimax-h3-ref2va-pruned-zs05-int8-convrot.safetensors-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2va-pruned-zs05-int8-convrot.safetensors-unet) | text-to-video | comfyui, unet, text-to-video |
| 2026-11-13 | 0 | 1 | [`zzb1420/MiniMax-H3-ref2va-V5xs-INT8`](https://huggingface.co/zzb1420/MiniMax-H3-ref2va-V5xs-INT8) | image-to-video | comfyui, text-to-video, image-to-video, omni-modal, video, audio |
| 2026-11-17 | 0 | 0 | [`rkcth/MiniMax-H3-FL2VA-Radiance-W4A8`](https://huggingface.co/rkcth/MiniMax-H3-FL2VA-Radiance-W4A8) | image-to-video | radiance, amd, rad2, w4a8, video-generation, image-to-video |
| 2026-11-17 | 0 | 0 | [`rkcth/MiniMax-H3-Ref2VA-Radiance-W4A8`](https://huggingface.co/rkcth/MiniMax-H3-Ref2VA-Radiance-W4A8) | image-text-to-video | radiance, amd, rad2, w4a8, video-generation, image-text-to-video |
| 2026-11-19 | 0 | 0 | [`kefallrain/MiniMax-H3-Image-Exact-adaLN-NVFP4`](https://huggingface.co/kefallrain/MiniMax-H3-Image-Exact-adaLN-NVFP4) | text-to-image | comfyui, minimax-h3-image, nvfp4, quantized, blackwell, text-to-image |
| 2026-11-20 | 0 | 0 | [`NotConcerned/minimax-h3-image-int8`](https://huggingface.co/NotConcerned/minimax-h3-image-int8) |  |  |
| 2026-11-22 | 0 | 1 | [`cgg507/MiniMax-H3-FP8-TP4`](https://huggingface.co/cgg507/MiniMax-H3-FP8-TP4) | text-to-video | video-generation, text-to-video, fp8, license:other |
| 2026-11-23 | 0 | 0 | [`boricuapab/Minimax-h3_Singularity_ref2va_v1.3_pruned_w6a8`](https://huggingface.co/boricuapab/Minimax-h3_Singularity_ref2va_v1.3_pruned_w6a8) |  |  |
| 2026-11-23 | 0 | 2 | [`boricuapab/Minimax-h3_Singularity_ref2va_v2_pruned_w6a8`](https://huggingface.co/boricuapab/Minimax-h3_Singularity_ref2va_v2_pruned_w6a8) |  |  |
| 2026-11-25 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2va-pruned-in8-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2va-pruned-in8-unet) |  |  |
| 2026-11-25 | 0 | 3 | [`nvidia/MiniMax-H3-FP8`](https://huggingface.co/nvidia/MiniMax-H3-FP8) | text-to-video | Model Optimizer, nvidia, ModelOpt, MiniMax, quantized, FP8 |
| 2026-12-03 | 0 | 0 | [`elismasilva/minimax_h3_int8_convrot256_g128`](https://huggingface.co/elismasilva/minimax_h3_int8_convrot256_g128) | text-to-video | int8, text-to-video, license:other, 8-bit |
| 2026-12-03 | 0 | 0 | [`xubaijin/Minimax-h3_Singularity-x-10Eros-Max_PRISM_int8`](https://huggingface.co/xubaijin/Minimax-h3_Singularity-x-10Eros-Max_PRISM_int8) |  |  |
| 2026-12-04 | 0 | 0 | [`evankuo/MiniMax-H3-pi-H3-1.5-2Step-DWD-MNN`](https://huggingface.co/evankuo/MiniMax-H3-pi-H3-1.5-2Step-DWD-MNN) | image-to-video | video-generation, text-to-video, image-to-video, mnn, android, ios |
| 2026-12-08 | 0 | 0 | [`max00700000/MiniMax-H3-NVFP4`](https://huggingface.co/max00700000/MiniMax-H3-NVFP4) | text-to-video | Model Optimizer, nvidia, ModelOpt, MiniMax, quantized, NVFP4 |
| 2026-12-10 | 0 | 0 | [`Janishar/MiniMax-H3-int8`](https://huggingface.co/Janishar/MiniMax-H3-int8) | text-to-video | int8, quantized, video, text-to-video, helmstudio, license:other |
| 2026-12-10 | 0 | 0 | [`Janishar/MiniMax-H3-Image-int8`](https://huggingface.co/Janishar/MiniMax-H3-Image-int8) | text-to-image | int8, quantized, text-to-image, helmstudio, license:other |
| 2026-10-05 | 0 | 1 | [`RunningHubAI/rh-camera-motion-h3-lora-v1-3000-pruned-lora`](https://huggingface.co/RunningHubAI/rh-camera-motion-h3-lora-v1-3000-pruned-lora) |  | comfyui, lora |
| 2026-12-06 | 0 | 2 | [`NoiraDEVIL/NoiraDEVIL-H3-Mixed`](https://huggingface.co/NoiraDEVIL/NoiraDEVIL-H3-Mixed) | text-to-video | comfyui, video-generation, audio-generation, int8, mixed-precision, text-to-video |
| 2026-12-11 | 0 | 1 | [`locraftapp/h3-realtime`](https://huggingface.co/locraftapp/h3-realtime) | image-to-video | avatar, audio-driven, video-generation, sensenova-realita, pi-h3, quantized |
| 2026-09-28 | 0 | 4 | [`aireet/viggle-animate-workflow`](https://huggingface.co/aireet/viggle-animate-workflow) | image-to-video | comfyui, video-generation, quantized, int8, viggle, video-to-video |
| 2026-10-11 | 0 | 0 | [`rockstarengine/vflash-h3-prepared`](https://huggingface.co/rockstarengine/vflash-h3-prepared) |  | video-generation, fp8, vflash, license:other |
| 2026-10-10 | 0 | 0 | [`cobrasnake141/h3-a100-int8`](https://huggingface.co/cobrasnake141/h3-a100-int8) |  |  |
| 2026-09-25 | 0 | 4 | [`RunningHubAI/rh-dasiwaminimaxh3-dasiwahybridv2-int8-unet`](https://huggingface.co/RunningHubAI/rh-dasiwaminimaxh3-dasiwahybridv2-int8-unet) | text-to-video | comfyui, unet, text-to-video |

### 04-GGUF量化

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-11-10 | 1237227 | 29 | [`Hearthscale/MiniMax-H3-Image-GGUF`](https://huggingface.co/Hearthscale/MiniMax-H3-Image-GGUF) | text-to-image | gguf, stable-diffusion.cpp, text-to-image, image-to-image, image-editing, minimax |
| 2026-11-12 | 670188 | 69 | [`unsloth/MiniMax-H3-Image-GGUF`](https://huggingface.co/unsloth/MiniMax-H3-Image-GGUF) | text-to-image | gguf, unsloth, quantized, stable-diffusion.cpp, image-generation, image-editing |
| 2026-11-10 | 290354 | 219 | [`Abiray/MiniMax-H3-Image-GGUF`](https://huggingface.co/Abiray/MiniMax-H3-Image-GGUF) | text-to-image | gguf, text-to-image, image-to-image, image-editing, minimax, minimax-h3-image |
| 2026-11-22 | 171065 | 34 | [`Abiray/Sulphur-3-GGUF`](https://huggingface.co/Abiray/Sulphur-3-GGUF) | text-to-video | gguf, sulphur-3, comfyui, text-to-video, image-to-video, audio-video |
| 2026-10-13 | 141619 | 80 | [`webmp3/Sakura-MiniMax-H3-Uncensored-GGUF`](https://huggingface.co/webmp3/Sakura-MiniMax-H3-Uncensored-GGUF) | image-text-to-video | gguf, sakura, stable-diffusion.cpp, text-encoder, uncensored, abliterated |
| 2026-11-11 | 78800 | 9 | [`AtomicChat/MiniMax-H3-Image-GGUF`](https://huggingface.co/AtomicChat/MiniMax-H3-Image-GGUF) | text-to-image | gguf, comfyui, stable-diffusion.cpp, minimax-h3-image, text-to-image, image-editing |
| 2026-10-21 | 46809 | 4 | [`pottokao/MiniMax-H3-TextEncoder-16GB-abliterated-GGUF`](https://huggingface.co/pottokao/MiniMax-H3-TextEncoder-16GB-abliterated-GGUF) |  | gguf, text-encoder, abliterated, comfyui, license:apache-2.0, endpoints_compatible |
| 2026-10-20 | 35984 | 6 | [`pottokao/MiniMax-H3-TextEncoder-16GB-GGUF`](https://huggingface.co/pottokao/MiniMax-H3-TextEncoder-16GB-GGUF) |  | gguf, text-encoder, comfyui, license:apache-2.0, endpoints_compatible, imatrix |
| 2026-10-12 | 27790 | 0 | [`webmp3/Sakura-MiniMax-H3-GGUF`](https://huggingface.co/webmp3/Sakura-MiniMax-H3-GGUF) | image-text-to-video | gguf, sakura, stable-diffusion.cpp, video-generation, audio-video, imatrix |
| 2026-11-12 | 24826 | 1 | [`pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-GGUF`](https://huggingface.co/pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-GGUF) | image-text-to-text | gguf, prompt-rewriting, multimodal, ref2va, image-text-to-text, en |
| 2026-09-20 | 22002 | 2 | [`eraiko/Qwen3-VL-32B-Ultra-Heretic-Minimax-H3-GGUF`](https://huggingface.co/eraiko/Qwen3-VL-32B-Ultra-Heretic-Minimax-H3-GGUF) |  | gguf, endpoints_compatible, imatrix, conversational |
| 2026-10-22 | 20966 | 12 | [`Abiray/Minimax-h3-Singularity-V2-Pruned-GGUF`](https://huggingface.co/Abiray/Minimax-h3-Singularity-V2-Pruned-GGUF) | image-to-video | gguf, text-to-video, image-to-video, comfyui, singularity, quantized |
| 2026-11-18 | 18198 | 2 | [`mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-GGUF`](https://huggingface.co/mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-GGUF) |  | transformers, gguf, qwen3.5, qwen3.8, minimax, heretic |
| 2026-11-12 | 16453 | 4 | [`yasutoshi-lab/MiniMax-H3-Image-GGUF`](https://huggingface.co/yasutoshi-lab/MiniMax-H3-Image-GGUF) | text-to-image | gguf, image-generation, image-editing, text-to-image, license:other |
| 2026-11-15 | 16108 | 0 | [`yasutoshi-lab/MiniMax-H3-GGUF`](https://huggingface.co/yasutoshi-lab/MiniMax-H3-GGUF) | image-text-to-video | gguf, text-to-video, image-to-video, audio-video-generation, image-text-to-video, license:other |
| 2026-11-12 | 15129 | 3 | [`mradermacher/MiniMax-H3-Image-PE-GGUF`](https://huggingface.co/mradermacher/MiniMax-H3-Image-PE-GGUF) | text-to-image | transformers, gguf, prompt-expansion, text-to-image, fp4, sglang |
| 2026-11-04 | 14207 | 1 | [`AtomicChat/P-H3-Image-GGUF`](https://huggingface.co/AtomicChat/P-H3-Image-GGUF) | text-to-image | gguf, comfyui, stable-diffusion.cpp, p-h3-image, text-to-image, image-editing |
| 2026-10-28 | 14153 | 4 | [`Abiray/10Eros-Max-Turbo-Beta7-GGUF`](https://huggingface.co/Abiray/10Eros-Max-Turbo-Beta7-GGUF) |  | gguf, comfyui, video-generation, 10eros-max, turbo, 8-step |
| 2026-11-12 | 12585 | 1 | [`pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA-GGUF`](https://huggingface.co/pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA-GGUF) | image-text-to-text | gguf, prompt-rewriting, multimodal, ref2va, image-text-to-text, en |
| 2026-11-22 | 11736 | 3 | [`mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic-i1-GGUF`](https://huggingface.co/mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic-i1-GGUF) |  | transformers, gguf, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt |
| 2026-11-12 | 11373 | 0 | [`pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-GGUF`](https://huggingface.co/pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-GGUF) | image-text-to-text | gguf, prompt-rewriting, multimodal, fl2va, image-text-to-text, en |
| 2026-11-11 | 10870 | 17 | [`realrebelai/Minimax-H3-Image_GGUFs`](https://huggingface.co/realrebelai/Minimax-H3-Image_GGUFs) |  | gguf, minimax, h3-image, comfyui, quantization, low-vram |
| 2026-12-07 | 10610 | 3 | [`MobiusDevelopment/MiniMax-H3-Uncensored-Q4_K_M`](https://huggingface.co/MobiusDevelopment/MiniMax-H3-Uncensored-Q4_K_M) | text-to-video | gguf, uncensored, stable-diffusion.cpp, not-for-all-audiences, text-to-video, license:other |
| 2026-11-12 | 9865 | 1 | [`moonbox-dev/hyperflow-h3-flash-ref2va-GGUF`](https://huggingface.co/moonbox-dev/hyperflow-h3-flash-ref2va-GGUF) | text-to-video | gguf, moonbox, hyperflow, text-to-video, reference-to-video, video-generation |
| 2026-11-18 | 9786 | 0 | [`mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-i1-GGUF`](https://huggingface.co/mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-i1-GGUF) |  | transformers, gguf, qwen3.5, qwen3.8, minimax, heretic |
| 2026-10-20 | 8863 | 9 | [`Abiray/FastH3-Omni-GGUF`](https://huggingface.co/Abiray/FastH3-Omni-GGUF) | text-to-video | comfyui, gguf, fasth3, fasth3-omni, video-generation, audio-video |
| 2026-11-04 | 8713 | 4 | [`vantagewithai/P-H3-Image-ComfyUI-GGUF`](https://huggingface.co/vantagewithai/P-H3-Image-ComfyUI-GGUF) | text-to-image | diffusion-single-file, gguf, comfyui, text-to-image, image-to-image, image-generation |
| 2026-11-12 | 8420 | 2 | [`vantagewithai/MiniMax-H3-Image-ComfyUI-GGUF`](https://huggingface.co/vantagewithai/MiniMax-H3-Image-ComfyUI-GGUF) | text-to-image | diffusion-single-file, gguf, comfyui, text-to-image, license:other |
| 2026-11-12 | 8273 | 4 | [`pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA-GGUF`](https://huggingface.co/pytraveler/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA-GGUF) | image-text-to-text | gguf, prompt-rewriting, multimodal, fl2va, image-text-to-text, en |
| 2026-11-04 | 6709 | 0 | [`AbrahamPJ/minimax-h3-ref2va-pruned-q4_0-gguf`](https://huggingface.co/AbrahamPJ/minimax-h3-ref2va-pruned-q4_0-gguf) |  | gguf, reference-to-video, android, license:other |
| 2026-10-29 | 6165 | 0 | [`AbrahamPJ/fasth3-dense-v1-q4_0-gguf`](https://huggingface.co/AbrahamPJ/fasth3-dense-v1-q4_0-gguf) | text-to-video | gguf, text-to-video, android, license:other |
| 2026-11-13 | 5982 | 0 | [`devin-lai/MiniMax-H3-Image-ARA1-GGUF`](https://huggingface.co/devin-lai/MiniMax-H3-Image-ARA1-GGUF) | text-to-image | gguf, q8_0, image-generation, image-editing, image-to-image, sglang |
| 2026-11-10 | 5899 | 2 | [`LSDJesus/MiniMax-H3-Image-GGUF`](https://huggingface.co/LSDJesus/MiniMax-H3-Image-GGUF) | text-to-image | gguf, comfyui, text-to-image, image-editing, license:other |
| 2026-10-02 | 5849 | 10 | [`Abiray/10Eros-Max-Turbo-Hybrid-Beta5-GGUF`](https://huggingface.co/Abiray/10Eros-Max-Turbo-Hybrid-Beta5-GGUF) | image-text-to-video | gguf, text-to-video, image-text-to-video, image-to-video, comfyui, license:other |
| 2026-11-22 | 5611 | 0 | [`mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic-GGUF`](https://huggingface.co/mradermacher/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic-GGUF) |  | transformers, gguf, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt |
| 2026-10-21 | 5413 | 1 | [`vantagewithai/FastVideo-FastH3-Omni-8-Step-V1-ComfyUI-GGUF`](https://huggingface.co/vantagewithai/FastVideo-FastH3-Omni-8-Step-V1-ComfyUI-GGUF) |  | gguf, video-generation, reference-to-video, text-to-audio-video, fastvideo, fasth3-omni |
| 2026-11-12 | 4682 | 1 | [`moonbox-dev/hyperflow-h3-flash-GGUF`](https://huggingface.co/moonbox-dev/hyperflow-h3-flash-GGUF) | text-to-video | gguf, moonbox, hyperflow, text-to-video, video-generation, audio-generation |
| 2026-09-18 | 4495 | 37 | [`Abiray/MiniMax-H3-Singularity-GGUF`](https://huggingface.co/Abiray/MiniMax-H3-Singularity-GGUF) | image-to-video | gguf, text-to-video, image-to-video, audio-video, comfyui, quantized |
| 2026-10-19 | 4200 | 1 | [`udero/minimax-h3-turbo-gguf`](https://huggingface.co/udero/minimax-h3-turbo-gguf) | text-to-video | gguf, text-to-video, image-to-video, video-generation, audio-generation, turbo |
| 2026-11-16 | 4013 | 0 | [`kabcnd/Kenzan-MiniMax-H3-Image-20B-PinGrid-GGUF`](https://huggingface.co/kabcnd/Kenzan-MiniMax-H3-Image-20B-PinGrid-GGUF) | text-to-image | gguf, text-to-image, image-editing, kenzan, pin-grid, apple-silicon |
| 2026-11-18 | 3949 | 0 | [`AbrahamPJ/minimax-h3-image-q4_0-gguf`](https://huggingface.co/AbrahamPJ/minimax-h3-image-q4_0-gguf) | text-to-image | gguf, text-to-image, license:other |
| 2026-09-16 | 3945 | 5 | [`Abiray/MiniMax-H3-Pruned-Ref-Delta-Fused-GGUF`](https://huggingface.co/Abiray/MiniMax-H3-Pruned-Ref-Delta-Fused-GGUF) | image-to-video | gguf, comfyui, text-to-video, image-to-video, video-generation, multimodal |
| 2026-09-25 | 3882 | 1 | [`ZawShiShawn/Gestura-MiniMax-H3-VAE-GGUF`](https://huggingface.co/ZawShiShawn/Gestura-MiniMax-H3-VAE-GGUF) | image-to-video | gguf, android, video, quantized, text-to-video, image-to-video |
| 2026-11-25 | 3560 | 0 | [`Infinity-io/MiniMax-H3-GGUF`](https://huggingface.co/Infinity-io/MiniMax-H3-GGUF) | image-text-to-video | gguf, text-to-video, image-to-video, video-generation, stable-diffusion.cpp, unsloth |
| 2026-11-26 | 3548 | 0 | [`Infinity-io/MiniMax-H3-Image-GGUF`](https://huggingface.co/Infinity-io/MiniMax-H3-Image-GGUF) | text-to-image | gguf, text-to-image, image-to-image, image-editing, minimax, minimax-h3-image |
| 2026-11-10 | 3220 | 2 | [`prithivMLmods/MiniMax-H3-Image-PE-NVFP4-GGUF`](https://huggingface.co/prithivMLmods/MiniMax-H3-Image-PE-NVFP4-GGUF) | image-text-to-text | transformers, gguf, qwen3_5, text-generation-inference, stable, Model Optimizer |
| 2026-12-01 | 3202 | 0 | [`ansteinhuynh/MiniMax-H3-TextEncoder-ComfyUI-Quants`](https://huggingface.co/ansteinhuynh/MiniMax-H3-TextEncoder-ComfyUI-Quants) |  | comfyui, gguf, minimax, qwen3-vl, qwen3-vl-32b, text-encoder |
| 2026-09-29 | 3041 | 0 | [`ldov/MiniMax-H3-GGUF`](https://huggingface.co/ldov/MiniMax-H3-GGUF) | image-text-to-video | gguf, text-to-video, image-to-video, video-generation, stable-diffusion.cpp, unsloth |
| 2026-11-26 | 2996 | 0 | [`aevionlabs/MiniMax-H3-Image-GGUF`](https://huggingface.co/aevionlabs/MiniMax-H3-Image-GGUF) | text-to-image | gguf, stable-diffusion.cpp, text-to-image, image-to-image, image-editing, minimax |
| 2026-11-16 | 2851 | 0 | [`molbal/miniMax-H3-Image-GGUF`](https://huggingface.co/molbal/miniMax-H3-Image-GGUF) | text-to-image | gguf, text-to-image, image-editing, comfyui, license:other |
| 2026-11-10 | 2779 | 1 | [`lingjiu09/minimax-h3-image-gguf`](https://huggingface.co/lingjiu09/minimax-h3-image-gguf) | text-to-image | gguf, comfyui, text-to-image, minimax, license:other |
| 2026-10-10 | 2718 | 0 | [`robertbschuette/MiniMax-H3-GGUF`](https://huggingface.co/robertbschuette/MiniMax-H3-GGUF) | image-text-to-video | gguf, text-to-video, image-to-video, video-generation, stable-diffusion.cpp, unsloth |
| 2026-10-21 | 2346 | 9 | [`realrebelai/FastH3-Omni_GGUFs`](https://huggingface.co/realrebelai/FastH3-Omni_GGUFs) | image-text-to-video | comfyui, gguf, fasth3, fasth3-omni, fastvideo, quantization |
| 2026-11-21 | 1970 | 0 | [`Mario-2026/MiniMax-H3-GGUF`](https://huggingface.co/Mario-2026/MiniMax-H3-GGUF) | image-text-to-video | gguf, text-to-video, image-to-video, video-generation, stable-diffusion.cpp, unsloth |
| 2026-11-20 | 1916 | 0 | [`Infinix-io/MiniMax-H3-GGUF`](https://huggingface.co/Infinix-io/MiniMax-H3-GGUF) | image-text-to-video | gguf, text-to-video, image-to-video, video-generation, stable-diffusion.cpp, unsloth |
| 2026-10-22 | 1804 | 0 | [`JRay0421/MiniMax-H3-GGUF`](https://huggingface.co/JRay0421/MiniMax-H3-GGUF) | image-text-to-video | gguf, text-to-video, image-to-video, video-generation, stable-diffusion.cpp, unsloth |
| 2026-11-26 | 1793 | 0 | [`CoachBate/Wuli-art-Gemma4-for-MiniMax-H3-Prompt-Extend-GGUF`](https://huggingface.co/CoachBate/Wuli-art-Gemma4-for-MiniMax-H3-Prompt-Extend-GGUF) | text-generation | gguf, ollama, llama.cpp, prompt-enhancement, gemma4, text-generation |
| 2026-11-13 | 1763 | 1 | [`ZOET1219/MiniMax-H3-Image-GGUF`](https://huggingface.co/ZOET1219/MiniMax-H3-Image-GGUF) | text-to-image | gguf, text-to-image, image-to-image, image-editing, minimax, minimax-h3-image |
| 2026-12-07 | 1757 | 2 | [`ameding/Sakura-MiniMax-H3-Uncensored-GGUF`](https://huggingface.co/ameding/Sakura-MiniMax-H3-Uncensored-GGUF) | image-text-to-video | gguf, sakura, stable-diffusion.cpp, text-encoder, uncensored, abliterated |
| 2026-11-04 | 1752 | 0 | [`FenomAI/Minimax-h3-Singularity-V2-Pruned-GGUF`](https://huggingface.co/FenomAI/Minimax-h3-Singularity-V2-Pruned-GGUF) | image-to-video | gguf, text-to-video, image-to-video, comfyui, singularity, quantized |
| 2026-09-25 | 1751 | 0 | [`chfm/10Eros-Max-Hybrid-Beta5-GGUF`](https://huggingface.co/chfm/10Eros-Max-Hybrid-Beta5-GGUF) | image-text-to-video | gguf, text-to-video, image-text-to-video, image-to-video, comfyui, license:other |
| 2026-12-09 | 1675 | 0 | [`di7-556-ai/hyperflow-h3-flash`](https://huggingface.co/di7-556-ai/hyperflow-h3-flash) | image-text-to-video | gguf, hyperflow-h3, audio-video-generation, text-to-video, image-to-video, reference-to-video |
| 2026-11-26 | 1660 | 0 | [`aevionlabs/MiniMax-H3-GGUF`](https://huggingface.co/aevionlabs/MiniMax-H3-GGUF) | image-text-to-video | gguf, text-to-video, image-to-video, video-generation, stable-diffusion.cpp, unsloth |
| 2026-12-06 | 1583 | 0 | [`beardedTechExec/MiniMax-H3-GGUF`](https://huggingface.co/beardedTechExec/MiniMax-H3-GGUF) | image-text-to-video | gguf, text-to-video, image-to-video, video-generation, stable-diffusion.cpp, unsloth |
| 2026-11-03 | 1563 | 1 | [`SearchingMan/P-H3-Image-GGUF`](https://huggingface.co/SearchingMan/P-H3-Image-GGUF) | text-to-image | gguf, stable-diffusion.cpp, text-to-image, image-editing, license:other |
| 2026-11-22 | 1485 | 0 | [`chdp207/10Eros-Max-Hybrid-Beta5-GGUF`](https://huggingface.co/chdp207/10Eros-Max-Hybrid-Beta5-GGUF) | image-text-to-video | gguf, text-to-video, image-text-to-video, image-to-video, comfyui, license:other |
| 2026-10-04 | 1393 | 0 | [`hnao23/MiniMax-H3_GGUFs`](https://huggingface.co/hnao23/MiniMax-H3_GGUFs) |  | gguf, minimax, comfyui, license:unknown |
| 2026-11-10 | 1388 | 3 | [`prithivMLmods/MiniMax-H3-Image-PE-NVFP4-MTP-GGUF`](https://huggingface.co/prithivMLmods/MiniMax-H3-Image-PE-NVFP4-MTP-GGUF) | image-text-to-text | transformers, gguf, mtp, speculative-decoding, text-generation-inference, qwen3_5 |
| 2026-11-20 | 1204 | 0 | [`Infinix-io/MiniMax-H3-Image-GGUF`](https://huggingface.co/Infinix-io/MiniMax-H3-Image-GGUF) | text-to-image | gguf, text-to-image, image-to-image, image-editing, minimax, minimax-h3-image |
| 2026-12-01 | 1121 | 0 | [`AmazonAndrew/FastH3-Omni-GGUF`](https://huggingface.co/AmazonAndrew/FastH3-Omni-GGUF) | text-to-video | comfyui, gguf, fasth3, fasth3-omni, video-generation, audio-video |
| 2026-10-20 | 1060 | 0 | [`robertbschuette/MiniMax-H3-Turbo-GGUF`](https://huggingface.co/robertbschuette/MiniMax-H3-Turbo-GGUF) | image-to-video | gguf, comfyui, text-to-video, image-to-video, image-text-to-video, video-to-video |
| 2026-11-26 | 1008 | 0 | [`aevionlabs/MiniMax-H3-Image-GGUF_2`](https://huggingface.co/aevionlabs/MiniMax-H3-Image-GGUF_2) | text-to-image | gguf, text-to-image, image-to-image, image-editing, minimax, minimax-h3-image |
| 2026-11-10 | 973 | 2 | [`convertor/minimax-h3-image-gguf`](https://huggingface.co/convertor/minimax-h3-image-gguf) |  | gguf |
| 2026-12-04 | 966 | 0 | [`Promptlab37/PocketComfy-storyboard-models`](https://huggingface.co/Promptlab37/PocketComfy-storyboard-models) |  | gguf, comfyui, storyboard, license:apache-2.0, endpoints_compatible, conversational |
| 2026-11-21 | 784 | 0 | [`AbrahamPJ/minimax-h3-ref2va-pruned-q8_0-gguf`](https://huggingface.co/AbrahamPJ/minimax-h3-ref2va-pruned-q8_0-gguf) |  | gguf, reference-to-video, android, license:other |
| 2026-11-03 | 682 | 5 | [`realrebelai/P-H3-Image_GGUFs`](https://huggingface.co/realrebelai/P-H3-Image_GGUFs) |  | gguf, image-generation, comfyui, quantization, low-vram, minimax |
| 2026-11-16 | 592 | 0 | [`Bakanayatsu/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA-Q3_K_M-GGUF`](https://huggingface.co/Bakanayatsu/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA-Q3_K_M-GGUF) |  | gguf, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-11-19 | 487 | 0 | [`AbrahamPJ/fasth3-dense-v1-q8_0-gguf`](https://huggingface.co/AbrahamPJ/fasth3-dense-v1-q8_0-gguf) | text-to-video | gguf, text-to-video, android, license:other |
| 2026-11-20 | 425 | 0 | [`romara-labs/MiniMax-H3-ClipProj-GGUF`](https://huggingface.co/romara-labs/MiniMax-H3-ClipProj-GGUF) |  | gguf, clipproj, stable-diffusion.cpp, license:other |
| 2026-11-10 | 239 | 0 | [`capybara102/fasth3-dense-v1-q4_0-gguf`](https://huggingface.co/capybara102/fasth3-dense-v1-q4_0-gguf) | text-to-video | gguf, text-to-video, android, license:other |
| 2026-12-08 | 208 | 0 | [`GGUFGuy/TaoMate-H3-3step-ComfyUI`](https://huggingface.co/GGUFGuy/TaoMate-H3-3step-ComfyUI) | image-to-video | text-to-video, image-to-video, audio-video, lora, comfyui, 3-step |
| 2026-11-12 | 191 | 2 | [`moonbox-dev/MiniMax-H3-Image-GGUF`](https://huggingface.co/moonbox-dev/MiniMax-H3-Image-GGUF) | text-to-image | gguf, moonbox, minimax-h3-image, text-to-image, image-editing, diffusion-single-file |
| 2026-09-25 | 137 | 0 | [`ZawShiShawn/Gestura-MiniMax-H3-REF2VA-Delta`](https://huggingface.co/ZawShiShawn/Gestura-MiniMax-H3-REF2VA-Delta) | image-to-video | gguf, android, video, quantized, image-to-video, video-to-video |
| 2026-10-06 | 134 | 1 | [`digitalartdynamics/facadelab-minimax-h3-mirror`](https://huggingface.co/digitalartdynamics/facadelab-minimax-h3-mirror) |  | gguf, license:other |
| 2026-09-27 | 58 | 0 | [`Radha7/MiniMax-H3-Remix-Quantized`](https://huggingface.co/Radha7/MiniMax-H3-Remix-Quantized) |  | gguf |
| 2026-11-28 | 0 | 0 | [`Rex38rus/MiniMax-H3-GGUF`](https://huggingface.co/Rex38rus/MiniMax-H3-GGUF) |  |  |
| 2026-12-13 | 0 | 0 | [`argomxx/MiniMax-H3-Pruned-GGUF`](https://huggingface.co/argomxx/MiniMax-H3-Pruned-GGUF) | image-text-to-video | gguf, comfyui, text-to-video, image-to-video, image-text-to-video, video-to-video |
| 2026-11-05 | 0 | 0 | [`Hansda/Pika-H3-Flex-GGUF`](https://huggingface.co/Hansda/Pika-H3-Flex-GGUF) |  |  |

### 05-Turbo少步加速

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-29 | 202769 | 213 | [`Pika-Labs/Pika-H3-Flex-Turbo-LoRA`](https://huggingface.co/Pika-Labs/Pika-H3-Flex-Turbo-LoRA) | image-to-video | pika, pika-h3-flex, turbo, 4-step, 8-step, 2-step |
| 2026-11-24 | 128747 | 174 | [`lightx2v/Minimax-H3-Turbo-Fusion`](https://huggingface.co/lightx2v/Minimax-H3-Turbo-Fusion) |  | diffusion-single-file, MiniMax-H3, video-generation, audio-video-generation, lora, comfyui |
| 2026-10-02 | 69047 | 213 | [`ZhengmingYu/DMAD`](https://huggingface.co/ZhengmingYu/DMAD) | text-to-video | text-to-audio-video, audio-video-generation, distillation, lora, text-to-video, arxiv:2610.02188 |
| 2026-11-10 | 37402 | 75 | [`akhaliq/minimax-h3-image-pdmd-2step`](https://huggingface.co/akhaliq/minimax-h3-image-pdmd-2step) | text-to-image | text-to-image, image-generation, lora, few-step, distilled, 2-step |
| 2026-10-07 | 23892 | 60 | [`Veda-Sparse/Minimax-H3-R2VA-Veda-Preview`](https://huggingface.co/Veda-Sparse/Minimax-H3-R2VA-Veda-Preview) | text-to-video | veda_tile_score_predictor, ref-to-video, video, audio, text-to-audio-video, sparse-attention |
| 2026-11-02 | 20009 | 0 | [`releaseworthy/dasiwa-minimax-h3-turbo-int8`](https://huggingface.co/releaseworthy/dasiwa-minimax-h3-turbo-int8) | image-to-video | comfyui, int8, turbo, mirror, image-to-video, license:other |
| 2026-09-29 | 17742 | 31 | [`pdmd2026/pdmd_4NFE_lora`](https://huggingface.co/pdmd2026/pdmd_4NFE_lora) | text-to-video | video-generation, distillation, distribution-matching-distillation, pdmd, lora, text-to-video |
| 2026-10-27 | 17484 | 2 | [`sandpies/10Eros-Max-H3-8stepTURBO-beta7-int8-GPTQ`](https://huggingface.co/sandpies/10Eros-Max-H3-8stepTURBO-beta7-int8-GPTQ) |  | diffusion-single-file, comfyui, int8, gptq, license:other |
| 2026-09-25 | 16347 | 120 | [`Veda-Sparse/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview`](https://huggingface.co/Veda-Sparse/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview) | text-to-video | veda_tile_score_predictor, text-to-video, ref-to-video, video, audio, text-to-audio-video |
| 2026-10-10 | 15722 | 11 | [`sandpies/Wuli-MiniMax-H3-Turbo-ComfyUI`](https://huggingface.co/sandpies/Wuli-MiniMax-H3-Turbo-ComfyUI) |  | comfyui, lora, text-to-audio-video, image-to-audio-video, step-distillation, turbo |
| 2026-09-19 | 13150 | 48 | [`drbaph/Hyperflow-Comfyui`](https://huggingface.co/drbaph/Hyperflow-Comfyui) | image-text-to-video | hyperflow-h3, lora, video-generation, audio-video-generation, text-to-video, image-to-video |
| 2026-11-04 | 11376 | 2 | [`Spectrallic/MiniMax-H3-LightX2V-int8-convrot`](https://huggingface.co/Spectrallic/MiniMax-H3-LightX2V-int8-convrot) | text-to-video | diffusion-single-file, int8, convrot, lightx2v, distillation, few-step |
| 2026-11-19 | 10738 | 4 | [`H3-Tiny/MiniMax-H3-Tiny-17B-FewStep-Ref2VA-v0.1`](https://huggingface.co/H3-Tiny/MiniMax-H3-Tiny-17B-FewStep-Ref2VA-v0.1) | text-to-video | video-generation, audio-generation, reference-to-video, pruning, h3-tiny, text-to-video |
| 2026-09-23 | 10621 | 72 | [`Wuli-art/MiniMax-H3-Turbo`](https://huggingface.co/Wuli-art/MiniMax-H3-Turbo) | text-to-video | audio-video, turbo, comfyui, ref2va, reference-to-video, image-to-video |
| 2026-11-07 | 7443 | 24 | [`akhaliq/p-h3-image-pdmd-2step`](https://huggingface.co/akhaliq/p-h3-image-pdmd-2step) | text-to-image | text-to-image, image-generation, lora, few-step, distilled, 2-step |
| 2026-11-09 | 7071 | 6 | [`LastEpisode/MiniMax-H3-FL-Singularity-Experimental`](https://huggingface.co/LastEpisode/MiniMax-H3-FL-Singularity-Experimental) | image-to-video | comfyui, merge, experimental, int8, image-to-video, license:other |
| 2026-11-13 | 6609 | 4 | [`linoyts/MiniMax-H3-Image-pDMD-2steps`](https://huggingface.co/linoyts/MiniMax-H3-Image-pDMD-2steps) | text-to-image | lora, text-to-image, image-to-image, image-editing, distillation, dmd |
| 2026-09-30 | 4561 | 20 | [`Iwannapose/minimax_h3_pdmd_2nfe_comfyui`](https://huggingface.co/Iwannapose/minimax_h3_pdmd_2nfe_comfyui) | text-to-video | video-generation, distillation, pdmd, lora, comfyui, text-to-video |
| 2026-10-07 | 4166 | 3 | [`FenomAI/minimax-h3-fused-turbo-int8-convrot`](https://huggingface.co/FenomAI/minimax-h3-fused-turbo-int8-convrot) | image-text-to-video | diffusion-single-file, comfyui, int8, convrot, turbo, merge |
| 2026-11-30 | 3754 | 0 | [`ibyteohdear/Sulphur3-hybrid-vbvr-dmd-turbo-fl2va`](https://huggingface.co/ibyteohdear/Sulphur3-hybrid-vbvr-dmd-turbo-fl2va) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-11-14 | 3493 | 10 | [`S3ckn11g0r/CROWN-MiniMax-H3-HyperPDMD-HD-3-4Step-LoRA`](https://huggingface.co/S3ckn11g0r/CROWN-MiniMax-H3-HyperPDMD-HD-3-4Step-LoRA) | image-to-video | lora, turbo, acceleration, distillation, dmd, gguf |
| 2026-11-19 | 3272 | 1 | [`ibyteohdear/MiniMax-H3-Pruned-DMD-FL2VA-Turbo-Fused`](https://huggingface.co/ibyteohdear/MiniMax-H3-Pruned-DMD-FL2VA-Turbo-Fused) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-11-22 | 3111 | 0 | [`ibyteohdear/10Eros-Max-Transformer_8stepTURBO_v1.0_hybrid_VBVR_FUSED`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_8stepTURBO_v1.0_hybrid_VBVR_FUSED) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-28 | 2881 | 1 | [`ibyteohdear/10Eros-Max-Transformer_8stepTURBO_beta7_VBVR_FUSED`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_8stepTURBO_beta7_VBVR_FUSED) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-11-05 | 2784 | 6 | [`akhaliq/viggle-remake-turbo`](https://huggingface.co/akhaliq/viggle-remake-turbo) | video-to-video | ml-intern, viggle-remake, turbo, few-step, 4-step, 2-step |
| 2026-10-20 | 2735 | 1 | [`robertbschuette/MiniMax-H3-Turbo-Lora-ComfyUI`](https://huggingface.co/robertbschuette/MiniMax-H3-Turbo-Lora-ComfyUI) | text-to-video | lora, adapter, comfyui, text-to-video, reference-to-video, audio-video |
| 2026-11-26 | 2553 | 0 | [`ibyteohdear/Sulphur-3-hybrid-dmd-turbo-fl2va`](https://huggingface.co/ibyteohdear/Sulphur-3-hybrid-dmd-turbo-fl2va) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-13 | 2469 | 9 | [`zjwfufu/SMD-MiniMax-H3-Ref2VA-4step-ComfyUI`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-Ref2VA-4step-ComfyUI) | image-to-video | diffusion-single-file, smd, comfyui, diffusion-distillation, few-step, lora |
| 2026-10-28 | 2224 | 4 | [`ibyteohdear/10Eros-Max-Transformer_8stepTURBO_beta7`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_8stepTURBO_beta7) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-11-18 | 1961 | 10 | [`Raretutor/MiniMax-H3-Dual-Turbo-Lora-ComfyUI`](https://huggingface.co/Raretutor/MiniMax-H3-Dual-Turbo-Lora-ComfyUI) | text-to-video | lora, model-merge, video-generation, text-to-audio-video, 4-step, 8-step |
| 2026-11-18 | 1860 | 3 | [`Kevin67456/minimax-h3-image-pdmd-2step`](https://huggingface.co/Kevin67456/minimax-h3-image-pdmd-2step) | text-to-image | text-to-image, image-generation, lora, few-step, distilled, 2-step |
| 2026-10-04 | 1836 | 0 | [`Kokosowek/MiniMax-H3-Turbo-Lora-ComfyUI`](https://huggingface.co/Kokosowek/MiniMax-H3-Turbo-Lora-ComfyUI) | text-to-video | lora, adapter, comfyui, text-to-video, reference-to-video, audio-video |
| 2026-09-30 | 1751 | 19 | [`Iwannapose/minimax_h3_pdmd_4nfe_comfyui`](https://huggingface.co/Iwannapose/minimax_h3_pdmd_4nfe_comfyui) | text-to-video | video-generation, distillation, pdmd, lora, comfyui, text-to-video |
| 2026-12-02 | 1706 | 0 | [`ibyteohdear/Sulphur-3-I-fuse-twin-turbo`](https://huggingface.co/ibyteohdear/Sulphur-3-I-fuse-twin-turbo) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-13 | 1599 | 12 | [`zjwfufu/SMD-MiniMax-H3-Ref2VA-8step-ComfyUI`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-Ref2VA-8step-ComfyUI) | image-to-video | diffusion-single-file, smd, comfyui, diffusion-distillation, few-step, lora |
| 2026-11-22 | 1376 | 0 | [`ibyteohdear/10Eros-Max-Transformer_8stepTURBO_v1.0_hybrid`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_8stepTURBO_v1.0_hybrid) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-11-22 | 1324 | 4 | [`infosave/MiniMax-H3-Tiny-FewStep-cmf`](https://huggingface.co/infosave/MiniMax-H3-Tiny-FewStep-cmf) | text-to-video | cortiq, cmf, video, audio, text-to-audio-video, reference-to-video |
| 2026-11-05 | 1314 | 9 | [`sakamakismile/10Eros_Max_h3_8stepTURBO_beta6_NVFP4`](https://huggingface.co/sakamakismile/10Eros_Max_h3_8stepTURBO_beta6_NVFP4) |  | nvfp4, comfyui, quantized, license:other |
| 2026-11-04 | 1204 | 0 | [`Spectrallic/MiniMax-H3-PDMD-4step-int8-convrot`](https://huggingface.co/Spectrallic/MiniMax-H3-PDMD-4step-int8-convrot) | text-to-video | diffusion-single-file, int8, convrot, pdmd, distillation, few-step |
| 2026-11-19 | 1196 | 8 | [`ModelsLab/MiniMax-H3-Turbo-RL`](https://huggingface.co/ModelsLab/MiniMax-H3-Turbo-RL) | text-to-video | lora, video-generation, text-to-audio-video, ref2va, flow-dpo, text-to-video |
| 2026-11-18 | 1192 | 0 | [`sony3021919/MiniMax-H3-Turbo-Lora`](https://huggingface.co/sony3021919/MiniMax-H3-Turbo-Lora) | text-to-video | text-to-video, text-to-audio, audio-video, lora, comfyui, license:apache-2.0 |
| 2026-09-18 | 1067 | 0 | [`chfm/TaoMate-H3-3Step-ComfyUI`](https://huggingface.co/chfm/TaoMate-H3-3Step-ComfyUI) |  | taomate-h3, comfyui, lora, video, audio-video, 3-step |
| 2026-09-23 | 1017 | 8 | [`pdmd2026/pdmd_2NFE_lora`](https://huggingface.co/pdmd2026/pdmd_2NFE_lora) | text-to-video | video-generation, distillation, distribution-matching-distillation, pdmd, lora, text-to-video |
| 2026-12-05 | 928 | 0 | [`ibyteohdear/Sulphur-3-twin-turbo_VBVR_MOTION_FUSED`](https://huggingface.co/ibyteohdear/Sulphur-3-twin-turbo_VBVR_MOTION_FUSED) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-12-05 | 920 | 0 | [`ibyteohdear/Sulphur-3-tri-turbo_216`](https://huggingface.co/ibyteohdear/Sulphur-3-tri-turbo_216) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-12-05 | 920 | 0 | [`ibyteohdear/Sulphur-3-twin-turbo_216`](https://huggingface.co/ibyteohdear/Sulphur-3-twin-turbo_216) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-03 | 739 | 2 | [`fuobe-dev/MiniMax-H3-Turbo-LoRA-Pruned`](https://huggingface.co/fuobe-dev/MiniMax-H3-Turbo-LoRA-Pruned) |  | lora, comfyui, video-generation, license:apache-2.0 |
| 2026-10-03 | 739 | 2 | [`dipjeb/MiniMax-H3-Turbo-LoRA-Pruned`](https://huggingface.co/dipjeb/MiniMax-H3-Turbo-LoRA-Pruned) |  | lora, comfyui, video-generation, license:apache-2.0 |
| 2026-11-04 | 721 | 0 | [`taurusduan/Pika-H3-Flex-Turbo-LoRA`](https://huggingface.co/taurusduan/Pika-H3-Flex-Turbo-LoRA) | image-to-video | pika, pika-h3-flex, turbo, 4-step, 8-step, 2-step |
| 2026-09-30 | 715 | 32 | [`moe-kill/H3-Turbo-Neat`](https://huggingface.co/moe-kill/H3-Turbo-Neat) |  | lora, video-generation, image-generation, natural-look, en, zh |
| 2026-12-05 | 692 | 0 | [`ibyteohdear/10-MAX-twin-turbo_VBVR_MOTION_FUSED`](https://huggingface.co/ibyteohdear/10-MAX-twin-turbo_VBVR_MOTION_FUSED) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-12-05 | 673 | 0 | [`ibyteohdear/10-max-twin-turbo_VBVR_FUSED`](https://huggingface.co/ibyteohdear/10-max-twin-turbo_VBVR_FUSED) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-28 | 652 | 1 | [`Coffmeteor/MiniMaxH3-Realism-Turbo-Remix`](https://huggingface.co/Coffmeteor/MiniMaxH3-Realism-Turbo-Remix) |  | video-generation, en, license:other |
| 2026-12-05 | 643 | 0 | [`ibyteohdear/Sulphur-3-twin-turbo_VBVR_FUSED`](https://huggingface.co/ibyteohdear/Sulphur-3-twin-turbo_VBVR_FUSED) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-11-02 | 635 | 1 | [`OxBee/Pika-H3-Flex-Turbo-LoRA`](https://huggingface.co/OxBee/Pika-H3-Flex-Turbo-LoRA) | image-to-video | pika, pika-h3-flex, turbo, 4-step, 8-step, 2-step |
| 2026-12-08 | 603 | 3 | [`SweetSmile/MiniMax-H3-Hybrid-sweetsmile-LoRA`](https://huggingface.co/SweetSmile/MiniMax-H3-Hybrid-sweetsmile-LoRA) | text-to-video | dit, lora, few-step, turbo, acceleration, sweetsmile |
| 2026-12-03 | 589 | 0 | [`10e0/minimax-h3-fused-turbo-int8-convrot`](https://huggingface.co/10e0/minimax-h3-fused-turbo-int8-convrot) | image-text-to-video | diffusion-single-file, comfyui, int8, convrot, turbo, merge |
| 2026-11-18 | 567 | 0 | [`Nhat333765/Minimax-h3-Turbo`](https://huggingface.co/Nhat333765/Minimax-h3-Turbo) |  | video-generation, audio-video-generation, distillation, lora, lightx2v, license:other |
| 2026-09-18 | 540 | 2 | [`cgc-0521/minimax-h3-fused-turbo-int8-convrot`](https://huggingface.co/cgc-0521/minimax-h3-fused-turbo-int8-convrot) | image-text-to-video | diffusion-single-file, comfyui, int8, convrot, turbo, merge |
| 2026-10-07 | 528 | 1 | [`shuijiaodawang/Minimax-h3-Turbo`](https://huggingface.co/shuijiaodawang/Minimax-h3-Turbo) | image-to-video | t2v, i2v, r2v, image-to-video, en, zh |
| 2026-09-23 | 473 | 1 | [`EllipsesMark/Minimax-h3-Turbo`](https://huggingface.co/EllipsesMark/Minimax-h3-Turbo) | image-to-video | t2v, i2v, r2v, image-to-video, en, zh |
| 2026-10-23 | 461 | 0 | [`vftfnn/Minimax-h3-Turbo-new`](https://huggingface.co/vftfnn/Minimax-h3-Turbo-new) |  | video-generation, audio-video-generation, distillation, lora, lightx2v |
| 2026-11-02 | 442 | 1 | [`helao123/Pika-H3-Flex-Turbo-LoRA`](https://huggingface.co/helao123/Pika-H3-Flex-Turbo-LoRA) | image-to-video | pika, pika-h3-flex, turbo, 4-step, 8-step, 2-step |
| 2026-10-11 | 296 | 1 | [`Fnaneu77/minimax-h3_fl2v_8Step_motion_enhancer`](https://huggingface.co/Fnaneu77/minimax-h3_fl2v_8Step_motion_enhancer) | image-to-video | diffusion-single-file, text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video |
| 2026-10-21 | 293 | 0 | [`Assfnjk/MiniMax-H3-Turbo-Lora`](https://huggingface.co/Assfnjk/MiniMax-H3-Turbo-Lora) | text-to-video | text-to-video, text-to-audio, audio-video, lora, comfyui, license:apache-2.0 |
| 2026-10-04 | 259 | 1 | [`Kokosowek/MiniMax-H3-Turbo-Lora`](https://huggingface.co/Kokosowek/MiniMax-H3-Turbo-Lora) | text-to-video | text-to-video, text-to-audio, audio-video, lora, comfyui, license:apache-2.0 |
| 2026-12-08 | 259 | 0 | [`max00700000/MiniMax-H3-Turbo-Lora`](https://huggingface.co/max00700000/MiniMax-H3-Turbo-Lora) | text-to-video | text-to-video, text-to-audio, audio-video, lora, comfyui, license:apache-2.0 |
| 2026-10-13 | 257 | 2 | [`zjwfufu/SMD-MiniMax-H3-T2VA-4step-ComfyUI`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-T2VA-4step-ComfyUI) | text-to-video | diffusion-single-file, smd, comfyui, diffusion-distillation, few-step, lora |
| 2026-10-07 | 227 | 2 | [`zjwfufu/SMD-MiniMax-H3-Ref2VA-4step`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-Ref2VA-4step) | image-to-video | smd, diffusion-distillation, few-step, lora, minimax, video-generation |
| 2026-12-08 | 227 | 0 | [`taurusduan/MiniMax-H3-Turbo-Lora`](https://huggingface.co/taurusduan/MiniMax-H3-Turbo-Lora) | text-to-video | text-to-video, text-to-audio, audio-video, lora, comfyui, license:apache-2.0 |
| 2026-12-05 | 220 | 0 | [`ibyteohdear/10-MAX-twin-turbo_216`](https://huggingface.co/ibyteohdear/10-MAX-twin-turbo_216) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-07 | 139 | 1 | [`zjwfufu/SMD-MiniMax-H3-T2VA-8step`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-T2VA-8step) | text-to-video | smd, diffusion-distillation, few-step, lora, minimax, video-generation |
| 2026-10-07 | 132 | 3 | [`zjwfufu/SMD-MiniMax-H3-Ref2VA-8step`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-Ref2VA-8step) | image-to-video | smd, diffusion-distillation, few-step, lora, minimax, video-generation |
| 2026-10-07 | 123 | 2 | [`zjwfufu/SMD-MiniMax-H3-T2VA-4step`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-T2VA-4step) | text-to-video | smd, diffusion-distillation, few-step, lora, minimax, video-generation |
| 2026-12-12 | 123 | 0 | [`ibyteohdear/Sulphur-3-quad-turbo_216-S-16`](https://huggingface.co/ibyteohdear/Sulphur-3-quad-turbo_216-S-16) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-28 | 114 | 2 | [`StephenShumway/rigless-lora`](https://huggingface.co/StephenShumway/rigless-lora) |  | lora, character-swap, video, comfyui, license:other |
| 2026-12-01 | 110 | 0 | [`mcuo/Minimax-H3-Turbo-Fusion-INT8`](https://huggingface.co/mcuo/Minimax-H3-Turbo-Fusion-INT8) |  | diffusers:MiniMaxH3ModularPipeline |
| 2026-10-01 | 107 | 2 | [`Shishir1996/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview`](https://huggingface.co/Shishir1996/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview) | text-to-video | veda_tile_score_predictor, text-to-video, video, audio, text-to-audio-video, sparse-attention |
| 2026-09-28 | 106 | 0 | [`fbjr/h3-mutant-distill`](https://huggingface.co/fbjr/h3-mutant-distill) | text-to-video | comfyui, text-to-video, lora, license:other |
| 2026-10-13 | 97 | 4 | [`zjwfufu/SMD-MiniMax-H3-T2VA-8step-ComfyUI`](https://huggingface.co/zjwfufu/SMD-MiniMax-H3-T2VA-8step-ComfyUI) | text-to-video | diffusion-single-file, smd, comfyui, diffusion-distillation, few-step, lora |
| 2026-12-12 | 95 | 0 | [`ibyteohdear/Sulphur-3-tri-turbo_216-S-16`](https://huggingface.co/ibyteohdear/Sulphur-3-tri-turbo_216-S-16) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-11-03 | 81 | 0 | [`Perflow-Shuai/H3-AR-Few-Step-LoRA`](https://huggingface.co/Perflow-Shuai/H3-AR-Few-Step-LoRA) | text-to-video | autoregressive, few-step, 3-step, lora, audio-video, text-to-video |
| 2026-11-18 | 80 | 1 | [`manateelazycat/Pika-H3-Flex-Turbo-Ref2VA-AIPod`](https://huggingface.co/manateelazycat/Pika-H3-Flex-Turbo-Ref2VA-AIPod) |  | lazycat-aipod, pika-h3-flex-turbo-ref2va, video-generation, license:other |
| 2026-10-11 | 59 | 1 | [`robertbschuette/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview`](https://huggingface.co/robertbschuette/Minimax-H3-T2VA-Veda-8NFE-600Step-Preview) | text-to-video | veda_tile_score_predictor, text-to-video, ref-to-video, video, audio, text-to-audio-video |
| 2026-12-07 | 53 | 1 | [`RationallyPrime/10Eros-Max-8stepTurbo-Ref2VA-Orthfix-NVFP4`](https://huggingface.co/RationallyPrime/10Eros-Max-8stepTurbo-Ref2VA-Orthfix-NVFP4) | image-to-video | comfyui, ref2va, nvfp4, image-to-video, license:other |
| 2026-10-05 | 52 | 0 | [`lipengx1/MiniMax-H3-Semantic-Bridge`](https://huggingface.co/lipengx1/MiniMax-H3-Semantic-Bridge) |  | comfyui, video-generation, semantic-adapter, representation-learning, distillation, research |
| 2026-10-16 | 45 | 0 | [`Physis-AI/physisserve-minimaxh3_33b-same_step-ls-dev`](https://huggingface.co/Physis-AI/physisserve-minimaxh3_33b-same_step-ls-dev) | text-to-video | physisserve, autoregressive, video-generation, same-step-kv, text-to-video, license:other |
| 2026-09-29 | 41 | 3 | [`Efficient-Large-Model/LongLive-Plug-MiniMax-H3-few-step`](https://huggingface.co/Efficient-Large-Model/LongLive-Plug-MiniMax-H3-few-step) | text-to-video | peft, lora, distillation, few-step, text-to-video, license:other |
| 2026-09-29 | 38 | 0 | [`Efficient-Large-Model/LongLive-Plug-MiniMax-H3-cfg`](https://huggingface.co/Efficient-Large-Model/LongLive-Plug-MiniMax-H3-cfg) | text-to-video | peft, lora, distillation, cfg-distillation, text-to-video, license:other |
| 2026-11-24 | 0 | 261 | [`OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-SingularityV2-TriPrism-TurboFusion`](https://huggingface.co/OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-SingularityV2-TriPrism-TurboFusion) | image-to-video | comfyui, text-to-video, image-to-video, model-merge, prism, int8 |
| 2026-12-10 | 0 | 1 | [`KalponicStudio/Choloman-MiniMax-H3-Ojon`](https://huggingface.co/KalponicStudio/Choloman-MiniMax-H3-Ojon) | text-to-video | comfyui, ojon, w4a8, w6a8, text-to-video, audio-video-generation |
| 2026-09-18 | 0 | 15 | [`Asirus/minimax_h3_fl2va_pruned_int8_convrot_taomate_8_step`](https://huggingface.co/Asirus/minimax_h3_fl2va_pruned_int8_convrot_taomate_8_step) |  | custom, minimax_h3_fl2va_taomate_8step, minimax-h3-fl2va, taomate, audio-video-generation, video-generation |
| 2026-09-19 | 0 | 3 | [`Akilad/minimax_h3_taomate_3step_clarity_extreme_no_attn`](https://huggingface.co/Akilad/minimax_h3_taomate_3step_clarity_extreme_no_attn) |  | license:apache-2.0 |
| 2026-09-20 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-comfyui-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-20 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-lightx2v-turbo-4step-v0.1-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-lightx2v-turbo-4step-v0.1-comfy.safetensors-lora) |  | comfyui, lora |
| 2026-09-20 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-comfyui-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-20 | 0 | 5 | [`RunningHubAI/rh-minimax-h3-ref2v-turbo-4step-v0.1-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2v-turbo-4step-v0.1-comfyui-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-20 | 0 | 3 | [`RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-comfyui-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-20 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.0-768p-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.0-768p-comfyui-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-21 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-comfyui-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-21 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.1-768p-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.1-768p-comfyui-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-768p-sla-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-768p-sla-comfyui-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-21 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-fl2v-lightx2v-turbo-4step-v0.1-comfy-resized-avg-rank-21-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-lightx2v-turbo-4step-v0.1-comfy-resized-avg-rank-21-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-23 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-turbo-v4-step600-ema-dasiwaref2vahybridv1-0-curveproj1025-compat-v001-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-v4-step600-ema-dasiwaref2vahybridv1-0-curveproj1025-compat-v001-lora) |  | comfyui, lora |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-comfyui-t8-convert-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-comfyui-t8-convert-lora) |  | comfyui, lora |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-comfyui-resized-avg-rank-64-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-comfyui-resized-avg-rank-64-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4-comfyui-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4-comfyui-t8-lora) |  | comfyui, lora |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-converted.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-converted.safetensors-lora) |  | comfyui, lora |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-comfyui-bf16-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-comfyui-bf16-lora) |  | comfyui, lora |
| 2026-09-24 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-dmd-fl2va-8step-turbo-pruned.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-dmd-fl2va-8step-turbo-pruned.safetensors-lora) |  | comfyui, lora |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-v4-step600-comfyui-t8-convert-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-v4-step600-comfyui-t8-convert-lora) |  | comfyui, lora |
| 2026-09-25 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2v-turbo-8step-v1.0-768p-lora) |  | comfyui, lora |
| 2026-09-25 | 0 | 3 | [`RunningHubAI/rh-minimax-h3-hyperflow-8step-v1.0-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-hyperflow-8step-v1.0-comfyui-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-26 | 0 | 1 | [`RunningHubAI/rh-minimaxh3-turbo-shenanigans-lora`](https://huggingface.co/RunningHubAI/rh-minimaxh3-turbo-shenanigans-lora) |  | comfyui, lora |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2va-turbo-int8-convrot-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2va-turbo-int8-convrot-unet) | text-to-video | comfyui, unet, text-to-video |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-8step-motion-enhancer-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-8step-motion-enhancer-lora) |  | comfyui, lora |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-comfyui-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-comfyui-t8-lora) |  | comfyui, lora |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4step-ckpt850-t8-comfyui-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4step-ckpt850-t8-comfyui-lora) |  | comfyui, lora |
| 2026-09-28 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-v4-step600-ema-comfyui-b-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-v4-step600-ema-comfyui-b-lora) |  | comfyui, lora |
| 2026-09-28 | 0 | 6 | [`RunningHubAI/rh-minimax-h3-dmd-ref2va-8step-turbo-pruned.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-dmd-ref2va-8step-turbo-pruned.safetensors-lora) |  | comfyui, lora |
| 2026-09-29 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2va-bf16-turbo-multistep-fro099-r144-pruned.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2va-bf16-turbo-multistep-fro099-r144-pruned.safetensors-lora) |  | comfyui, lora |
| 2026-09-29 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-feihouremix-v0.6-compat-v001-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-feihouremix-v0.6-compat-v001-t8-lora) |  | comfyui, lora |
| 2026-09-30 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-comfyui-alpha8-t8-convert-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-comfyui-alpha8-t8-convert-lora) |  | comfyui, lora |
| 2026-09-30 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-4step-turbo-v4-pass2-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-4step-turbo-v4-pass2-lora) |  | comfyui, lora |
| 2026-10-02 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-comfyui-resized-avg-rank-64-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-768p-comfyui-resized-avg-rank-64-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-10-03 | 0 | 0 | [`cokeadrink/minimax-h3-fl2va-fp8-8step`](https://huggingface.co/cokeadrink/minimax-h3-fl2va-fp8-8step) |  |  |
| 2026-10-03 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turboref2v-turbo-8step-v1.0-768p-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turboref2v-turbo-8step-v1.0-768p-lora) |  | comfyui, lora |
| 2026-10-05 | 0 | 18 | [`Asirus/minimax_h3_ref2va_pruned_int8_convrot_taomate_8_step`](https://huggingface.co/Asirus/minimax_h3_ref2va_pruned_int8_convrot_taomate_8_step) |  | custom, minimax-h3-ref2va, taomate, audio-video-generation, video-generation, reference-generation |
| 2026-10-06 | 0 | 1 | [`Asirus/minimax_h3_ref2va_pdd_baked_int8_convrot`](https://huggingface.co/Asirus/minimax_h3_ref2va_pdd_baked_int8_convrot) | text-to-video | ComfyUI, MiniMax-H3, Ref2VA, PDD-Acc, video-generation, audio-video-generation |
| 2026-10-08 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-768p-sla-comfyui-bf16-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-768p-sla-comfyui-bf16-lora) |  | comfyui, lora |
| 2026-10-09 | 0 | 0 | [`mediaizy/MinimaxH3-Turbo_4to8steps_Hybrid_pruned`](https://huggingface.co/mediaizy/MinimaxH3-Turbo_4to8steps_Hybrid_pruned) |  |  |
| 2026-10-12 | 0 | 1 | [`agapes/minimax_h3_4step_lora_flashgen_v1.0_768p_ref2va_pruned_avg_rank_13_bf16`](https://huggingface.co/agapes/minimax_h3_4step_lora_flashgen_v1.0_768p_ref2va_pruned_avg_rank_13_bf16) |  |  |
| 2026-10-15 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4steps-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4steps-lora) |  | comfyui, lora |
| 2026-10-16 | 0 | 0 | [`T0ddy/frame-room-minimax-h3-singularity-pruned-turbo8-realism`](https://huggingface.co/T0ddy/frame-room-minimax-h3-singularity-pruned-turbo8-realism) |  |  |
| 2026-10-17 | 0 | 0 | [`RunningHubAI/rh-larryvrh-minimax-h3-turbo-lora-4ema-lora`](https://huggingface.co/RunningHubAI/rh-larryvrh-minimax-h3-turbo-lora-4ema-lora) |  | comfyui, lora |
| 2026-10-18 | 0 | 0 | [`rAVEUK/MiniMax-H3-Turbo`](https://huggingface.co/rAVEUK/MiniMax-H3-Turbo) | text-to-video | audio-video, turbo, comfyui, text-to-video, license:other |
| 2026-10-21 | 0 | 3 | [`ms13d/Minimax-h3-Singularity-TURBO`](https://huggingface.co/ms13d/Minimax-h3-Singularity-TURBO) |  |  |
| 2026-10-22 | 0 | 1 | [`angelarose210/Block-split_turbo_LoRA_MiniMax_H3_hybrid_blocks_25-49_only`](https://huggingface.co/angelarose210/Block-split_turbo_LoRA_MiniMax_H3_hybrid_blocks_25-49_only) |  | license:apache-2.0 |
| 2026-10-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-remix-hsa-turbo-v0.8-int8-pruned-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-remix-hsa-turbo-v0.8-int8-pruned-unet) | text-to-video | comfyui, unet, text-to-video |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-pdd-openvdn-lightx2v-303`](https://huggingface.co/AI-KSK/minimax-h3-pdd-openvdn-lightx2v-303) |  |  |
| 2026-11-05 | 0 | 3 | [`RunningHubAI/rh-minimax-h3-fused-refdelta-r1024-turbo8-mystic07-int8-convrot-r-unet`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fused-refdelta-r1024-turbo8-mystic07-int8-convrot-r-unet) | text-to-video | comfyui, unet, text-to-video |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v1.2-768p-lora) |  | comfyui, lora |
| 2026-11-06 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-4step-lora-flashgen-v1.0-768p-fl2va-pruned-avg-rank-13-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-4step-lora-flashgen-v1.0-768p-fl2va-pruned-avg-rank-13-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-11-07 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-4step-turbo-v4-pass1-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-4step-turbo-v4-pass1-lora) |  |  |
| 2026-11-07 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-hyperflow-8step-v1.0-comfyui-pruned-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-hyperflow-8step-v1.0-comfyui-pruned-bf16.safetensors-lora) |  |  |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-alpha8-t8-10erosmax-test4-pruned-compat-v001-alpha-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-4step-v0.1-alpha8-t8-10erosmax-test4-pruned-compat-v001-alpha-lora) |  |  |
| 2026-11-09 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-v4-step600-t8-10erosmax-test4-pruned-curveproj1025-exp-v001-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-v4-step600-t8-10erosmax-test4-pruned-curveproj1025-exp-v001-lora) |  |  |
| 2026-11-19 | 0 | 8 | [`circlestone-labs/MiniMax-H3-Image-Undistill-Lora`](https://huggingface.co/circlestone-labs/MiniMax-H3-Image-Undistill-Lora) |  | license:other |
| 2026-11-24 | 0 | 0 | [`RunningHubAI/rh-crown-hyperpdmd-hd-3-4-step-all-in-one-turbo-de-quantization-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-hyperpdmd-hd-3-4-step-all-in-one-turbo-de-quantization-minimax-h3-lora) |  |  |
| 2026-11-27 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-comfyui-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4step-ckpt500-comfyui-lora) |  |  |
| 2026-11-27 | 0 | 0 | [`RunningHubAI/rh-crown-hyperpdmd-hd-3-4-minimax-h3-turbo-lora`](https://huggingface.co/RunningHubAI/rh-crown-hyperpdmd-hd-3-4-minimax-h3-turbo-lora) |  |  |
| 2026-11-27 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-dmd-8step-turbo.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-dmd-8step-turbo.safetensors-lora) |  |  |
| 2026-11-27 | 0 | 4 | [`chdp207/minimax_h3_ref2va_LightX2V4step_Mystic05_NDE05mlp_W4A8_EdgeFP8`](https://huggingface.co/chdp207/minimax_h3_ref2va_LightX2V4step_Mystic05_NDE05mlp_W4A8_EdgeFP8) |  | license:apache-2.0 |
| 2026-12-09 | 0 | 0 | [`mimba/minimax-h3-fp8-turbo`](https://huggingface.co/mimba/minimax-h3-fp8-turbo) |  |  |
| 2026-09-14 | 0 | 20 | [`Asirus/TaoMate_H3_3_Step_LoRA`](https://huggingface.co/Asirus/TaoMate_H3_3_Step_LoRA) | text-to-video | comfyui, minimax_h3_lora, text-to-video, lora, turbo, 3-step |
| 2026-11-06 | 0 | 1 | [`akhaliq/p-h3-image-pdmd-2step-lora`](https://huggingface.co/akhaliq/p-h3-image-pdmd-2step-lora) | text-to-image | text-to-image, lora, distillation, pdmd, few-step, pruna-ai |
| 2026-10-29 | 0 | 0 | [`liran12345/h3-turbo-diffusion`](https://huggingface.co/liran12345/h3-turbo-diffusion) | image-text-to-video | image-to-video, audio-video-generation, dmd, bf16, turbodiffusion, image-text-to-video |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-10eros-max-h3-turbo-hybrid-beta4-int8-convrot-unet`](https://huggingface.co/RunningHubAI/rh-10eros-max-h3-turbo-hybrid-beta4-int8-convrot-unet) |  |  |
| 2026-11-22 | 0 | 1 | [`quifox/H3-Turbo-Runtime`](https://huggingface.co/quifox/H3-Turbo-Runtime) | text-to-video | video-generation, image-to-video, native-audio-video, low-vram, consumer-gpu, fast-inference |
| 2026-12-11 | 0 | 0 | [`ibyteohdear/h3-turbo-diffusers`](https://huggingface.co/ibyteohdear/h3-turbo-diffusers) |  | not-for-all-audiences |
| 2026-12-04 | 0 | 2 | [`KalponicStudio/TriPRISM-TurboFusion-Ojon`](https://huggingface.co/KalponicStudio/TriPRISM-TurboFusion-Ojon) | text-to-video | comfyui, ojon, w4a8, w6a8, text-to-video, audio-video-generation |
| 2026-10-05 | 0 | 0 | [`nixsn/DMAD`](https://huggingface.co/nixsn/DMAD) | text-to-video | text-to-audio-video, audio-video-generation, distillation, lora, text-to-video, arxiv:2610.02188 |
| 2026-10-16 | 0 | 4 | [`Asirus/TaoMate-H3-FL2VA-3Step-MAXQUALITY-BF16`](https://huggingface.co/Asirus/TaoMate-H3-FL2VA-3Step-MAXQUALITY-BF16) | image-to-video | custom, minimax_h3_lora, lora, 3-step, fl2va, turbo |
| 2026-11-04 | 0 | 15 | [`TurboDiffusion/TurboH3-FL2VA-I2VA`](https://huggingface.co/TurboDiffusion/TurboH3-FL2VA-I2VA) | image-text-to-video | image-to-video, audio-video-generation, dmd, bf16, int8, turbodiffusion |
| 2026-11-08 | 0 | 0 | [`chenzs/10Eros-Max-H3-beta5-NonTurbo`](https://huggingface.co/chenzs/10Eros-Max-H3-beta5-NonTurbo) | image-text-to-video | text-to-video, image-text-to-video, image-to-video, license:other |
| 2026-11-22 | 0 | 0 | [`RunningHubAI/rh-minimax-pi-h3-2step-fl2va-pruned-rank-64-fp16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-pi-h3-2step-fl2va-pruned-rank-64-fp16.safetensors-lora) |  |  |
| 2026-11-29 | 0 | 0 | [`RunningHubAI/rh-minimax-pi-h3-4step-fl2va-pruned-rank-64-fp16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-pi-h3-4step-fl2va-pruned-rank-64-fp16.safetensors-lora) |  |  |
| 2026-11-04 | 0 | 2 | [`manateelazycat/Pika-H3-Flex-Turbo-LoRA-AIPod`](https://huggingface.co/manateelazycat/Pika-H3-Flex-Turbo-LoRA-AIPod) | text-to-video | text-to-video, license:other |
| 2026-09-21 | 0 | 1 | [`RunningHubAI/rh-taomate-h3-step3000-comfyui-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-taomate-h3-step3000-comfyui-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-09-27 | 0 | 0 | [`RunningHubAI/rh-taomate-h3-3step-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-taomate-h3-3step-comfy.safetensors-lora) |  | comfyui, lora |
| 2026-11-04 | 0 | 0 | [`akhaliq/p-h3-image-2step-lora`](https://huggingface.co/akhaliq/p-h3-image-2step-lora) |  |  |

### 06-加速LoRA-Acc

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-05 | 151 | 2 | [`A20labs/MiniMax-H3-Acc-LoRAs`](https://huggingface.co/A20labs/MiniMax-H3-Acc-LoRAs) | text-to-video | videox_fun, text-to-video, arxiv:2607.26004, license:other |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2va-acc-8step-pruned-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2va-acc-8step-pruned-comfy.safetensors-lora) |  | comfyui, lora |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2va-acc-8step-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2va-acc-8step-comfy.safetensors-lora) |  | comfyui, lora |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2va-acc-8step-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2va-acc-8step-comfy.safetensors-lora) |  | comfyui, lora |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2va-acc-8step-pruned-comfy.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2va-acc-8step-pruned-comfy.safetensors-lora) |  | comfyui, lora |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-six-times-acceleration-291`](https://huggingface.co/AI-KSK/minimax-h3-six-times-acceleration-291) |  |  |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ref2va-acc-8step-comfyui-pdd-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ref2va-acc-8step-comfyui-pdd-t8-lora) |  | comfyui, lora |
| 2026-09-14 | 0 | 3 | [`coolthor/H3-Super-Acceleration-Turing`](https://huggingface.co/coolthor/H3-Super-Acceleration-Turing) | image-to-video | comfyui, ltx-video, turing, sm75, int8, convrot |
| 2026-10-28 | 0 | 0 | [`Coffmeteor/H3-Accelerator`](https://huggingface.co/Coffmeteor/H3-Accelerator) |  | video-generation, en |

### 07-FastH3蒸馏

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-20 | 426300 | 210 | [`FastVideo/FastH3-Omni-Comfy`](https://huggingface.co/FastVideo/FastH3-Omni-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, license:other |
| 2026-10-06 | 103208 | 43 | [`FastVideo/FastVideo-FastH3-Trim-Comfy`](https://huggingface.co/FastVideo/FastVideo-FastH3-Trim-Comfy) |  | diffusion-single-file, comfyui, license:other |
| 2026-10-20 | 29898 | 17 | [`FastVideo/FastH3-Omni-NVFP4-QAD-Comfy`](https://huggingface.co/FastVideo/FastH3-Omni-NVFP4-QAD-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, nvfp4, qad |
| 2026-10-06 | 18128 | 11 | [`FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4-Comfy`](https://huggingface.co/FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4-Comfy) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-14 | 12636 | 1 | [`yniw/MiniMax-H3-mmh3`](https://huggingface.co/yniw/MiniMax-H3-mmh3) | text-to-video | fasth3, taomate, pdmd, dmad, pi-h3, dwd |
| 2026-12-08 | 9895 | 19 | [`TensorForger/Steppe-H3-Video`](https://huggingface.co/TensorForger/Steppe-H3-Video) | video-to-video | steppe, latent-upscaler, upscaler, super-resolution, video-super-resolution, frame-interpolation |
| 2026-10-18 | 8886 | 4 | [`berryber09/MiniMax-H3-FastH3-VSA-4step-pruned-w4a8`](https://huggingface.co/berryber09/MiniMax-H3-FastH3-VSA-4step-pruned-w4a8) | image-to-video | comfyui, w4a8, quantized, image-to-video, vsa, distilled |
| 2026-10-20 | 7602 | 9 | [`FastVideo/FastH3-Omni-FP8-Comfy`](https://huggingface.co/FastVideo/FastH3-Omni-FP8-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, fp8, license:other |
| 2026-11-30 | 6941 | 15 | [`TensorForger/Steppe-H3-to-Flux.2`](https://huggingface.co/TensorForger/Steppe-H3-to-Flux.2) | image-to-image | steppe, latent-translator, vae, vae-decoder, comfyui, minimax-h3-image |
| 2026-09-16 | 3774 | 34 | [`realrebelai/FastH3-V2_GGUFs`](https://huggingface.co/realrebelai/FastH3-V2_GGUFs) | text-to-video | comfyui, gguf, video, text-to-video, minimax, fastvideo |
| 2026-09-25 | 3377 | 1 | [`ZawShiShawn/Gestura-FastH3-GGUF`](https://huggingface.co/ZawShiShawn/Gestura-FastH3-GGUF) | text-to-video | gguf, android, video, quantized, text-to-video, image-to-video |
| 2026-10-23 | 2211 | 7 | [`berryber09/FastH3-OmniRef-8step-pruned-w4a8`](https://huggingface.co/berryber09/FastH3-OmniRef-8step-pruned-w4a8) | text-to-video | text-to-video, reference-to-video, comfyui, w4a8, quantized, license:other |
| 2026-10-21 | 1880 | 6 | [`sandpies/FastH3-OmniRef-V2-Hybrid-int8-ComfyUI`](https://huggingface.co/sandpies/FastH3-OmniRef-V2-Hybrid-int8-ComfyUI) |  | diffusion-single-file, comfyui, int8, w4a8, license:other |
| 2026-10-05 | 1562 | 58 | [`FastVideo/FastVideo-FastH3-Omni-8-Step-V1`](https://huggingface.co/FastVideo/FastVideo-FastH3-Omni-8-Step-V1) |  | video-generation, reference-to-video, text-to-audio-video, fastvideo, fasth3-omni, license:other |
| 2026-10-17 | 1238 | 15 | [`FastVideo/FastH3-Omni-NVFP4-QAD`](https://huggingface.co/FastVideo/FastH3-Omni-NVFP4-QAD) |  | video-generation, reference-to-video, text-to-audio-video, fastvideo, fasth3-omni, nvfp4 |
| 2026-10-20 | 841 | 2 | [`tsolful/FastH3-Omni-Comfy-INT4mixed-INT6GPTQ`](https://huggingface.co/tsolful/FastH3-Omni-Comfy-INT4mixed-INT6GPTQ) | text-to-video | diffusion-single-file, comfyui, omniref, text-to-video, ref-to-video, video-audio |
| 2026-10-21 | 837 | 0 | [`QrusherZA/MiniMaxH3_Omni`](https://huggingface.co/QrusherZA/MiniMaxH3_Omni) | image-text-to-video | fasth3, fasth3-omni, ref2va, lora, svd, pdd |
| 2026-10-05 | 775 | 3 | [`FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4-Consumer`](https://huggingface.co/FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4-Consumer) | text-to-video | video-generation, text-to-video, audio, fastvideo, nvfp4, license:other |
| 2026-10-23 | 698 | 0 | [`AutismoBall/FastH3-Omni-Comfy`](https://huggingface.co/AutismoBall/FastH3-Omni-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, license:other |
| 2026-10-17 | 454 | 12 | [`FastVideo/FastH3-QAD-v2`](https://huggingface.co/FastVideo/FastH3-QAD-v2) | text-to-video | video-generation, text-to-video, audio, fastvideo, nvfp4, qad |
| 2026-10-03 | 372 | 12 | [`FastVideo/FastVideo-FastH3-Trim-8-Step-NVFP4`](https://huggingface.co/FastVideo/FastVideo-FastH3-Trim-8-Step-NVFP4) | text-to-video | video-generation, text-to-video, audio, fastvideo, nvfp4, pruned |
| 2026-10-17 | 320 | 3 | [`FastVideo/FastH3-Omni-FP8`](https://huggingface.co/FastVideo/FastH3-Omni-FP8) |  | video-generation, reference-to-video, text-to-audio-video, fastvideo, fasth3-omni, fp8 |
| 2026-11-09 | 275 | 0 | [`feverdoingwork/FastH3-Omni-8-Step-V1-W4A8`](https://huggingface.co/feverdoingwork/FastH3-Omni-8-Step-V1-W4A8) |  | quantized, w4a8, fasth3-omni, video-generation, license:other |
| 2026-12-04 | 245 | 6 | [`alibabagroup/SparkStreamer-H3-33B-158F-4Step-FP8`](https://huggingface.co/alibabagroup/SparkStreamer-H3-33B-158F-4Step-FP8) | image-to-video | pytorch, image-to-video, video-generation, audio-generation, autoregressive, sparkstreamer |
| 2026-09-15 | 211 | 10 | [`rzgar/FastVideo-FastH3-Motion-Enhanced-Comfy`](https://huggingface.co/rzgar/FastVideo-FastH3-Motion-Enhanced-Comfy) | image-to-video | diffusion-single-file, text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video |
| 2026-10-07 | 211 | 0 | [`TechnoBaptist/FastVideo-FastH3-Trim-Comfy`](https://huggingface.co/TechnoBaptist/FastVideo-FastH3-Trim-Comfy) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-18 | 206 | 0 | [`PixWizardry/FastH3-Omni-Full-BF16-for-ComfyUI`](https://huggingface.co/PixWizardry/FastH3-Omni-Full-BF16-for-ComfyUI) | image-text-to-video | diffusion-single-file, comfyui, fasth3, fasth3-omni, reference-to-video, audio-video-generation |
| 2026-10-28 | 153 | 0 | [`zhang821102/FastH3-Omni-Comfy`](https://huggingface.co/zhang821102/FastH3-Omni-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, license:other |
| 2026-10-05 | 141 | 3 | [`FastVideo/FastVideo-FastH3-8-Step-V2-FP8`](https://huggingface.co/FastVideo/FastVideo-FastH3-8-Step-V2-FP8) | text-to-video | video-generation, text-to-video, audio, fastvideo, fp8, license:other |
| 2026-09-25 | 135 | 0 | [`ZawShiShawn/Gestura-FastH3-LiteRT`](https://huggingface.co/ZawShiShawn/Gestura-FastH3-LiteRT) | text-to-video | litert, tflite, android, video, quantized, text-to-video |
| 2026-10-03 | 110 | 8 | [`FastVideo/FastVideo-FastH3-Trim-8-Step`](https://huggingface.co/FastVideo/FastVideo-FastH3-Trim-8-Step) | text-to-video | video-generation, text-to-video, audio, fastvideo, bf16, pruned |
| 2026-10-03 | 88 | 2 | [`FastVideo/FastVideo-FastH3-Trim-8-Step-FP8`](https://huggingface.co/FastVideo/FastVideo-FastH3-Trim-8-Step-FP8) | text-to-video | video-generation, text-to-video, audio, fastvideo, fp8, pruned |
| 2026-12-03 | 85 | 0 | [`Evolverocks/pi-H3`](https://huggingface.co/Evolverocks/pi-H3) | image-text-to-video | flow-matching, distillation, text-to-audio-video, image-to-audio-video, comfyui, image-text-to-video |
| 2026-10-07 | 47 | 0 | [`Goghor/FastVideo-FastH3-Trim-Comfy`](https://huggingface.co/Goghor/FastVideo-FastH3-Trim-Comfy) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-14 | 44 | 1 | [`infosave/FastH3-4-step-Preview-v1-VSA-cmf`](https://huggingface.co/infosave/FastH3-4-step-Preview-v1-VSA-cmf) | text-to-video | cortiq, cmf, video, audio, text-to-audio-video, few-step |
| 2026-10-22 | 28 | 0 | [`jerryAIpku/FastH3-Omni-FP8-Comfy`](https://huggingface.co/jerryAIpku/FastH3-Omni-FP8-Comfy) |  | diffusion-single-file, comfyui, fasth3-omni, reference-to-video, fp8, license:other |
| 2026-10-12 | 24 | 0 | [`cokeadrink/fasth3-v2-native-blackwell`](https://huggingface.co/cokeadrink/fasth3-v2-native-blackwell) | text-to-video | fastvideo, text-to-video, audio, nvfp4, license:other, diffusers:MiniMaxH3ModularPipeline |
| 2026-11-07 | 5 | 0 | [`Cesrex/FastVideo-FastH3-8-Step-V2`](https://huggingface.co/Cesrex/FastVideo-FastH3-8-Step-V2) | text-to-video | text-to-video, video, audio, text-to-audio-video, distillation, dmd2 |
| 2026-09-22 | 4 | 0 | [`FanzCEO/FastVideo-FastH3-8-Step-V2`](https://huggingface.co/FanzCEO/FastVideo-FastH3-8-Step-V2) | text-to-video | text-to-video, video, audio, text-to-audio-video, distillation, dmd2 |
| 2026-09-23 | 3 | 0 | [`gurujack/splashspeed-FastH3-8-Step-V2`](https://huggingface.co/gurujack/splashspeed-FastH3-8-Step-V2) | text-to-video | text-to-video, video, audio, text-to-audio-video, distillation, dmd2 |
| 2026-09-16 | 0 | 1 | [`QrusherZA/FastH3_V2-LoRA-Experimental`](https://huggingface.co/QrusherZA/FastH3_V2-LoRA-Experimental) |  |  |
| 2026-09-16 | 0 | 3 | [`FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4`](https://huggingface.co/FastVideo/FastVideo-FastH3-8-Step-V2-NVFP4) | text-to-video | uniserve, text-to-video, text-to-audio-video, fastvideo, fasth3, nvfp4 |
| 2026-09-16 | 0 | 0 | [`FastVideo/FastVideo-FastH3-4-step-Preview-v1-VSA-DataFree-NVFP4`](https://huggingface.co/FastVideo/FastVideo-FastH3-4-step-Preview-v1-VSA-DataFree-NVFP4) | text-to-video | uniserve, text-to-video, text-to-audio-video, fastvideo, fasth3, nvfp4 |
| 2026-09-17 | 0 | 0 | [`vanch007/FastVideo-FastH3-8-Step-V2-MLX-INT6`](https://huggingface.co/vanch007/FastVideo-FastH3-8-Step-V2-MLX-INT6) | text-to-video | mlx, fastvideo, apple-silicon, text-to-video, quant, en |
| 2026-09-17 | 0 | 0 | [`vanch007/FastVideo-FastH3-8-Step-V2-MLX-INT8`](https://huggingface.co/vanch007/FastVideo-FastH3-8-Step-V2-MLX-INT8) | text-to-video | mlx, fastvideo, apple-silicon, text-to-video, quant, en |
| 2026-09-24 | 0 | 0 | [`KyleNeverGivesUp/FastH3-4-step-Preview-v1-r16-int8`](https://huggingface.co/KyleNeverGivesUp/FastH3-4-step-Preview-v1-r16-int8) | text-to-video | fastvideo, text-to-video, video, audio, text-to-audio-video, fasth3 |
| 2026-09-30 | 0 | 0 | [`kevin-mi/FastH3-8step-V2-overlay`](https://huggingface.co/kevin-mi/FastH3-8step-V2-overlay) |  | sglang-diffusion, overlay, fasth3 |
| 2026-10-11 | 0 | 0 | [`cokeadrink/fasth3-int8`](https://huggingface.co/cokeadrink/fasth3-int8) |  |  |
| 2026-10-18 | 0 | 1 | [`StillDeadcode/fasth3-8-step-v2-fp8`](https://huggingface.co/StillDeadcode/fasth3-8-step-v2-fp8) | text-to-video | radiance, rocm, amd, rdna4, fp8, text-to-video |
| 2026-10-20 | 0 | 2 | [`wangpuleisi/FastH3-OmniRef-Comfy`](https://huggingface.co/wangpuleisi/FastH3-OmniRef-Comfy) |  |  |
| 2026-10-21 | 0 | 1 | [`Niehen6174/FastH3-Omni-overlay`](https://huggingface.co/Niehen6174/FastH3-Omni-overlay) |  | sglang, overlay, license:other |
| 2026-11-10 | 0 | 1 | [`StillDeadcode/fasth3-8-step-v2-i8`](https://huggingface.co/StillDeadcode/fasth3-8-step-v2-i8) | text-to-video | radiance, rocm, amd, rdna4, int8, w8a8 |
| 2026-11-29 | 0 | 0 | [`AI-KSK/fasth3-omniref-r2v-322`](https://huggingface.co/AI-KSK/fasth3-omniref-r2v-322) |  | comfyui, workflow, fastvideo, fasth3, omniref, reference-to-video |
| 2026-12-07 | 0 | 0 | [`Qq1023898029/Waitan-H3-Live-NVFP4`](https://huggingface.co/Qq1023898029/Waitan-H3-Live-NVFP4) | image-to-video | fasth3, nvfp4, blackwell, sm120, interactive-short-drama, ref2va |
| 2026-10-24 | 0 | 0 | [`DimitriTasis/sleevrapi-comfyui-h3`](https://huggingface.co/DimitriTasis/sleevrapi-comfyui-h3) |  | comfyui, fasth3, nvfp4, reference-to-video, en, license:other |
| 2026-12-01 | 0 | 3 | [`Alex240z/H3_Noise_Fix_v2`](https://huggingface.co/Alex240z/H3_Noise_Fix_v2) | text-to-image | comfyui, text-to-image, lora, denoising, self-distillation, license:apache-2.0 |
| 2026-12-04 | 0 | 31 | [`dc-ai/AnyFlow2-LoRA-Collections`](https://huggingface.co/dc-ai/AnyFlow2-LoRA-Collections) | text-to-image | anyflow2, lora, diffusion-distillation, text-to-image, text-to-video, audio-video-generation |

### 08-ControlNet控制

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-09-22 | 25130 | 99 | [`alibaba-pai/MiniMax-H3-Fun-Controlnet-Union-2.0`](https://huggingface.co/alibaba-pai/MiniMax-H3-Fun-Controlnet-Union-2.0) | text-to-video | videox_fun, controlnet, controlnet-union, video-to-video, image-text-to-video, text-to-video |
| 2026-10-10 | 3211 | 3 | [`berryber09/MiniMax-H3-Fun-Controlnet-Union-2.0-pruned-w4a8`](https://huggingface.co/berryber09/MiniMax-H3-Fun-Controlnet-Union-2.0-pruned-w4a8) |  | controlnet, comfyui, w4a8, quantized, license:other |
| 2026-11-17 | 544 | 24 | [`akhaliq/MiniMax-H3-Image-Fun-Controlnet-Union-2.0`](https://huggingface.co/akhaliq/MiniMax-H3-Image-Fun-Controlnet-Union-2.0) | text-to-image | videox_fun, controlnet, controlnet-union, text-to-image, image-to-image, ml-intern |
| 2026-10-25 | 0 | 1 | [`fesvhtr/PGH-minimax-h3-hot3d-controlnet`](https://huggingface.co/fesvhtr/PGH-minimax-h3-hot3d-controlnet) | image-to-video | controlnet, lora, image-to-video, dataset:bop-benchmark/hot3d |
| 2026-12-10 | 0 | 0 | [`vdaular/comfy-MiniMax-H3-workflows`](https://huggingface.co/vdaular/comfy-MiniMax-H3-workflows) | image-to-video | comfyui, llama-cpp, latent-upscaler, first-last-frame, flf, bridge |

### 09-风格题材LoRA

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-26 | 3339356 | 254 | [`Efficient-Large-Model/Open-H3-Regenerate-2K`](https://huggingface.co/Efficient-Large-Model/Open-H3-Regenerate-2K) | video-to-video | lora, video-refinement, sol-engine, video-to-video, license:other |
| 2026-10-28 | 810575 | 358 | [`PrunaAI/P-Image-OSS-Comfy`](https://huggingface.co/PrunaAI/P-Image-OSS-Comfy) | text-to-image | diffusion-single-file, comfyui, text-to-image, image-to-image, image-generation, image-editing |
| 2026-10-22 | 352375 | 450 | [`Viggle/Viggle-Remake`](https://huggingface.co/Viggle/Viggle-Remake) | video-to-video | gguf, video-editing, character-replacement, video-to-video, lora, license:other |
| 2026-11-09 | 185087 | 80 | [`Efficient-Large-Model/Open-H3-Regenerate-2K-IC`](https://huggingface.co/Efficient-Large-Model/Open-H3-Regenerate-2K-IC) | video-to-video | lora, video-refinement, video-super-resolution, sol-engine, video-to-video, license:other |
| 2026-10-29 | 145473 | 633 | [`Pika-Labs/Pika-H3-Flex`](https://huggingface.co/Pika-Labs/Pika-H3-Flex) | image-to-video | pika-h3-flex, video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-09-25 | 129414 | 884 | [`akatz-ai/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/akatz-ai/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, lora, character-swap, video-editing, ref2va, comfyui |
| 2026-11-20 | 82361 | 89 | [`akatz-ai/MiniMax-H3-Image-Character-Swap-LoRA`](https://huggingface.co/akatz-ai/MiniMax-H3-Image-Character-Swap-LoRA) | image-to-image | diffusion-single-file, minimax-h3-image, lora, character-swap, image-editing, comfyui |
| 2026-10-30 | 70949 | 4 | [`dseditor/minimax-h3-studio-assets`](https://huggingface.co/dseditor/minimax-h3-studio-assets) |  | comfyui, lora |
| 2026-11-05 | 58804 | 1 | [`yachiyo8080/P-H3-Image-Comfy`](https://huggingface.co/yachiyo8080/P-H3-Image-Comfy) | text-to-image | diffusion-single-file, comfyui, text-to-image, image-to-image, image-generation, image-editing |
| 2026-11-16 | 45357 | 13 | [`t8star/Minimax-H3-Image-Exp-Comfy`](https://huggingface.co/t8star/Minimax-H3-Image-Exp-Comfy) | text-to-image | comfyui, image-generation, image-editing, lora, experimental, text-to-image |
| 2026-10-07 | 39299 | 32 | [`JOKER141/H3-Fight-Flow-Fight-Interaction-LoRA`](https://huggingface.co/JOKER141/H3-Fight-Flow-Fight-Interaction-LoRA) |  | lora, video-generation, weapon-combat, action, motion, en |
| 2026-11-23 | 35828 | 243 | [`HikariDawn/CodecOPSD-H3-Ref2VA`](https://huggingface.co/HikariDawn/CodecOPSD-H3-Ref2VA) | image-text-to-video | lora, video-generation, reference-to-video, token-pruning, distillation, image-text-to-video |
| 2026-12-07 | 32767 | 4 | [`sfumato-ai/AnyFlow2-H3-safetensors`](https://huggingface.co/sfumato-ai/AnyFlow2-H3-safetensors) |  | anyflow2, lora, video-generation, tela, arxiv:2612.05524, license:apache-2.0 |
| 2026-11-19 | 22626 | 96 | [`Nebsh/Seedreamstyle-H3-6K`](https://huggingface.co/Nebsh/Seedreamstyle-H3-6K) | text-to-image | lora, comfyui, photography, cinematic, text-to-image, en |
| 2026-09-27 | 21440 | 580 | [`pablodawson/MiniMax-H3-360-Orbit-LoRA`](https://huggingface.co/pablodawson/MiniMax-H3-360-Orbit-LoRA) | image-text-to-video | lora, image-to-video, first-last-frame, flf2v, camera-control, orbit |
| 2026-09-17 | 13778 | 170 | [`VideoRebirthAI/hyperflow`](https://huggingface.co/VideoRebirthAI/hyperflow) | image-text-to-video | hyperflow-h3, lora, video-generation, audio-video-generation, text-to-video, image-to-video |
| 2026-11-25 | 12387 | 445 | [`Ashmotv/H3-Style-Transfer-LoRA`](https://huggingface.co/Ashmotv/H3-Style-Transfer-LoRA) | image-to-video | image-to-video, video-to-video, lora, ref2va, style-transfer, comfyui |
| 2026-11-05 | 11235 | 8 | [`SOLRICKS/MiniMax-H3-Upscaler`](https://huggingface.co/SOLRICKS/MiniMax-H3-Upscaler) | video-to-video | comfyui, video-upscaling, lora, int8, experimental, latent-upscaler |
| 2026-11-02 | 10946 | 0 | [`drawthingsai/Pika-H3-Flex`](https://huggingface.co/drawthingsai/Pika-H3-Flex) | image-to-video | video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-10-14 | 10897 | 19 | [`Imagineer13/H3-Anti-Burn-LoRA`](https://huggingface.co/Imagineer13/H3-Anti-Burn-LoRA) | text-to-video | lora, video, video-continuation, comfyui, text-to-video, license:other |
| 2026-09-20 | 9521 | 113 | [`Cseti/MiniMax-H3_Ref2VA-LoRA-CrossView-Warp_v1`](https://huggingface.co/Cseti/MiniMax-H3_Ref2VA-LoRA-CrossView-Warp_v1) |  | video-generation, lora, ref2va, novel-view-synthesis, camera-viewpoint, re-camera |
| 2026-11-25 | 8640 | 27 | [`ausboss/MiniMax-H3-Image-Outpaint-LoRA`](https://huggingface.co/ausboss/MiniMax-H3-Image-Outpaint-LoRA) | image-to-image | lora, outpainting, uncrop, minimax-h3-image, comfyui, ai-toolkit |
| 2026-11-23 | 7503 | 2 | [`zavierd/h3`](https://huggingface.co/zavierd/h3) |  | lora, comfyui, not-for-all-audiences |
| 2026-10-16 | 5776 | 41 | [`nynxz/Qwen3.5-9B`](https://huggingface.co/nynxz/Qwen3.5-9B) | image-text-to-text | comfyui, qwen3.5, lora, prompt-rewriting, text-to-video, image-to-video |
| 2026-09-16 | 5740 | 26 | [`JOKER141/MiniMaxH3-GunFu-Gunfight-LORA`](https://huggingface.co/JOKER141/MiniMaxH3-GunFu-Gunfight-LORA) |  | lora, video-generation, action, motion, gunfu, en |
| 2026-09-16 | 5655 | 8 | [`poopooness/H3-Loras`](https://huggingface.co/poopooness/H3-Loras) | text-to-video | lora, text-to-video, audio-video, license:apache-2.0 |
| 2026-10-30 | 4567 | 70 | [`WepeNerd/H3_Ripple`](https://huggingface.co/WepeNerd/H3_Ripple) | video-to-video | lora, comfyui, video-editing, video-to-video |
| 2026-10-22 | 4466 | 31 | [`taobao-content-ai/MiniMax-H3-PTD-RefAsymOPD-LoRAs`](https://huggingface.co/taobao-content-ai/MiniMax-H3-PTD-RefAsymOPD-LoRAs) | image-to-video | video-generation, audio-generation, distillation, lora, image-to-video, arxiv:2607.26004 |
| 2026-11-26 | 4372 | 0 | [`Uhvg856/Viggle-Remake`](https://huggingface.co/Uhvg856/Viggle-Remake) | video-to-video | gguf, video-editing, character-replacement, video-to-video, lora, license:other |
| 2026-11-20 | 4341 | 12 | [`Agnes-AI/Agnes-Video-H3-MoE`](https://huggingface.co/Agnes-AI/Agnes-Video-H3-MoE) | text-to-video | video-audio-generation, mixture-of-experts, sparse-moe, lora, text-to-video, license:other |
| 2026-11-29 | 4331 | 0 | [`andrewbobrov38/Viggle-Remake`](https://huggingface.co/andrewbobrov38/Viggle-Remake) | video-to-video | gguf, video-editing, character-replacement, video-to-video, lora, license:other |
| 2026-09-17 | 3864 | 7 | [`t8star/Semantic-Bridge-Comfy`](https://huggingface.co/t8star/Semantic-Bridge-Comfy) |  | comfyui, semantic-bridge, conditioning-adapter, t8, zh, en |
| 2026-11-11 | 3700 | 0 | [`S3ckn11g0r/CROWN-H3-VFX-Combat-Boost`](https://huggingface.co/S3ckn11g0r/CROWN-H3-VFX-Combat-Boost) | text-to-video | lora, comfyui, ninecrowns, concept, martial-arts, vfx |
| 2026-11-17 | 3622 | 0 | [`Resize8004/Minimax-H3-Image-Exp-Comfy`](https://huggingface.co/Resize8004/Minimax-H3-Image-Exp-Comfy) | text-to-image | comfyui, image-generation, image-editing, lora, experimental, text-to-image |
| 2026-11-18 | 3419 | 55 | [`VoidEclipseAI/MiniMax-H3-ReFrame-VideoInpainting-LoRA`](https://huggingface.co/VoidEclipseAI/MiniMax-H3-ReFrame-VideoInpainting-LoRA) | video-to-video | lora, video-editing, video-inpainting, comfyui, reframe, reframevideo |
| 2026-11-23 | 2932 | 19 | [`HikariDawn/CodecOPSD-H3-Image`](https://huggingface.co/HikariDawn/CodecOPSD-H3-Image) | image-to-image | lora, image-generation, reference-to-image, token-pruning, distillation, image-to-image |
| 2026-10-19 | 2684 | 14 | [`JOKER141/H3-superhuman-combat-lora`](https://huggingface.co/JOKER141/H3-superhuman-combat-lora) |  | lora, video-generation, superhuman, action, motion, en |
| 2026-10-08 | 2678 | 99 | [`akatz-ai/MiniMax-H3-Person-Remover-LoRA`](https://huggingface.co/akatz-ai/MiniMax-H3-Person-Remover-LoRA) | video-to-video | diffusion-single-file, ref2va, lora, person-removal, video-editing, comfyui |
| 2026-09-28 | 2657 | 66 | [`MATLOWAI/MiniMax-H3-ORB360-CardSpin`](https://huggingface.co/MATLOWAI/MiniMax-H3-ORB360-CardSpin) | image-to-video | lora, video, ref2va, orbit, camera-control, novel-view |
| 2026-11-19 | 2546 | 0 | [`waryusya/waryusya_MiniMaxH3`](https://huggingface.co/waryusya/waryusya_MiniMaxH3) | text-to-image | text-to-image, lora, text-to-video, image-to-video, license:apache-2.0 |
| 2026-11-02 | 2515 | 4 | [`Efficient-Large-Model/Open-H3-Regenerate-2K-LoRA`](https://huggingface.co/Efficient-Large-Model/Open-H3-Regenerate-2K-LoRA) | video-to-video | lora, video-refinement, sol-engine, video-to-video, license:other |
| 2026-11-11 | 2512 | 1 | [`S3ckn11g0r/CROWN-H3-Perfect-Hands-Eyes-Anatomy`](https://huggingface.co/S3ckn11g0r/CROWN-H3-Perfect-Hands-Eyes-Anatomy) | text-to-video | lora, comfyui, ninecrowns, concept, dance, anatomy |
| 2026-11-06 | 2508 | 0 | [`sony3021919/P-H3-Image-Comfy`](https://huggingface.co/sony3021919/P-H3-Image-Comfy) | text-to-image | diffusion-single-file, comfyui, text-to-image, image-to-image, image-generation, image-editing |
| 2026-11-17 | 2282 | 6 | [`JOKER141/H3-Dance-LoRA_Beat-Sync-Concept-Slider`](https://huggingface.co/JOKER141/H3-Dance-LoRA_Beat-Sync-Concept-Slider) |  | lora, concept-slider, video-generation, dance, choreography, beat-sync |
| 2026-10-20 | 2137 | 50 | [`taobao-content-ai/MiniMax-H3-PTD-LoRAs`](https://huggingface.co/taobao-content-ai/MiniMax-H3-PTD-LoRAs) | image-to-video | video-generation, audio-generation, distillation, lora, image-to-video, arxiv:2610.11498 |
| 2026-11-05 | 1917 | 4 | [`Zakyrie/minimax-h3-beauty-clarity-enhancer`](https://huggingface.co/Zakyrie/minimax-h3-beauty-clarity-enhancer) | text-to-video | lora, minimax, text-to-video, video-generation, detailer, enhancer |
| 2026-11-11 | 1914 | 0 | [`ziggishh/Viggle-Remake`](https://huggingface.co/ziggishh/Viggle-Remake) | video-to-video | gguf, video-editing, character-replacement, video-to-video, lora, license:other |
| 2026-11-13 | 1908 | 0 | [`SimpleTuner/minimax-h3-image-domokun-2048`](https://huggingface.co/SimpleTuner/minimax-h3-image-domokun-2048) | text-to-video | lora, minimaxh3, minimaxh3-diffusers, text-to-video, image-to-video, simpletuner |
| 2026-11-24 | 1833 | 10 | [`batsoupyu/h3-image-ero404-lora`](https://huggingface.co/batsoupyu/h3-image-ero404-lora) | text-to-image | text-to-image, lora, diffusion-pipe |
| 2026-11-11 | 1627 | 0 | [`S3ckn11g0r/CROWN-H3-Spatial-And-Hand-Grip-Master`](https://huggingface.co/S3ckn11g0r/CROWN-H3-Spatial-And-Hand-Grip-Master) | text-to-video | lora, comfyui, ninecrowns, concept, combat, sword |
| 2026-11-11 | 1371 | 3 | [`S3ckn11g0r/CROWN-H3-True-POV-Interactive`](https://huggingface.co/S3ckn11g0r/CROWN-H3-True-POV-Interactive) | text-to-video | lora, comfyui, ninecrowns, concept, cinematic, first-person |
| 2026-09-17 | 1361 | 26 | [`KennethFal/16bit-pixel-lora-minimax-h3`](https://huggingface.co/KennethFal/16bit-pixel-lora-minimax-h3) | image-text-to-video | lora, video, text-to-video, pixel-art, retro, 16-bit |
| 2026-12-03 | 1357 | 6 | [`t8star/Minimax-H3-Sulphur3-MLP-Loars-Comfy`](https://huggingface.co/t8star/Minimax-H3-Sulphur3-MLP-Loars-Comfy) | image-to-video | comfyui, sulphur-3, lora, mlp-only, image-to-video, zh |
| 2026-10-16 | 1352 | 7 | [`neph1/1980s_horror_movies_lora_minimax_h3_v2`](https://huggingface.co/neph1/1980s_horror_movies_lora_minimax_h3_v2) | text-to-image | text-to-image, lora, template:diffusion-lora, license:other |
| 2026-11-26 | 1245 | 9 | [`MATLOWAI/MiniMax-H3-Variable-Clock`](https://huggingface.co/MATLOWAI/MiniMax-H3-Variable-Clock) | text-to-video | lora, video, motion, slow-motion, variable-frame-rate, text-to-video |
| 2026-11-22 | 1218 | 22 | [`kentskooking/MiniMax-H3-AnimateDiff-LoRAs`](https://huggingface.co/kentskooking/MiniMax-H3-AnimateDiff-LoRAs) | image-to-video | lora, comfyui, image-to-video, license:mit |
| 2026-11-21 | 1207 | 0 | [`Goghor/P-Image-OSS-Comfy`](https://huggingface.co/Goghor/P-Image-OSS-Comfy) | text-to-image | diffusion-single-file, comfyui, text-to-image, image-to-image, image-generation, image-editing |
| 2026-11-12 | 1011 | 2 | [`syntaxdiffusion/tanaami-style-h3-image-lora`](https://huggingface.co/syntaxdiffusion/tanaami-style-h3-image-lora) | text-to-image | lora, text-to-image, minimax-h3-image, style, ai-toolkit, license:other |
| 2026-11-05 | 1006 | 3 | [`Zakyrie/minimax-h3-bunny-motion-repair`](https://huggingface.co/Zakyrie/minimax-h3-bunny-motion-repair) | text-to-video | lora, minimax, text-to-video, video-generation, motion-lora, license:other |
| 2026-11-20 | 945 | 35 | [`lovartai/MTVEdit-H3`](https://huggingface.co/lovartai/MTVEdit-H3) |  | lora, mtvedit, video-editing, audio-video-generation, diffusion-models, dataset:lovartai/MTVEdit-Bench-H3 |
| 2026-09-17 | 861 | 25 | [`WarmBloodAban/Minimax_H3_LoRAs`](https://huggingface.co/WarmBloodAban/Minimax_H3_LoRAs) | image-to-video | lora, template:diffusion-lora, video, image-to-video, license:apache-2.0 |
| 2026-11-11 | 839 | 2 | [`S3ckn11g0r/CROWN-H3-InstaGirl-TikTok-DeepFocus`](https://huggingface.co/S3ckn11g0r/CROWN-H3-InstaGirl-TikTok-DeepFocus) | text-to-video | lora, comfyui, ninecrowns, style, instagirl, tiktok |
| 2026-09-19 | 828 | 8 | [`prithivMLmods/MiniMax-H3-Rough-2D-Cartoon-Illustration`](https://huggingface.co/prithivMLmods/MiniMax-H3-Rough-2D-Cartoon-Illustration) | image-text-to-video | lora, bf16, 2d, cartoon, illustration, image-to-video |
| 2026-09-26 | 771 | 20 | [`neph1/minimax_h3_handheld_shaky_camera`](https://huggingface.co/neph1/minimax_h3_handheld_shaky_camera) | text-to-image | text-to-image, lora, template:diffusion-lora, license:other |
| 2026-10-15 | 751 | 3 | [`austinit/TaoMate-H3-FL2VA-ComfyUI`](https://huggingface.co/austinit/TaoMate-H3-FL2VA-ComfyUI) | image-to-video | comfyui, taomate-h3, fl2va, first-last-frame-to-audio-video, audio-video, lora |
| 2026-10-31 | 723 | 58 | [`lodestones/chroma-h3`](https://huggingface.co/lodestones/chroma-h3) | text-to-image | text-to-image, lora, license:other, diffusers:MiniMaxH3ModularPipeline |
| 2026-09-28 | 619 | 1 | [`Kobe202455/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/Kobe202455/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, lora, character-swap, video-editing, ref2va, comfyui |
| 2026-09-25 | 615 | 51 | [`Ashmotv/transformation_lora`](https://huggingface.co/Ashmotv/transformation_lora) | image-to-video | text-to-video, image-to-video, lora, transformation, motion, license:other |
| 2026-09-16 | 598 | 15 | [`KennethFal/retro-toon-70s-lora-minimax-h3`](https://huggingface.co/KennethFal/retro-toon-70s-lora-minimax-h3) | image-text-to-video | lora, video, text-to-video, animation, retro, 1970s |
| 2026-11-14 | 580 | 103 | [`akhaliq/MiniMax-H3-Image-Character-Swap`](https://huggingface.co/akhaliq/MiniMax-H3-Image-Character-Swap) | image-to-image | character-swap, image-editing, image-to-image, lora-merge, ml-intern, en |
| 2026-11-16 | 571 | 42 | [`ReDiverse/ReDiverse-MiniMax-H3`](https://huggingface.co/ReDiverse/ReDiverse-MiniMax-H3) | text-to-video | lora, diversity, distillation, rediverse, text-to-video, arxiv:2611.18550 |
| 2026-11-11 | 556 | 0 | [`S3ckn11g0r/CROWN-H3-Niji-Semireal-Aesthetic`](https://huggingface.co/S3ckn11g0r/CROWN-H3-Niji-Semireal-Aesthetic) | text-to-video | lora, comfyui, ninecrowns, style, portrait, semi-realistic |
| 2026-10-13 | 538 | 58 | [`Enderfga/SolarRenderer`](https://huggingface.co/Enderfga/SolarRenderer) | video-to-video | solarrenderer, video-generation, video-to-video, structure-conditioned, lora, arxiv:2610.28630 |
| 2026-10-30 | 529 | 2 | [`Stankyspence1/MiniMax-H3-Realism-People-LoRA`](https://huggingface.co/Stankyspence1/MiniMax-H3-Realism-People-LoRA) | image-text-to-video | lora, minimax, h3, video, text-to-video, video-generation |
| 2026-11-26 | 526 | 4 | [`Alex240z/H3-Re-Time-v1`](https://huggingface.co/Alex240z/H3-Re-Time-v1) | video-to-video | lora, video-to-video, video-restoration, comfyui, license:other |
| 2026-12-10 | 523 | 5 | [`kentskooking/MiniMax-H3-AnimateDiff-V2-Source`](https://huggingface.co/kentskooking/MiniMax-H3-AnimateDiff-V2-Source) | image-to-video | lora, comfyui, animatediff, motion-transfer, video-generation, rectified-flow |
| 2026-10-21 | 490 | 3 | [`NyckM/Background_Replace_Minimax_H3`](https://huggingface.co/NyckM/Background_Replace_Minimax_H3) |  | lora, video, comfyui, background-replace, character-swap, license:other |
| 2026-10-04 | 465 | 1 | [`xaxaxaxaxxaxaxa/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/xaxaxaxaxxaxaxa/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, lora, character-swap, video-editing, ref2va, comfyui |
| 2026-11-14 | 455 | 0 | [`SimpleTuner/minimax-h3-image-training-assistant`](https://huggingface.co/SimpleTuner/minimax-h3-image-training-assistant) | text-to-video | minimaxh3, minimaxh3-diffusers, text-to-video, image-to-video, simpletuner, not-for-all-audiences |
| 2026-10-17 | 454 | 0 | [`chlessavet/LoraMaleAnatomy`](https://huggingface.co/chlessavet/LoraMaleAnatomy) |  | lora, video-generation, license:openrail |
| 2026-11-02 | 452 | 1 | [`2122zap/excre_beta`](https://huggingface.co/2122zap/excre_beta) | image-to-video | lora, image-to-video, not-for-all-audiences, license:openrail |
| 2026-11-15 | 445 | 13 | [`jialidddh/MiniMax-H3-People-Vehicle-Removal-LoRA`](https://huggingface.co/jialidddh/MiniMax-H3-People-Vehicle-Removal-LoRA) | image-text-to-video | h3, ref2va, lora, people-removal, vehicle-removal, video-editing |
| 2026-09-26 | 444 | 7 | [`neph1/minimax_h3_headmounted_fpv_cam`](https://huggingface.co/neph1/minimax_h3_headmounted_fpv_cam) | text-to-image | text-to-image, lora, template:diffusion-lora, license:other |
| 2026-11-06 | 443 | 6 | [`sandpies/s3-anal-r16-move`](https://huggingface.co/sandpies/s3-anal-r16-move) |  | lora, nsfw, license:other, not-for-all-audiences |
| 2026-11-22 | 419 | 0 | [`Simzy/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/Simzy/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, lora, character-swap, video-editing, ref2va, comfyui |
| 2026-11-19 | 367 | 0 | [`Renedffd/DMAD`](https://huggingface.co/Renedffd/DMAD) | text-to-video | text-to-audio-video, audio-video-generation, distillation, lora, text-to-video, arxiv:2610.02188 |
| 2026-09-16 | 361 | 3 | [`KennethFal/low-poly-lora-minimax-h3`](https://huggingface.co/KennethFal/low-poly-lora-minimax-h3) | image-text-to-video | lora, video, text-to-video, low-poly, retro, 3d |
| 2026-11-15 | 353 | 0 | [`Jirimbinha/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/Jirimbinha/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, lora, character-swap, video-editing, ref2va, comfyui |
| 2026-11-12 | 310 | 1 | [`neonforestmist/Minimax_H3_Monet_Style_LoRA`](https://huggingface.co/neonforestmist/Minimax_H3_Monet_Style_LoRA) | text-to-video | lora, text-to-video, monet-style, impressionism, style-lora, dataset:neonforestmist/GPT_Monet_Style_Images |
| 2026-11-28 | 298 | 1 | [`Sapiensinteticos/Smart-Glasses-POV-H3-LoRA`](https://huggingface.co/Sapiensinteticos/Smart-Glasses-POV-H3-LoRA) | text-to-video | lora, sint-fyi, concept, pov, realistic, amateur |
| 2026-10-13 | 286 | 0 | [`Amador1989/FingeringH3`](https://huggingface.co/Amador1989/FingeringH3) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-11-18 | 282 | 1 | [`hik45258/minimax-h3-wushu-action-lora`](https://huggingface.co/hik45258/minimax-h3-wushu-action-lora) | text-to-video | lora, text-to-video, martial-arts, kung-fu, action, video-generation |
| 2026-11-06 | 275 | 7 | [`TaoLiveAIGC/TaoMate-R1`](https://huggingface.co/TaoLiveAIGC/TaoMate-R1) | image-to-video | pytorch, lora, audio-video-generation, reference-to-video, streaming, image-to-video |
| 2026-10-31 | 267 | 0 | [`crombobularBoop/chroma-H3-comfyui`](https://huggingface.co/crombobularBoop/chroma-H3-comfyui) | text-to-image | lora, comfyui, text-to-image, license:other |
| 2026-10-03 | 264 | 1 | [`ij/PixelTune-MiniMax-H3-LoRA`](https://huggingface.co/ij/PixelTune-MiniMax-H3-LoRA) | text-to-video | lora, pixel-art, animation, diffsynth, text-to-video, en |
| 2026-11-14 | 263 | 1 | [`neph1/1980s_Movies_AiO_LoRA_Minimax_H3`](https://huggingface.co/neph1/1980s_Movies_AiO_LoRA_Minimax_H3) | text-to-image | text-to-image, lora, template:diffusion-lora, license:other |
| 2026-11-02 | 260 | 2 | [`OxBee/MiniMax-H3-ORB360-CardSpin`](https://huggingface.co/OxBee/MiniMax-H3-ORB360-CardSpin) | image-to-video | lora, video, ref2va, orbit, camera-control, novel-view |
| 2026-11-07 | 253 | 0 | [`taurusduan/MiniMax-H3-Combat-Base-V2`](https://huggingface.co/taurusduan/MiniMax-H3-Combat-Base-V2) |  | lora, combat, action, motion, en, zh |
| 2026-10-13 | 251 | 0 | [`Amador1989/SoloDildoH3`](https://huggingface.co/Amador1989/SoloDildoH3) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-10-18 | 248 | 0 | [`TomMueller2077/MiniMax-H3-360-Orbit-LoRA`](https://huggingface.co/TomMueller2077/MiniMax-H3-360-Orbit-LoRA) | image-text-to-video | lora, image-to-video, first-last-frame, flf2v, camera-control, orbit |
| 2026-10-22 | 248 | 1 | [`AlayaLab/AnyGameRenderer`](https://huggingface.co/AlayaLab/AnyGameRenderer) | video-to-video | lora, video-to-video, game-rendering, arxiv:2610.31466, license:other |
| 2026-10-19 | 244 | 0 | [`robertbschuette/minimax-h3-Camera-Motion-lora`](https://huggingface.co/robertbschuette/minimax-h3-Camera-Motion-lora) | text-to-video | lora, text-to-video, camera-movement, cinematography, video-generation, license:apache-2.0 |
| 2026-09-17 | 241 | 38 | [`vpakarinen/asmr-whisper-audio-h3-lora`](https://huggingface.co/vpakarinen/asmr-whisper-audio-h3-lora) | text-to-video | minimax, h3, t2v, i2v, lora, video-generation |
| 2026-11-10 | 241 | 0 | [`yichengup/Impact-Flow-v2`](https://huggingface.co/yichengup/Impact-Flow-v2) | image-to-video | comfyui, lora, image-to-video, license:other |
| 2026-09-27 | 229 | 68 | [`SOLRICKS/3D-Animation-Style-MiniMax-H3`](https://huggingface.co/SOLRICKS/3D-Animation-Style-MiniMax-H3) | image-to-video | lora, 3d-animation, text-to-video, image-to-video, license:other |
| 2026-11-03 | 229 | 3 | [`indhic-ai/H3-Singularity-ActionGraft`](https://huggingface.co/indhic-ai/H3-Singularity-ActionGraft) |  | lora, video, action, fight, comfyui, license:other |
| 2026-11-28 | 221 | 1 | [`Sapiensinteticos/Friends-POV-H3-LoRA`](https://huggingface.co/Sapiensinteticos/Friends-POV-H3-LoRA) | text-to-video | lora, sint-fyi, concept, realistic, amateur, video |
| 2026-10-15 | 221 | 29 | [`TaoLiveAIGC/TaoMate-H3-FL2VA`](https://huggingface.co/TaoLiveAIGC/TaoMate-H3-FL2VA) | image-to-video | audio-video, streaming, first-last-frame-to-audio-video, lora, arxiv:2611.38003, image-to-video |
| 2026-11-12 | 203 | 0 | [`AcademiaSD/MiniMax-H3-Image-NF4-for-LoRA-Training`](https://huggingface.co/AcademiaSD/MiniMax-H3-Image-NF4-for-LoRA-Training) | text-to-image | minimax-h3-image, nf4, bitsandbytes, lora-training, text-to-image, license:other |
| 2026-10-09 | 194 | 0 | [`Amador1989/Cumshots`](https://huggingface.co/Amador1989/Cumshots) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-11-26 | 184 | 0 | [`Uhvg856/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/Uhvg856/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, lora, character-swap, video-editing, ref2va, comfyui |
| 2026-11-26 | 181 | 0 | [`vml12/Pika-H3-Flex`](https://huggingface.co/vml12/Pika-H3-Flex) | image-to-video | pika-h3-flex, video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-09-28 | 179 | 9 | [`neph1/1980s_scifi_movies_minimax_h3`](https://huggingface.co/neph1/1980s_scifi_movies_minimax_h3) | text-to-image | text-to-image, lora, template:diffusion-lora, license:other |
| 2026-09-19 | 164 | 6 | [`neph1/1950sScifiMinimaxH3`](https://huggingface.co/neph1/1950sScifiMinimaxH3) | text-to-video | lora, template:diffusion-lora, text-to-video |
| 2026-12-13 | 162 | 0 | [`Kentrich/Seedreamstyle-H3-6K`](https://huggingface.co/Kentrich/Seedreamstyle-H3-6K) | text-to-image | lora, comfyui, photography, cinematic, text-to-image, en |
| 2026-12-04 | 159 | 2 | [`liyuyao1216/SemWM`](https://huggingface.co/liyuyao1216/SemWM) | image-to-video | arxiv:2612.10366, world-model, video-generation, interactive-video, streaming-video, lora |
| 2026-09-20 | 153 | 17 | [`neph1/1980s_horror_movies_minimax_h3`](https://huggingface.co/neph1/1980s_horror_movies_minimax_h3) | text-to-image | text-to-image, lora, template:diffusion-lora, license:other |
| 2026-09-26 | 150 | 6 | [`neph1/1920s_horror_movies_minimax_h3`](https://huggingface.co/neph1/1920s_horror_movies_minimax_h3) | text-to-image | text-to-image, lora, template:diffusion-lora, license:other |
| 2026-11-05 | 150 | 0 | [`Zakyrie/minimax-h3-bunny-combat-base`](https://huggingface.co/Zakyrie/minimax-h3-bunny-combat-base) | text-to-video | lora, minimax, text-to-video, video-generation, motion-lora, combat-lora |
| 2026-11-15 | 150 | 0 | [`Griff009/Pika-H3-Flex`](https://huggingface.co/Griff009/Pika-H3-Flex) | image-to-video | pika-h3-flex, video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-11-18 | 150 | 0 | [`Infinix-io/Pika-H3-Flex`](https://huggingface.co/Infinix-io/Pika-H3-Flex) | image-to-video | pika-h3-flex, video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-11-18 | 145 | 7 | [`chenkangjie1123/H3Remover`](https://huggingface.co/chenkangjie1123/H3Remover) | video-to-video | h3remover, arxiv:2611.24633, object-removal, video-inpainting, video-object-removal, video-editing |
| 2026-10-04 | 143 | 9 | [`neph1/1980s_fantasy_movies_minimax_h3`](https://huggingface.co/neph1/1980s_fantasy_movies_minimax_h3) | text-to-image | text-to-image, lora, template:diffusion-lora, license:other |
| 2026-10-13 | 141 | 0 | [`Amador1989/VibratorSquirtH3`](https://huggingface.co/Amador1989/VibratorSquirtH3) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-10-02 | 138 | 7 | [`neph1/1950s_western_movies_h3`](https://huggingface.co/neph1/1950s_western_movies_h3) | text-to-image | text-to-image, lora, template:diffusion-lora, license:other |
| 2026-10-04 | 135 | 8 | [`Leon1000/MiniMax-H3-360-Orbit-LoRA_Clone`](https://huggingface.co/Leon1000/MiniMax-H3-360-Orbit-LoRA_Clone) | image-text-to-video | lora, image-to-video, first-last-frame, flf2v, camera-control, orbit |
| 2026-11-18 | 134 | 3 | [`Alex240z/Qwen2.1H3Restore`](https://huggingface.co/Alex240z/Qwen2.1H3Restore) |  | lora, qwen-image, qwen-image-2.1, video-restoration, image-restoration, temporal-consistency |
| 2026-10-13 | 133 | 0 | [`Amador1989/PantiesoffH3`](https://huggingface.co/Amador1989/PantiesoffH3) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-10-13 | 114 | 0 | [`Amador1989/MissionDoggyH3`](https://huggingface.co/Amador1989/MissionDoggyH3) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-10-09 | 110 | 0 | [`Amador1989/MysticMinimaxH3`](https://huggingface.co/Amador1989/MysticMinimaxH3) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-10-20 | 110 | 0 | [`Amador1989/DeepthroatH3`](https://huggingface.co/Amador1989/DeepthroatH3) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-11-09 | 106 | 0 | [`Iuhuujjhy/Pika-H3-Flex`](https://huggingface.co/Iuhuujjhy/Pika-H3-Flex) | image-to-video | pika-h3-flex, video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-11-17 | 103 | 1 | [`johndpope/dir-diffusion-h3`](https://huggingface.co/johndpope/dir-diffusion-h3) |  | dir, dmd, few-step, lora, video-generation, research |
| 2026-11-02 | 103 | 10 | [`TaoLiveAIGC/TaoMate-HD-preview`](https://huggingface.co/TaoLiveAIGC/TaoMate-HD-preview) | text-to-video | arxiv:2611.03394, lora, streaming, audio-video-generation, pytorch, text-to-video |
| 2026-12-11 | 102 | 0 | [`Stableyogi/MTVEdit-H3-ComfyUI`](https://huggingface.co/Stableyogi/MTVEdit-H3-ComfyUI) |  | lora, comfyui, video-editing, license:other |
| 2026-11-28 | 96 | 0 | [`Sapiensinteticos/INBT-Anime-Cel-Style-H3-LoRA`](https://huggingface.co/Sapiensinteticos/INBT-Anime-Cel-Style-H3-LoRA) | text-to-video | lora, sint-fyi, anime, style, video, cel-shading |
| 2026-10-02 | 91 | 4 | [`neph1/1970s_blaxploitation_movies_minimax_h3`](https://huggingface.co/neph1/1970s_blaxploitation_movies_minimax_h3) | text-to-image | text-to-image, lora, template:diffusion-lora, license:other |
| 2026-10-21 | 84 | 0 | [`stuff123456/minimaxh3cowgirl`](https://huggingface.co/stuff123456/minimaxh3cowgirl) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-11-03 | 75 | 0 | [`makotolabs/SHINJUTSU-H3-Control-LoRA`](https://huggingface.co/makotolabs/SHINJUTSU-H3-Control-LoRA) | image-text-to-video | comfyui, controlnet, controlnet-union, video-to-video, image-text-to-video, truncated-svd |
| 2026-11-26 | 73 | 0 | [`Uhvg856/MiniMax-H3-Person-Remover-LoRA`](https://huggingface.co/Uhvg856/MiniMax-H3-Person-Remover-LoRA) | video-to-video | diffusion-single-file, ref2va, lora, person-removal, video-editing, comfyui |
| 2026-12-08 | 73 | 1 | [`stdstu123/Lynnreal-Omni-2-8-step-distil-lora`](https://huggingface.co/stdstu123/Lynnreal-Omni-2-8-step-distil-lora) | text-to-video | peft, text-to-video, arxiv:2612.11071, license:other |
| 2026-10-04 | 72 | 3 | [`moe-kill/H3_Larry_Battle_JOKER`](https://huggingface.co/moe-kill/H3_Larry_Battle_JOKER) |  | lora, video-generation, combat, motion, license:other |
| 2026-10-14 | 69 | 1 | [`arthur-y/MiniMax-H3-Character-Swap-LoRA`](https://huggingface.co/arthur-y/MiniMax-H3-Character-Swap-LoRA) | video-to-video | diffusion-single-file, lora, character-swap, video-editing, ref2va, comfyui |
| 2026-11-03 | 68 | 0 | [`robertbschuette/MiniMax-H3-360-Orbit-LoRA`](https://huggingface.co/robertbschuette/MiniMax-H3-360-Orbit-LoRA) | image-text-to-video | lora, image-to-video, first-last-frame, flf2v, camera-control, orbit |
| 2026-10-09 | 64 | 0 | [`Amador1989/AIOSexMinimax`](https://huggingface.co/Amador1989/AIOSexMinimax) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-09-23 | 62 | 1 | [`Leon1000/16bit-pixel-lora-minimax-h3`](https://huggingface.co/Leon1000/16bit-pixel-lora-minimax-h3) | image-text-to-video | lora, video, text-to-video, pixel-art, retro, 16-bit |
| 2026-10-16 | 62 | 0 | [`Khan4455/MiniMax-H3-Person-Remover-LoRA`](https://huggingface.co/Khan4455/MiniMax-H3-Person-Remover-LoRA) | video-to-video | diffusion-single-file, ref2va, lora, person-removal, video-editing, comfyui |
| 2026-10-26 | 58 | 0 | [`Amador1989/Mysticv5H3`](https://huggingface.co/Amador1989/Mysticv5H3) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-12-12 | 57 | 0 | [`pvdyck/minimax-h3-age-slider-v2`](https://huggingface.co/pvdyck/minimax-h3-age-slider-v2) |  | lora |
| 2026-11-26 | 56 | 0 | [`Uhvg856/ReFrameVideo-LoRA`](https://huggingface.co/Uhvg856/ReFrameVideo-LoRA) | video-to-video | lora, video-editing, video-inpainting, comfyui, reframe, reframevideo |
| 2026-10-09 | 54 | 2 | [`no3us/minimax-h3-refmod-pilot`](https://huggingface.co/no3us/minimax-h3-refmod-pilot) | image-to-video | comfyui, refmod, image-to-video, video-generation, lora-pilot, en |
| 2026-10-13 | 46 | 0 | [`Amador1989/PillowrideH3`](https://huggingface.co/Amador1989/PillowrideH3) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-11-26 | 44 | 2 | [`Lora-Daddy/h3-writer-hauhau`](https://huggingface.co/Lora-Daddy/h3-writer-hauhau) |  | basalt, h3-studio, comfyui |
| 2026-10-03 | 41 | 0 | [`gnicartweet/Caridad`](https://huggingface.co/gnicartweet/Caridad) |  | lora, comfyui, video-generation, license:other |
| 2026-10-11 | 33 | 1 | [`gnicartweet/J-Rogue-H3-ref2va`](https://huggingface.co/gnicartweet/J-Rogue-H3-ref2va) |  | lora, comfyui, video-generation, license:other |
| 2026-12-11 | 29 | 1 | [`Chenxis27/Design2Real`](https://huggingface.co/Chenxis27/Design2Real) | image-to-video | design2real, video-generation, 3d-control, world-model, lora, image-to-video |
| 2026-10-23 | 28 | 0 | [`stuff123456/minimaxh3gay`](https://huggingface.co/stuff123456/minimaxh3gay) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-09-19 | 26 | 2 | [`TechnoBaptist/asmr-trigger-audio-h3-lora`](https://huggingface.co/TechnoBaptist/asmr-trigger-audio-h3-lora) | text-to-video | minimax, h3, t2v, i2v, lora, video-generation |
| 2026-12-11 | 23 | 0 | [`duanzhiyy/TaoMate-H3`](https://huggingface.co/duanzhiyy/TaoMate-H3) | text-to-video | audio-video, streaming, lora, text-to-video, arxiv:2607.24359, license:other |
| 2026-10-14 | 17 | 3 | [`yama-kiyo/MiniMax-H3-ORB360-Vertical-LoRA`](https://huggingface.co/yama-kiyo/MiniMax-H3-ORB360-Vertical-LoRA) | image-to-video | lora, video, video-generation, ref2va, camera-control, orbit |
| 2026-12-06 | 16 | 2 | [`SOLRICKS/Natural-Facial-Motion-MiniMax-H3`](https://huggingface.co/SOLRICKS/Natural-Facial-Motion-MiniMax-H3) | image-to-video | lora, facial-motion, facial-expressions, micro-expressions, natural-motion, text-to-video |
| 2026-09-28 | 10 | 0 | [`muhammad-taqi512/SLORA-MAX`](https://huggingface.co/muhammad-taqi512/SLORA-MAX) | text-to-video | text-to-video, video-generation, minimax, iamge-to-video, max, slora |
| 2026-12-08 | 9 | 0 | [`ElectronGirl/pixelart4x-h3-ref2va-lora`](https://huggingface.co/ElectronGirl/pixelart4x-h3-ref2va-lora) |  | pi-h3, video-generation, pixel-art, lora, ref2va, fl2va |
| 2026-11-04 | 8 | 0 | [`zalastra/Pika-H3-Flex`](https://huggingface.co/zalastra/Pika-H3-Flex) | image-to-video | video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-11-03 | 6 | 0 | [`Fluid-Motion-AI/pika-h3-flex-weights`](https://huggingface.co/Fluid-Motion-AI/pika-h3-flex-weights) | image-to-video | video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-11-03 | 5 | 0 | [`Poonam1234jain/Pika-H3-Flex`](https://huggingface.co/Poonam1234jain/Pika-H3-Flex) | image-to-video | video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-11-03 | 5 | 0 | [`Azam1230/Pika-H3-Flex`](https://huggingface.co/Azam1230/Pika-H3-Flex) | image-to-video | video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-11-06 | 5 | 0 | [`Star1123/Pika-H3-Flex`](https://huggingface.co/Star1123/Pika-H3-Flex) | image-to-video | video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-10-11 | 5 | 0 | [`rahodan/kikatrin_H3_lora`](https://huggingface.co/rahodan/kikatrin_H3_lora) |  | license:other |
| 2026-10-30 | 4 | 0 | [`Stankyspence1/360`](https://huggingface.co/Stankyspence1/360) | image-text-to-video | lora, image-to-video, first-last-frame, flf2v, camera-control, orbit |
| 2026-10-29 | 4 | 0 | [`OxBee/Pika-H3-Flex`](https://huggingface.co/OxBee/Pika-H3-Flex) | image-to-video | video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-10-12 | 4 | 0 | [`rahodan/kikatrin_h3_lora_REF3V`](https://huggingface.co/rahodan/kikatrin_h3_lora_REF3V) |  |  |
| 2026-11-02 | 3 | 0 | [`taurusduan/Pika-H3-Flex`](https://huggingface.co/taurusduan/Pika-H3-Flex) | image-to-video | video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-11-12 | 0 | 17 | [`johndpope/MiniMax-H3-MPEG-Diffusion`](https://huggingface.co/johndpope/MiniMax-H3-MPEG-Diffusion) |  | mpeg-diffusion, mixed-resolution, lora, video-generation, research, arxiv:2611.12069 |
| 2026-09-29 | 0 | 26 | [`rehan-fal/minimax-h3-360-equirect-lora`](https://huggingface.co/rehan-fal/minimax-h3-360-equirect-lora) | text-to-video | peft, lora, text-to-video, video, audio, minimax |
| 2026-10-05 | 0 | 13 | [`akhaliq/MiniMax-H3-Anime-2D-Style-LoRA`](https://huggingface.co/akhaliq/MiniMax-H3-Anime-2D-Style-LoRA) | text-to-video | ai-toolkit, lora, text-to-video, style, anime, 2d |
| 2026-10-10 | 0 | 3 | [`scrya-com/MiniMax-H3-LoT`](https://huggingface.co/scrya-com/MiniMax-H3-LoT) |  | level-of-token, lora, video-generation, research, arxiv:2610.05816, license:other |
| 2026-10-14 | 0 | 2 | [`akhaliq/Minimax-H3-ref2v_Real_2_Anime`](https://huggingface.co/akhaliq/Minimax-H3-ref2v_Real_2_Anime) | video-to-video | ai-toolkit, lora, ref2v, anime, style-transfer, video-editing |
| 2026-09-14 | 0 | 0 | [`NaukNauk/minimax-h3-ref2va-larry-v4-strength-0.7`](https://huggingface.co/NaukNauk/minimax-h3-ref2va-larry-v4-strength-0.7) | image-text-to-video | sglang, ref2va, reference-to-video, audio-video-generation, lora, merged |
| 2026-09-15 | 0 | 0 | [`NaukNauk/minimax-h3-ref2va-larry-v4-strength-1.3`](https://huggingface.co/NaukNauk/minimax-h3-ref2va-larry-v4-strength-1.3) | image-text-to-video | sglang, ref2va, reference-to-video, audio-video-generation, lora, merged |
| 2026-09-15 | 0 | 0 | [`NaukNauk/minimax-h3-ref2va-larry-v4-strength-1.7`](https://huggingface.co/NaukNauk/minimax-h3-ref2va-larry-v4-strength-1.7) | image-text-to-video | sglang, ref2va, reference-to-video, audio-video-generation, lora, merged |
| 2026-09-16 | 0 | 1 | [`musafa901/Minimax_H3-Age_Slider`](https://huggingface.co/musafa901/Minimax_H3-Age_Slider) |  | license:apache-2.0 |
| 2026-09-16 | 0 | 6 | [`KennethFal/hand-drawn-lora-minimax-h3`](https://huggingface.co/KennethFal/hand-drawn-lora-minimax-h3) |  | license:other |
| 2026-09-19 | 0 | 0 | [`Buattensorart2/ostris_minimaxh3_loras_yy`](https://huggingface.co/Buattensorart2/ostris_minimaxh3_loras_yy) |  |  |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-lms-v1.0-r64.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lms-v1.0-r64.safetensors-lora) |  | comfyui, lora |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-five-view-512-s400-instruct.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-five-view-512-s400-instruct.safetensors-lora) |  | comfyui, lora |
| 2026-09-21 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-five-view-512-s1500.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-five-view-512-s1500.safetensors-lora) |  | comfyui, lora |
| 2026-09-22 | 0 | 0 | [`Teddooo/Minimaxh3loras`](https://huggingface.co/Teddooo/Minimaxh3loras) |  |  |
| 2026-09-23 | 0 | 1 | [`rvhfxb/minimax-h3-vnloras`](https://huggingface.co/rvhfxb/minimax-h3-vnloras) |  |  |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-third-person-view.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-third-person-view.safetensors-lora) |  | comfyui, lora |
| 2026-09-25 | 0 | 0 | [`elliotcareydev/minimax-h3-loras`](https://huggingface.co/elliotcareydev/minimax-h3-loras) |  |  |
| 2026-09-25 | 0 | 0 | [`RunningHubAI/rh-minimax-h3v0.1-feihouremix-v0.6-compat-v001.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3v0.1-feihouremix-v0.6-compat-v001.safetensors-lora) |  | comfyui, lora |
| 2026-09-26 | 0 | 3 | [`SicariusSicariiStuff/Minimax_H3_LoRAs`](https://huggingface.co/SicariusSicariiStuff/Minimax_H3_LoRAs) | text-to-video | text-to-video, en, license:other |
| 2026-09-27 | 0 | 4 | [`RunningHubAI/rh-minimax-h3-lms-v1.0-r64-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lms-v1.0-r64-lora) |  | comfyui, lora |
| 2026-09-29 | 0 | 0 | [`kaibara/MiniMax_H3_lora`](https://huggingface.co/kaibara/MiniMax_H3_lora) |  |  |
| 2026-09-30 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lora) |  | comfyui, lora |
| 2026-10-02 | 0 | 2 | [`RunningHubAI/rh-minimax-h3-digicam-realism-improve-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-digicam-realism-improve-lora) |  | comfyui, lora |
| 2026-10-05 | 0 | 1 | [`akhaliq/MiniMax-H3-Claymation-Style-LoRA`](https://huggingface.co/akhaliq/MiniMax-H3-Claymation-Style-LoRA) | text-to-video | ai-toolkit, lora, text-to-video, style, claymation, stop-motion |
| 2026-10-08 | 0 | 0 | [`RunningHubAI/rh-ss-faceswap-minimax-h3-ref2va-lora`](https://huggingface.co/RunningHubAI/rh-ss-faceswap-minimax-h3-ref2va-lora) |  | comfyui, lora |
| 2026-10-12 | 0 | 3 | [`NoiseToNova/MiniMax-H3-PDD-LoRA`](https://huggingface.co/NoiseToNova/MiniMax-H3-PDD-LoRA) | text-to-video | video-generation, text-to-video, lora, distillation, comfyui, arxiv:2607.26004 |
| 2026-10-15 | 0 | 0 | [`RunningHubAI/rh-minimax-h3ailora-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3ailora-lora) |  | comfyui, lora |
| 2026-10-16 | 0 | 29 | [`witcherderivia/minimax-h3-image-restyle`](https://huggingface.co/witcherderivia/minimax-h3-image-restyle) | image-to-image | image-to-image, license:apache-2.0 |
| 2026-10-16 | 0 | 0 | [`unequaldesire/minimax-h3-loras`](https://huggingface.co/unequaldesire/minimax-h3-loras) |  |  |
| 2026-10-17 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-facial-realism-closeup-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-facial-realism-closeup-lora) |  | comfyui, lora |
| 2026-10-17 | 0 | 3 | [`hakandinar/MiniMax-H3-LoRA-LineartAnime`](https://huggingface.co/hakandinar/MiniMax-H3-LoRA-LineartAnime) |  | license:apache-2.0 |
| 2026-10-19 | 0 | 0 | [`RunningHubAI/rh-minimaxh3-lora`](https://huggingface.co/RunningHubAI/rh-minimaxh3-lora) |  | comfyui, lora |
| 2026-10-20 | 0 | 8 | [`Granddyser/minimax-h3-technicolor-dreams`](https://huggingface.co/Granddyser/minimax-h3-technicolor-dreams) | image-text-to-video | minimax, h3, minimax lora, minimax h3, minimax h3 lora, cinematic |
| 2026-10-20 | 0 | 7 | [`nynxz/MiniMax-H3-PTD-LoRAs`](https://huggingface.co/nynxz/MiniMax-H3-PTD-LoRAs) | text-to-video | comfyui, video-generation, audio-generation, distillation, few-step, lora |
| 2026-10-25 | 0 | 0 | [`0001hmnt/MinimaxH3_FineLoRas_Pussy_and_Anus_preview`](https://huggingface.co/0001hmnt/MinimaxH3_FineLoRas_Pussy_and_Anus_preview) |  | not-for-all-audiences |
| 2026-10-25 | 0 | 0 | [`0001hmnt/MinimaxH3_LoRa_Icy_Twerk_Pro_MAX`](https://huggingface.co/0001hmnt/MinimaxH3_LoRa_Icy_Twerk_Pro_MAX) |  |  |
| 2026-10-25 | 0 | 0 | [`Oushiiriru/minimax-h3-lora`](https://huggingface.co/Oushiiriru/minimax-h3-lora) |  |  |
| 2026-10-28 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-combat-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-combat-lora) |  | comfyui, lora |
| 2026-10-31 | 0 | 1 | [`pastdc/MiniMax-H3-PTD-LoRAs`](https://huggingface.co/pastdc/MiniMax-H3-PTD-LoRAs) | text-to-video | comfyui, video-generation, audio-generation, distillation, few-step, lora |
| 2026-11-01 | 0 | 0 | [`Vader66/minimax-h3-character-lora-v2`](https://huggingface.co/Vader66/minimax-h3-character-lora-v2) |  |  |
| 2026-11-01 | 0 | 0 | [`Vader66/minimax-h3-character-lora-repaired`](https://huggingface.co/Vader66/minimax-h3-character-lora-repaired) |  |  |
| 2026-11-01 | 0 | 0 | [`addlabsviral/minimax-h3-flashgen-fused`](https://huggingface.co/addlabsviral/minimax-h3-flashgen-fused) | text-to-video | text-to-video, lora-merged, distillation |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-realism-people-t2v-i2v-r2v-b-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-realism-people-t2v-i2v-r2v-b-lora) |  | comfyui, lora |
| 2026-11-04 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-open-regenerate-2k-refiner-rank-384-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-open-regenerate-2k-refiner-rank-384-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-kissing-together-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-kissing-together-minimax-h3-lora) |  | comfyui, lora |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-lora-2087102316443947010`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lora-2087102316443947010) |  | comfyui, lora |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-singularity-v2-lora-avg-rank-351-bf16.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-singularity-v2-lora-avg-rank-351-bf16.safetensors-lora) |  | comfyui, lora |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-singularity-64-fro95-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-singularity-64-fro95-lora) |  | comfyui, lora |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-minimaxh3-cg-lora`](https://huggingface.co/RunningHubAI/rh-minimaxh3-cg-lora) |  |  |
| 2026-11-07 | 0 | 0 | [`taurusduan/MiniMax-H3-General-Motion-Continuity-Repair`](https://huggingface.co/taurusduan/MiniMax-H3-General-Motion-Continuity-Repair) |  | MINIMAX, MINIMAXH3, MOTION, lora, en, zh |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-minimax-h3ai-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3ai-lora) |  |  |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-lora-2097938247459631105`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lora-2097938247459631105) |  |  |
| 2026-11-10 | 0 | 0 | [`Jinsong-Zhou/MiniMax-H3-Postrain`](https://huggingface.co/Jinsong-Zhou/MiniMax-H3-Postrain) |  | video-generation, audio-video, lora, causal, license:other |
| 2026-11-10 | 0 | 4 | [`ShootTheSound/Fizgig-MiniMax-H3-Image-Training-Adapter`](https://huggingface.co/ShootTheSound/Fizgig-MiniMax-H3-Image-Training-Adapter) |  | lora, training-adapter, license:other |
| 2026-11-11 | 0 | 1 | [`RunningHubAI/rh-anime-to-realistic-transformation-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-anime-to-realistic-transformation-minimax-h3-lora) |  |  |
| 2026-11-13 | 0 | 0 | [`RunningHubAI/rh-kook-minimax-h3-image-lora`](https://huggingface.co/RunningHubAI/rh-kook-minimax-h3-image-lora) |  |  |
| 2026-11-13 | 0 | 0 | [`SimpleTuner/minimax-h3-image-domokun-4096`](https://huggingface.co/SimpleTuner/minimax-h3-image-domokun-4096) |  | lora, simpletuner, comfyui, minimax-h3-image, license:other |
| 2026-11-13 | 0 | 0 | [`SimpleTuner/minimax-h3-image-domokun-2048-4096`](https://huggingface.co/SimpleTuner/minimax-h3-image-domokun-2048-4096) |  | lora, simpletuner, comfyui, minimax-h3-image, license:other |
| 2026-11-14 | 0 | 0 | [`RunningHubAI/rh-crown-instagirl-tiktok-realism-minimax-h3-ig-lora`](https://huggingface.co/RunningHubAI/rh-crown-instagirl-tiktok-realism-minimax-h3-ig-lora) |  |  |
| 2026-11-14 | 0 | 0 | [`RunningHubAI/rh-crown-perfect-5-finger-hands-eyes-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-perfect-5-finger-hands-eyes-minimax-h3-lora) |  |  |
| 2026-11-14 | 0 | 0 | [`RunningHubAI/rh-crown-3d-spatial-hilt-grip-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-3d-spatial-hilt-grip-minimax-h3-lora) |  |  |
| 2026-11-16 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-image-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-image-lora) |  |  |
| 2026-11-17 | 0 | 0 | [`RunningHubAI/rh-oldx-minimaxh3image-lora`](https://huggingface.co/RunningHubAI/rh-oldx-minimaxh3image-lora) |  |  |
| 2026-11-18 | 0 | 0 | [`RunningHubAI/rh-crown-vfx-high-speed-combat-boost-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-vfx-high-speed-combat-boost-minimax-h3-lora) |  | comfyui, lora |
| 2026-11-20 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-pdmd-2nfe-comfyui.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-pdmd-2nfe-comfyui.safetensors-lora) |  | comfyui, lora |
| 2026-11-22 | 0 | 0 | [`MEO1/minimax-h3-depth-lora`](https://huggingface.co/MEO1/minimax-h3-depth-lora) |  |  |
| 2026-11-23 | 0 | 0 | [`RunningHubAI/rh-crash-zoom-minimaxh3-v1-lora`](https://huggingface.co/RunningHubAI/rh-crash-zoom-minimaxh3-v1-lora) |  |  |
| 2026-11-24 | 0 | 0 | [`RunningHubAI/rh-crown-minimax-h3-image-lora`](https://huggingface.co/RunningHubAI/rh-crown-minimax-h3-image-lora) |  |  |
| 2026-11-24 | 0 | 0 | [`RunningHubAI/rh-crown-niji-semi-realistic-aesthetic-porcelain-skin-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-niji-semi-realistic-aesthetic-porcelain-skin-minimax-h3-lora) |  |  |
| 2026-11-24 | 0 | 43 | [`Alissonerdx/Qwen3.5-9B-Minimax-H3`](https://huggingface.co/Alissonerdx/Qwen3.5-9B-Minimax-H3) | text-to-video | comfyui, qwen3.5, text-encoder, projection, lora, text-to-video |
| 2026-11-26 | 0 | 0 | [`klassas/minimax-h3-loras`](https://huggingface.co/klassas/minimax-h3-loras) |  |  |
| 2026-11-26 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-image-123-1500-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-image-123-1500-lora) |  |  |
| 2026-11-26 | 0 | 0 | [`RunningHubAI/rh-crown-true-first-person-subjective-pov-interactive-gaze-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-crown-true-first-person-subjective-pov-interactive-gaze-minimax-h3-lora) |  |  |
| 2026-11-27 | 0 | 1 | [`RunningHubAI/rh-minimax-h3-imagelora-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-imagelora-lora) |  |  |
| 2026-11-27 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-lora-2090958230839570433`](https://huggingface.co/RunningHubAI/rh-minimax-h3-lora-2090958230839570433) |  |  |
| 2026-11-28 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-image-123-2250-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-image-123-2250-lora) |  |  |
| 2026-11-28 | 0 | 1 | [`xiaoxiaoaa/MiniMax-H3-LoRA-silk-stockings`](https://huggingface.co/xiaoxiaoaa/MiniMax-H3-LoRA-silk-stockings) | text-to-image | text-to-image, lora, comfyui, license:other |
| 2026-11-28 | 0 | 0 | [`wongteE/Qwen3.5-9B-Minimax-H3`](https://huggingface.co/wongteE/Qwen3.5-9B-Minimax-H3) | text-to-video | comfyui, qwen3.5, text-encoder, projection, lora, text-to-video |
| 2026-11-29 | 0 | 0 | [`annahahn/kjjy-style-minimax-h3-image`](https://huggingface.co/annahahn/kjjy-style-minimax-h3-image) |  |  |
| 2026-11-29 | 0 | 0 | [`annahahn/jjstylenew-minimax-h3-image`](https://huggingface.co/annahahn/jjstylenew-minimax-h3-image) | text-to-image | text-to-image, license:other |
| 2026-12-05 | 0 | 0 | [`Voidareagraphic/asehunit01-minimax-h3-lora`](https://huggingface.co/Voidareagraphic/asehunit01-minimax-h3-lora) |  | license:other |
| 2026-12-11 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-ripple-v1.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-ripple-v1.safetensors-lora) |  |  |
| 2026-12-12 | 0 | 0 | [`euro63000/mes-loras-minimax-H3`](https://huggingface.co/euro63000/mes-loras-minimax-H3) |  |  |
| 2026-12-12 | 0 | 0 | [`baiyi8/minimax-h3-lora-yr`](https://huggingface.co/baiyi8/minimax-h3-lora-yr) |  |  |
| 2026-11-09 | 0 | 36 | [`tazmannner/Frieren-H3-LoRA`](https://huggingface.co/tazmannner/Frieren-H3-LoRA) | image-to-video | comfyui, lora, text-to-video, image-to-video, anime, audio |
| 2026-12-04 | 0 | 2 | [`fdfsde/h3-image-lora-mirror`](https://huggingface.co/fdfsde/h3-image-lora-mirror) |  | minimax-h3-image, lora, not-for-all-audiences, license:other |
| 2026-09-16 | 0 | 0 | [`xcmsubs/arnld-h3-lora`](https://huggingface.co/xcmsubs/arnld-h3-lora) |  |  |
| 2026-09-18 | 0 | 0 | [`Boerboer/H3_LoRAs`](https://huggingface.co/Boerboer/H3_LoRAs) |  | license:apache-2.0 |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-h3-lora-h3-ending-reaction-booster-lora`](https://huggingface.co/RunningHubAI/rh-h3-lora-h3-ending-reaction-booster-lora) |  | comfyui, lora |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-h3-lora`](https://huggingface.co/RunningHubAI/rh-h3-lora) |  | comfyui, lora |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2097123433183518722`](https://huggingface.co/RunningHubAI/rh-h3-lora-2097123433183518722) |  | comfyui, lora |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2097509723998736385`](https://huggingface.co/RunningHubAI/rh-h3-lora-2097509723998736385) |  | comfyui, lora |
| 2026-09-25 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2092624415427637249`](https://huggingface.co/RunningHubAI/rh-h3-lora-2092624415427637249) |  | comfyui, lora |
| 2026-09-25 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2089619072047755266`](https://huggingface.co/RunningHubAI/rh-h3-lora-2089619072047755266) |  | comfyui, lora |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2095419813689593858`](https://huggingface.co/RunningHubAI/rh-h3-lora-2095419813689593858) |  | comfyui, lora |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-lora-h3-lora`](https://huggingface.co/RunningHubAI/rh-lora-h3-lora) |  | comfyui, lora |
| 2026-09-26 | 0 | 0 | [`gregt/fincher35look-h3-lora`](https://huggingface.co/gregt/fincher35look-h3-lora) |  |  |
| 2026-09-27 | 0 | 0 | [`Fasces/H3-LoraVault`](https://huggingface.co/Fasces/H3-LoraVault) |  |  |
| 2026-09-28 | 0 | 0 | [`Cufuudsa/h3-loras`](https://huggingface.co/Cufuudsa/h3-loras) |  |  |
| 2026-09-30 | 0 | 0 | [`hyouzansuke/H3-Loras`](https://huggingface.co/hyouzansuke/H3-Loras) |  |  |
| 2026-10-12 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2094621595720863746`](https://huggingface.co/RunningHubAI/rh-h3-lora-2094621595720863746) |  | comfyui, lora |
| 2026-10-17 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2097522792379047937`](https://huggingface.co/RunningHubAI/rh-h3-lora-2097522792379047937) |  | comfyui, lora |
| 2026-10-18 | 0 | 0 | [`tm-hf-repo/animation-h3-loras`](https://huggingface.co/tm-hf-repo/animation-h3-loras) |  |  |
| 2026-11-03 | 0 | 0 | [`RunningHubAI/rh-chroma-h3-lora.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-chroma-h3-lora.safetensors-lora) |  | comfyui, lora |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2096759144282972162`](https://huggingface.co/RunningHubAI/rh-h3-lora-2096759144282972162) |  | comfyui, lora |
| 2026-11-07 | 0 | 0 | [`RunningHubAI/rh-tenstripminimax-h3-singularity-lora`](https://huggingface.co/RunningHubAI/rh-tenstripminimax-h3-singularity-lora) |  | comfyui, lora |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2096893143815094273`](https://huggingface.co/RunningHubAI/rh-h3-lora-2096893143815094273) |  |  |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-better-human-motion-h3-lora`](https://huggingface.co/RunningHubAI/rh-better-human-motion-h3-lora) |  |  |
| 2026-11-08 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2094698208413274113`](https://huggingface.co/RunningHubAI/rh-h3-lora-2094698208413274113) |  |  |
| 2026-11-13 | 0 | 0 | [`lawrshen/h3-dmd-side-lora-checkpoints`](https://huggingface.co/lawrshen/h3-dmd-side-lora-checkpoints) |  | pytorch, lora, dmd |
| 2026-11-17 | 0 | 2 | [`Astraalimies/H3_Loras`](https://huggingface.co/Astraalimies/H3_Loras) |  | license:apache-2.0 |
| 2026-11-18 | 0 | 0 | [`RunningHubAI/rh-h3-lora-dance-lora`](https://huggingface.co/RunningHubAI/rh-h3-lora-dance-lora) |  | comfyui, lora |
| 2026-11-19 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2097326447384285185`](https://huggingface.co/RunningHubAI/rh-h3-lora-2097326447384285185) |  | comfyui, lora |
| 2026-11-19 | 0 | 0 | [`MiaoR1Zibing/Frieren-H3-LoRA-20261119-by-tazmannner`](https://huggingface.co/MiaoR1Zibing/Frieren-H3-LoRA-20261119-by-tazmannner) | image-to-video | comfyui, lora, text-to-video, image-to-video, anime, audio |
| 2026-11-20 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2084666625608912897`](https://huggingface.co/RunningHubAI/rh-h3-lora-2084666625608912897) |  | comfyui, lora |
| 2026-11-20 | 0 | 0 | [`purvansh01/safetypulse-h3-lora-alpaca`](https://huggingface.co/purvansh01/safetypulse-h3-lora-alpaca) | text-generation | peft, lora, ai-safety, safety-drift, fine-tuning, research |
| 2026-11-20 | 0 | 0 | [`RunningHubAI/rh-guoufilm-h3-lora`](https://huggingface.co/RunningHubAI/rh-guoufilm-h3-lora) |  | comfyui, lora |
| 2026-11-21 | 0 | 2 | [`tazmannner/Dispatch-H3-LoRA`](https://huggingface.co/tazmannner/Dispatch-H3-LoRA) | text-to-video | comfyui, lora, text-to-video, reference-to-video, 3d-cel-shaded, comic |
| 2026-11-22 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2123770786314407938`](https://huggingface.co/RunningHubAI/rh-h3-lora-2123770786314407938) |  |  |
| 2026-11-26 | 0 | 0 | [`RunningHubAI/rh-h3-lora-2097491649567207426`](https://huggingface.co/RunningHubAI/rh-h3-lora-2097491649567207426) |  |  |
| 2026-11-26 | 0 | 1 | [`BrickMomen/bvfinish-h3-image-lora`](https://huggingface.co/BrickMomen/bvfinish-h3-image-lora) | image-to-image | lora, image-editing, minimax-h3-image, architecture, archviz, ai-toolkit |
| 2026-11-27 | 0 | 0 | [`gushiqiao/h3_loras`](https://huggingface.co/gushiqiao/h3_loras) |  |  |
| 2026-12-06 | 0 | 0 | [`1850761495Liu/H3-Lora`](https://huggingface.co/1850761495Liu/H3-Lora) |  |  |
| 2026-12-07 | 0 | 0 | [`KennyInPA17844/my-h3-loras`](https://huggingface.co/KennyInPA17844/my-h3-loras) |  |  |
| 2026-12-08 | 0 | 10 | [`pacer12321/F2Edit`](https://huggingface.co/pacer12321/F2Edit) | video-to-video | f2edit, video-editing, streaming, text-guided-video-editing, lora, video-to-video |
| 2026-11-09 | 0 | 25 | [`slmonker/Open-H3-Regenerate-2K-IC-ComfyUI`](https://huggingface.co/slmonker/Open-H3-Regenerate-2K-IC-ComfyUI) | video-to-video | comfyui, lora, video-super-resolution, video-refinement, open-h3, video-to-video |
| 2026-11-12 | 0 | 3 | [`shuitufengchen/songyuan-ink-lora`](https://huggingface.co/shuitufengchen/songyuan-ink-lora) | text-to-image | musubi-tuner, lora, text-to-image, chinese-painting, shanshui, ink-wash |
| 2026-10-04 | 0 | 3 | [`Aquinlabs/h3-avatar-aq`](https://huggingface.co/Aquinlabs/h3-avatar-aq) | image-to-video | h3, ref2va, lora, talking-avatar, video-generation, audio-generation |
| 2026-10-18 | 0 | 0 | [`WinterCCCCC/directorai-ref2va-lora`](https://huggingface.co/WinterCCCCC/directorai-ref2va-lora) |  | peft, lora, ref2va, video, audio |
| 2026-10-28 | 0 | 6 | [`DrakenZA/Open-H3-Regenerate-2K-ComfyUI`](https://huggingface.co/DrakenZA/Open-H3-Regenerate-2K-ComfyUI) |  | comfyui, lora, experimental |
| 2026-10-29 | 0 | 1 | [`OxBee/Open-H3-Regenerate-2K`](https://huggingface.co/OxBee/Open-H3-Regenerate-2K) | video-to-video | lora, video-refinement, sol-engine, video-to-video, license:other |
| 2026-11-03 | 0 | 5 | [`slmonker/TaoMate-HD-preview-comfy`](https://huggingface.co/slmonker/TaoMate-HD-preview-comfy) | text-to-video | comfyui, lora, taomate, text-to-video, audio-video-generation, reference-to-video |
| 2026-12-01 | 0 | 1 | [`mikusama99/h3-mixforcing-checkpoint-1200-inference`](https://huggingface.co/mikusama99/h3-mixforcing-checkpoint-1200-inference) |  | pytorch, mixforcing, lora, video-generation, audio-generation |
| 2026-12-11 | 0 | 0 | [`PancakeRobot/nedo-flow-solver`](https://huggingface.co/PancakeRobot/nedo-flow-solver) |  | wan2.2, video-generation, flow-matching, ode-solver, mixture-of-experts, lora |
| 2026-12-02 | 0 | 19 | [`MLShih/casual_exo2ego`](https://huggingface.co/MLShih/casual_exo2ego) | video-to-video | lora, video-to-video, arxiv:2612.16424, license:other |
| 2026-11-30 | 0 | 10 | [`TencentARC/WorldRender`](https://huggingface.co/TencentARC/WorldRender) | video-to-video | lora, world-render, video-generation, arxiv:2612.11702, video-to-video, license:other |
| 2026-12-07 | 0 | 2 | [`RedRoman/Omni-H3-AV`](https://huggingface.co/RedRoman/Omni-H3-AV) |  | video-restoration, audio-restoration, super-resolution, colorization, audio-video, diffusion-transformer |
| 2026-09-14 | 0 | 130 | [`Viggle/Meridian`](https://huggingface.co/Viggle/Meridian) | video-to-video | video-to-video, novel-view-synthesis, camera-control, re-camera, license:other |
| 2026-10-02 | 0 | 19 | [`adf99/H3_Ref2V_Anime_Slider_v1`](https://huggingface.co/adf99/H3_Ref2V_Anime_Slider_v1) |  |  |
| 2026-10-10 | 0 | 1 | [`stale2000/LevelOfToken`](https://huggingface.co/stale2000/LevelOfToken) |  | level-of-token, lora, video-generation, research, license:other |
| 2026-10-12 | 0 | 0 | [`lee238/MVWM-weights`](https://huggingface.co/lee238/MVWM-weights) |  | lora, video-generation, world-model, multi-view, license:other |
| 2026-10-15 | 0 | 0 | [`sheben11/TaoMate-H3-FL2VA-ComfyUI`](https://huggingface.co/sheben11/TaoMate-H3-FL2VA-ComfyUI) | image-to-video | image2video, first-last-frame-to-audio-video, lora, comfyui, bf16, turbo-lora |
| 2026-11-20 | 0 | 2 | [`binghe-sjtu/GameWM`](https://huggingface.co/binghe-sjtu/GameWM) | image-to-video | world-model, video-generation, game, proxy-conditioned, lora, image-to-video |
| 2026-11-26 | 0 | 2 | [`RobbinWang123/demofoundry-h3`](https://huggingface.co/RobbinWang123/demofoundry-h3) | robotics | robotics, lora, video-to-video, reference-conditioned, arxiv:2611.34671, license:other |
| 2026-12-03 | 0 | 6 | [`Journey9ni/ViewNeXt`](https://huggingface.co/Journey9ni/ViewNeXt) | image-to-video | novel-view-synthesis, camera-control, video-diffusion, lora, image-to-video, en |
| 2026-12-08 | 0 | 0 | [`LuckyLiGY/EasySwitch`](https://huggingface.co/LuckyLiGY/EasySwitch) | image-text-to-video | audio-video, reference-guided-generation, streaming-avatar, lora, arxiv:2612.05000, image-text-to-video |
| 2026-11-25 | 0 | 10 | [`klassas/h3-image-loras`](https://huggingface.co/klassas/h3-image-loras) |  |  |
| 2026-09-25 | 0 | 16 | [`RunningHubAI/rh-h3-speed-slider-1.1-lora`](https://huggingface.co/RunningHubAI/rh-h3-speed-slider-1.1-lora) |  | comfyui, lora |
| 2026-10-29 | 0 | 3 | [`Rkss/Open-H3-Regenerate-2K-lora`](https://huggingface.co/Rkss/Open-H3-Regenerate-2K-lora) |  |  |
| 2026-09-23 | 0 | 0 | [`RunningHubAI/rh-h3-faster-harder-shake-harder-lora`](https://huggingface.co/RunningHubAI/rh-h3-faster-harder-shake-harder-lora) |  | comfyui, lora |
| 2026-09-27 | 0 | 0 | [`RunningHubAI/rh-h3-faster-anime-edition-lora`](https://huggingface.co/RunningHubAI/rh-h3-faster-anime-edition-lora) |  | comfyui, lora |
| 2026-10-01 | 0 | 4 | [`RunningHubAI/rh-h3-character-swap-pro4500-lora`](https://huggingface.co/RunningHubAI/rh-h3-character-swap-pro4500-lora) |  | comfyui, lora |
| 2026-10-01 | 0 | 0 | [`xcmsubs/arnschwa_h3_lora2`](https://huggingface.co/xcmsubs/arnschwa_h3_lora2) |  |  |
| 2026-10-07 | 0 | 2 | [`Jacob121294/h3-restore-enhance-improve-lora`](https://huggingface.co/Jacob121294/h3-restore-enhance-improve-lora) |  |  |
| 2026-10-10 | 0 | 0 | [`RunningHubAI/rh-minmax-h3-2d-lora`](https://huggingface.co/RunningHubAI/rh-minmax-h3-2d-lora) |  | comfyui, lora |
| 2026-10-13 | 0 | 0 | [`RunningHubAI/rh-h3-fight-flow-lora`](https://huggingface.co/RunningHubAI/rh-h3-fight-flow-lora) |  | comfyui, lora |
| 2026-10-17 | 0 | 0 | [`RunningHubAI/rh-h3-missionary.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-h3-missionary.safetensors-lora) |  | comfyui, lora |
| 2026-10-17 | 0 | 0 | [`vftfnn/h3-3d-bubu-loras`](https://huggingface.co/vftfnn/h3-3d-bubu-loras) |  |  |
| 2026-10-20 | 0 | 0 | [`Louruga/MM-H3-JerkingOff-LORA`](https://huggingface.co/Louruga/MM-H3-JerkingOff-LORA) |  |  |
| 2026-10-21 | 0 | 0 | [`RunningHubAI/rh-h-h3-deep-motion-booster-lora`](https://huggingface.co/RunningHubAI/rh-h-h3-deep-motion-booster-lora) |  | comfyui, lora |
| 2026-10-30 | 0 | 3 | [`RunningHubAI/rh-bunny-h3-impact-response-slider-lora`](https://huggingface.co/RunningHubAI/rh-bunny-h3-impact-response-slider-lora) |  | comfyui, lora |
| 2026-11-04 | 0 | 0 | [`liamliu83/h3-omni-loras`](https://huggingface.co/liamliu83/h3-omni-loras) |  |  |
| 2026-11-04 | 0 | 0 | [`RunningHubAI/rh-open-h3-regenerate-2k-lora.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-open-h3-regenerate-2k-lora.safetensors-lora) |  | comfyui, lora |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-cinemagrade-style-h3-ep50-lora`](https://huggingface.co/RunningHubAI/rh-cinemagrade-style-h3-ep50-lora) |  | comfyui, lora |
| 2026-11-06 | 0 | 0 | [`RunningHubAI/rh-h3-speed-slider-lora`](https://huggingface.co/RunningHubAI/rh-h3-speed-slider-lora) |  | comfyui, lora |
| 2026-11-07 | 0 | 0 | [`taurusduan/rh-h3-speed-slider-1.1-lora`](https://huggingface.co/taurusduan/rh-h3-speed-slider-1.1-lora) |  | comfyui, lora |
| 2026-11-15 | 0 | 0 | [`Donghyun1228/pi05-libero-worldagen-h3-joint-source-ttt-view-large-lora1e-5-enc3e-5-2000-20261116`](https://huggingface.co/Donghyun1228/pi05-libero-worldagen-h3-joint-source-ttt-view-large-lora1e-5-enc3e-5-2000-20261116) |  |  |
| 2026-11-18 | 0 | 0 | [`RunningHubAI/rh-h3-dance-beat-sync-slider-lora`](https://huggingface.co/RunningHubAI/rh-h3-dance-beat-sync-slider-lora) |  | comfyui, lora |
| 2026-09-28 | 0 | 0 | [`RunningHubAI/rh-h3realismolora-lora`](https://huggingface.co/RunningHubAI/rh-h3realismolora-lora) |  | comfyui, lora |
| 2026-09-26 | 0 | 0 | [`azjkjkkjdkjsd/h3zero-loras`](https://huggingface.co/azjkjkkjdkjsd/h3zero-loras) |  |  |
| 2026-09-25 | 0 | 0 | [`piefke123/h3loras`](https://huggingface.co/piefke123/h3loras) |  |  |

### 10-Apple-MLX

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-11-19 | 1671 | 0 | [`ddalcu/MiniMax-H3-Image-MLX-Serve-4bit`](https://huggingface.co/ddalcu/MiniMax-H3-Image-MLX-Serve-4bit) | text-to-image | mlx, minimax_h3_image, mlx-serve, apple-silicon, text-to-image, image-to-image |
| 2026-11-19 | 698 | 0 | [`ddalcu/MiniMax-H3-Image-MLX-Serve-8bit`](https://huggingface.co/ddalcu/MiniMax-H3-Image-MLX-Serve-8bit) | text-to-image | mlx, minimax_h3_image, mlx-serve, apple-silicon, text-to-image, image-to-image |
| 2026-11-12 | 611 | 1 | [`devin-lai/MiniMax-H3-Image-mlx-shared`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-shared) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-11-12 | 542 | 0 | [`devin-lai/MiniMax-H3-Image-mlx-q4`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-q4) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-10-22 | 541 | 0 | [`ddalcu/FastH3-Omni-MLX-Serve-8bit`](https://huggingface.co/ddalcu/FastH3-Omni-MLX-Serve-8bit) | image-text-to-video | mlx, minimax_h3, mlx-serve, image-text-to-video, audio-video-generation, license:other |
| 2026-11-11 | 534 | 0 | [`hancheng-ai/HyperFlow-H3-Flash-FL2VA-MLX-Serve-8bit`](https://huggingface.co/hancheng-ai/HyperFlow-H3-Flash-FL2VA-MLX-Serve-8bit) | text-to-video | mlx, minimax_h3, mlx-serve, hyperflow, text-to-video, image-to-video |
| 2026-11-12 | 502 | 0 | [`devin-lai/MiniMax-H3-Image-mlx`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx) | text-to-image | mlx, apple-silicon, macos, text-to-image, image-to-image, image-editing |
| 2026-11-11 | 484 | 2 | [`hancheng-ai/HyperFlow-H3-Flash-REF2VA-MLX-Serve-8bit`](https://huggingface.co/hancheng-ai/HyperFlow-H3-Flash-REF2VA-MLX-Serve-8bit) | image-to-video | mlx, minimax_h3, mlx-serve, hyperflow, text-to-video, image-to-video |
| 2026-11-11 | 435 | 7 | [`VisualInference/MiniMax-H3-Image-MLX-bf16`](https://huggingface.co/VisualInference/MiniMax-H3-Image-MLX-bf16) | text-to-image | mlx, minimax-h3-image-mlx, apple-silicon, mac, macos, text-to-image |
| 2026-11-11 | 350 | 1 | [`hancheng-ai/HyperFlow-H3-Flash-FL2VA-MLX-Serve-4bit`](https://huggingface.co/hancheng-ai/HyperFlow-H3-Flash-FL2VA-MLX-Serve-4bit) | text-to-video | mlx, minimax_h3, mlx-serve, hyperflow, text-to-video, image-to-video |
| 2026-12-06 | 323 | 0 | [`ununununununununununununununununununun/MiniMax-H3-Image-Philattice`](https://huggingface.co/ununununununununununununununununununun/MiniMax-H3-Image-Philattice) | text-to-image | mlx, philattice, quantization, minimax-h3-image, comfyui, apple-silicon |
| 2026-11-11 | 286 | 0 | [`hancheng-ai/HyperFlow-H3-Flash-REF2VA-MLX-Serve-4bit`](https://huggingface.co/hancheng-ai/HyperFlow-H3-Flash-REF2VA-MLX-Serve-4bit) | image-to-video | mlx, minimax_h3, mlx-serve, hyperflow, text-to-video, image-to-video |
| 2026-11-12 | 206 | 1 | [`devin-lai/MiniMax-H3-Image-mlx-packed12`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-packed12) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-10-31 | 192 | 0 | [`blackestk/MiniMax-H3-Ref2VA-MLX-pruned-Q8`](https://huggingface.co/blackestk/MiniMax-H3-Ref2VA-MLX-pruned-Q8) | image-text-to-video | mlx, apple-silicon, ref2va, image-text-to-video, audio-video-generation, license:other |
| 2026-10-31 | 192 | 0 | [`blackestk/MiniMax-H3-Ref2VA-MLX-pruned-Q4`](https://huggingface.co/blackestk/MiniMax-H3-Ref2VA-MLX-pruned-Q4) | image-text-to-video | mlx, apple-silicon, ref2va, image-text-to-video, audio-video-generation, license:other |
| 2026-11-12 | 186 | 0 | [`devin-lai/MiniMax-H3-Image-mlx-q8`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-q8) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-11-12 | 131 | 0 | [`devin-lai/MiniMax-H3-Image-mlx-bf16`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-bf16) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-11-11 | 127 | 7 | [`cguldogan/MiniMax-H3-Image-MLX-4bit`](https://huggingface.co/cguldogan/MiniMax-H3-Image-MLX-4bit) | text-to-image | mlx, minimax-h3-image-mlx, apple-silicon, text-to-image, image-editing, 4bit |
| 2026-11-12 | 114 | 0 | [`devin-lai/MiniMax-H3-Image-mlx-examples`](https://huggingface.co/devin-lai/MiniMax-H3-Image-mlx-examples) | text-to-image | mlx, apple-silicon, macos, image-generation, image-editing, image-to-image |
| 2026-11-11 | 107 | 1 | [`cguldogan/MiniMax-H3-Image-MLX-8bit`](https://huggingface.co/cguldogan/MiniMax-H3-Image-MLX-8bit) | text-to-image | mlx, minimax-h3-image-mlx, apple-silicon, text-to-image, image-editing, 8bit |
| 2026-12-08 | 43 | 0 | [`Peacelovngratitude/Kynd-Turbo-H3-Quality-MLX-8bit`](https://huggingface.co/Peacelovngratitude/Kynd-Turbo-H3-Quality-MLX-8bit) |  | mlx, minimax_h3, video-generation, audio-video-generation, pi-h3, license:other |
| 2026-12-08 | 37 | 0 | [`Peacelovngratitude/Kynd-Turbo-H3-MLX-8bit`](https://huggingface.co/Peacelovngratitude/Kynd-Turbo-H3-MLX-8bit) |  | mlx, minimax_h3, video-generation, audio-video-generation, pi-h3, license:other |
| 2026-10-05 | 29 | 1 | [`Avdpro/H3-Portrait-Refiner-MLX`](https://huggingface.co/Avdpro/H3-Portrait-Refiner-MLX) | video-to-video | mlx, h3-portrait-refiner-mlx, video-to-video, license:other |
| 2026-10-30 | 14 | 3 | [`Mrbizarro/Pika-H3-Flex-MLX`](https://huggingface.co/Mrbizarro/Pika-H3-Flex-MLX) | image-to-video | mlx, pika_h3_flex_fl2va_mlx, apple-silicon, mac, video-generation, audio-generation |
| 2026-10-09 | 10 | 0 | [`Avdpro/Meridian-H3-8bit-MLX`](https://huggingface.co/Avdpro/Meridian-H3-8bit-MLX) |  | minimax_h3 |
| 2026-12-13 | 0 | 1 | [`SarthakRawool/MiniMax-H3-Singularity-V2-Ref2VA-MLX-8bit`](https://huggingface.co/SarthakRawool/MiniMax-H3-Singularity-V2-Ref2VA-MLX-8bit) | image-to-video | mlx, singularity-v2, ref2va, image-to-video, audio-video, quantized |
| 2026-10-09 | 0 | 0 | [`joshuaswarren/MiniMax-H3-int8-omarchy`](https://huggingface.co/joshuaswarren/MiniMax-H3-int8-omarchy) |  | mlx, video-generation, apple-silicon, linux, vulkan, int8 |
| 2026-10-10 | 0 | 0 | [`Shiftedx/minimax-h3-mlx-core4-stream2`](https://huggingface.co/Shiftedx/minimax-h3-mlx-core4-stream2) | text-to-video | mlx, apple-silicon, synchronized-audio-video, block-streaming, comfyui, text-to-video |
| 2026-10-10 | 0 | 0 | [`Shiftedx/minimax-h3-mlx-attention16-mlp8-stream2`](https://huggingface.co/Shiftedx/minimax-h3-mlx-attention16-mlp8-stream2) | text-to-video | mlx, apple-silicon, synchronized-audio-video, block-streaming, comfyui, text-to-video |
| 2026-10-10 | 0 | 0 | [`Shiftedx/minimax-h3-mlx-bf16-stream2`](https://huggingface.co/Shiftedx/minimax-h3-mlx-bf16-stream2) | text-to-video | mlx, apple-silicon, synchronized-audio-video, block-streaming, comfyui, text-to-video |
| 2026-11-11 | 0 | 0 | [`Mrbizarro/MiniMax-H3-Image-MLX-8bit`](https://huggingface.co/Mrbizarro/MiniMax-H3-Image-MLX-8bit) | text-to-image | mlx, apple-silicon, mac, macos, local, offline |
| 2026-11-11 | 0 | 0 | [`Sawfwair/MiniMax-H3-Image-MLX-8bit`](https://huggingface.co/Sawfwair/MiniMax-H3-Image-MLX-8bit) | text-to-image | mlx, affine-q8, image-editing, text-to-image, license:other |
| 2026-11-12 | 0 | 0 | [`zimageapp/MiniMax-H3-Image-MLX-Q4`](https://huggingface.co/zimageapp/MiniMax-H3-Image-MLX-Q4) | text-to-image | mlx, image-generation, image-editing, quantized, 4-bit, apple-silicon |
| 2026-11-14 | 0 | 0 | [`SceneWorks/minimax-h3-image-mlx`](https://huggingface.co/SceneWorks/minimax-h3-image-mlx) | text-to-image | minimax-h3-image, text-to-image, image-editing, mlx, candle, quantized |
| 2026-11-20 | 0 | 0 | [`moonbox-dev/MiniMax-H3-Image-MLX`](https://huggingface.co/moonbox-dev/MiniMax-H3-Image-MLX) | text-to-image | mlx, moonbox, minimax-h3-image, text-to-image, diffusion-single-file, license:other |
| 2026-11-27 | 0 | 0 | [`SarthakRawool/MiniMax-H3-Image-MLX-8bit-LowMem`](https://huggingface.co/SarthakRawool/MiniMax-H3-Image-MLX-8bit-LowMem) | text-to-image | mlx, apple-silicon, text-to-image, minimax-h3-image, shuttrr, license:other |
| 2026-11-28 | 0 | 0 | [`Joyboyreturns/MiniMax-H3-Image-MLX-w8a8`](https://huggingface.co/Joyboyreturns/MiniMax-H3-Image-MLX-w8a8) | text-to-image | minimax-h3-image-mlx, mlx, apple-silicon, metal, w8a8, convrot |
| 2026-10-05 | 0 | 2 | [`FastVideo/FastVideo-FastH3-Trim-8-Step-MLX-INT6`](https://huggingface.co/FastVideo/FastVideo-FastH3-Trim-8-Step-MLX-INT6) |  | fastvideo, license:other |
| 2026-10-21 | 0 | 4 | [`FastVideo/FastH3-Omni-MLX`](https://huggingface.co/FastVideo/FastH3-Omni-MLX) |  | mlx, apple-silicon, fastvideo, fasth3-omni, benchmark, license:other |
| 2026-11-01 | 0 | 1 | [`Disrupt-linus/FastH3-Omni-MLX-INT4`](https://huggingface.co/Disrupt-linus/FastH3-Omni-MLX-INT4) | text-to-video | mlx, apple-silicon, video-generation, audio-generation, fasth3-omni, int4 |
| 2026-11-30 | 0 | 0 | [`SarthakRawool/FastH3-8-Step-V2-MLX-4bit-LowMem`](https://huggingface.co/SarthakRawool/FastH3-8-Step-V2-MLX-4bit-LowMem) | text-to-video | mlx, text-to-video, text-to-audio-video, image-to-video, apple-silicon, fasth3 |
| 2026-12-01 | 0 | 0 | [`SarthakRawool/FastH3-FaceRefine-MLX`](https://huggingface.co/SarthakRawool/FastH3-FaceRefine-MLX) | text-to-video | mlx, apple-silicon, text-to-video, text-to-audio-video, face-restoration, fasth3 |
| 2026-12-03 | 0 | 0 | [`SarthakRawool/FastH3-Omni-8-Step-V1-MLX-4bit-LowMem`](https://huggingface.co/SarthakRawool/FastH3-Omni-8-Step-V1-MLX-4bit-LowMem) | text-to-video | mlx, reference-to-video, text-to-audio-video, apple-silicon, fasth3-omni, shuttrr |
| 2026-11-12 | 0 | 0 | [`moonbox-dev/hyperflow-h3-flash-MLX`](https://huggingface.co/moonbox-dev/hyperflow-h3-flash-MLX) | text-to-video | mlx, moonbox, hyperflow, text-to-video, video-generation, audio-generation |
| 2026-11-22 | 0 | 0 | [`vanch007/pi-H3-MLX`](https://huggingface.co/vanch007/pi-H3-MLX) | image-text-to-video | mlx, apple-silicon, text-to-video, image-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-29 | 0 | 0 | [`emee-ai/h3-image-mlx`](https://huggingface.co/emee-ai/h3-image-mlx) | text-to-image | mlx, apple-silicon, text-to-image, image-editing, comfyui, diffusion-single-file |
| 2026-12-04 | 0 | 0 | [`moonbox-dev/pi-H3-MLX`](https://huggingface.co/moonbox-dev/pi-H3-MLX) | image-text-to-video | mlx, moonbox, pi-h3, video-generation, few-step, image-text-to-video |
| 2026-12-05 | 0 | 0 | [`quantum-suite/Qwen3-VL-32B-Text-Encoder-Quantum-MLX`](https://huggingface.co/quantum-suite/Qwen3-VL-32B-Text-Encoder-Quantum-MLX) | feature-extraction | mlx, apple-silicon, text-encoder, qwen3-vl, quantized, quantum-suite |
| 2026-11-11 | 0 | 1 | [`anionex/h3-image-mlx`](https://huggingface.co/anionex/h3-image-mlx) | text-to-image | mlx, apple-silicon, h3-image, image-editing, text-to-image, en |

### 11-组件-VAE-TE-提示器

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-11-25 | 58692 | 110 | [`ostris/ostris_h3_image_vae`](https://huggingface.co/ostris/ostris_h3_image_vae) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-09-18 | 37686 | 7 | [`t8star/Taeh3-Comfy`](https://huggingface.co/t8star/Taeh3-Comfy) |  | comfyui, taeh3, vae, preview, zh, en |
| 2026-09-30 | 34521 | 126 | [`speach1sdef178/MiniMax-H3-X2-Detail-VAE`](https://huggingface.co/speach1sdef178/MiniMax-H3-X2-Detail-VAE) | image-to-video | minimax, comfyui, vae, video-vae, video-generation, x2-upscaling |
| 2026-09-25 | 23152 | 1 | [`ZawShiShawn/Gestura-MiniMax-H3-VAE-LiteRT`](https://huggingface.co/ZawShiShawn/Gestura-MiniMax-H3-VAE-LiteRT) | image-to-video | litert, tflite, android, video, quantized, text-to-video |
| 2026-11-13 | 15961 | 4 | [`Merserk/MiniMax-H3-Image-Text-Encoder-INT4-ConvRot`](https://huggingface.co/Merserk/MiniMax-H3-Image-Text-Encoder-INT4-ConvRot) | text-to-image | comfyui, minimax-h3-image, text-encoder, qwen3-vl, qwen3.5, quantized |
| 2026-10-29 | 11332 | 3 | [`lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA`](https://huggingface.co/lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA) |  | qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-10-29 | 10499 | 99 | [`lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA`](https://huggingface.co/lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA) |  | qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-10-16 | 9096 | 17 | [`Efficient-Large-Model/Sol-H3-VAE`](https://huggingface.co/Efficient-Large-Model/Sol-H3-VAE) |  | vae, video |
| 2026-10-19 | 8463 | 2 | [`intel-ai/MiniMax-H3-MXFP8-DiT-MXFP4-TE-AutoRound`](https://huggingface.co/intel-ai/MiniMax-H3-MXFP8-DiT-MXFP4-TE-AutoRound) | text-to-video | text-to-video, text-to-audio-video, image-to-video, audio-video-generation, multimodal, mixed-precision |
| 2026-10-29 | 4833 | 11 | [`lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA`](https://huggingface.co/lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA) |  | qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-10-09 | 3752 | 8 | [`FastVideo/FastH3-NVFP4-VAE-Decoder`](https://huggingface.co/FastVideo/FastH3-NVFP4-VAE-Decoder) |  | video, vae, decoder, nvfp4, fp4, blackwell |
| 2026-11-22 | 3415 | 0 | [`LeViAtHaN2K/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic`](https://huggingface.co/LeViAtHaN2K/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-heretic) |  | gguf, qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt |
| 2026-10-29 | 3190 | 7 | [`lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA`](https://huggingface.co/lightx2v/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA) |  | qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-11-23 | 1030 | 2 | [`LeViAtHaN2K/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic`](https://huggingface.co/LeViAtHaN2K/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic) |  | qwen3_5, prompt-rewriting, prompt-enhancement, prompt-expansion, video-prompt, audio-video-prompt |
| 2026-10-23 | 885 | 0 | [`vftfnn/MiniMax-H3-TE-bf16`](https://huggingface.co/vftfnn/MiniMax-H3-TE-bf16) |  | diffusion-single-file, comfyui, license:other |
| 2026-10-05 | 884 | 1 | [`KENIC-1/MiniMax-H3-bucket-embeddings-pruned`](https://huggingface.co/KENIC-1/MiniMax-H3-bucket-embeddings-pruned) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-28 | 836 | 0 | [`mcbibi/Minimax_h3_latent_Upscaler`](https://huggingface.co/mcbibi/Minimax_h3_latent_Upscaler) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-10-10 | 819 | 40 | [`lightx2v/LightVAE`](https://huggingface.co/lightx2v/LightVAE) | other | wan2.2, video-vae, video-generation, distillation, image-to-video, text-to-video |
| 2026-09-29 | 587 | 0 | [`zhangccccc/Minimax_h3_latent_Upscaler`](https://huggingface.co/zhangccccc/Minimax_h3_latent_Upscaler) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-09-23 | 445 | 0 | [`b-rosel/Minimax_h3_latent_Upscaler`](https://huggingface.co/b-rosel/Minimax_h3_latent_Upscaler) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-11-28 | 408 | 2 | [`kamahara/Qwen3-VL-PK-MiniMax-H3`](https://huggingface.co/kamahara/Qwen3-VL-PK-MiniMax-H3) |  | text-encoder, platos-key, ridge-regression, qwen3-vl, license:apache-2.0 |
| 2026-11-26 | 372 | 0 | [`ND911/ostris_h3_image_vae_int8_convrot`](https://huggingface.co/ND911/ostris_h3_image_vae_int8_convrot) | text-to-image | comfyui, vae, int8, convrot, quantization, text-to-image |
| 2026-11-16 | 259 | 2 | [`funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic`](https://huggingface.co/funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic) | image-text-to-text | transformers, qwen3_5, image-text-to-text, qwen3.5, qwen3.8, minimax |
| 2026-11-09 | 184 | 0 | [`funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-oQ4e-mtp`](https://huggingface.co/funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-oQ4e-mtp) |  | mlx, qwen3_5, oq, quantized, mtp, 4-bit |
| 2026-11-18 | 166 | 0 | [`Teriks/MiniMax-H3-Qwen3VL-text-encoder`](https://huggingface.co/Teriks/MiniMax-H3-Qwen3VL-text-encoder) |  | qwen3_vl, dgenerate, quantization, comfyui |
| 2026-11-14 | 142 | 2 | [`SXIAOYAN/qwen3vl-32b-heretic-minimax-h3`](https://huggingface.co/SXIAOYAN/qwen3vl-32b-heretic-minimax-h3) | image-text-to-video | text-encoder, qwen3-vl, bfloat16, uncensored, abliterated, transformers |
| 2026-11-09 | 137 | 0 | [`funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-oQ4e-fp16-mtp`](https://huggingface.co/funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-oQ4e-fp16-mtp) |  | mlx, qwen3_5, oq, quantized, mtp, 4-bit |
| 2026-10-01 | 134 | 3 | [`corechan/MiniMax-H3-LightVAE`](https://huggingface.co/corechan/MiniMax-H3-LightVAE) | text-to-video | onnx, vae, video-generation, text-to-video, tensorrt, license:other |
| 2026-11-11 | 91 | 0 | [`funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-oQ4e-mtp`](https://huggingface.co/funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-oQ4e-mtp) |  | mlx, qwen3_5, oq, quantized, mtp, 4-bit |
| 2026-11-11 | 89 | 0 | [`funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-oQ4e-fp16-mtp`](https://huggingface.co/funnygeeker/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-heretic-oQ4e-fp16-mtp) |  | mlx, qwen3_5, oq, quantized, mtp, 4-bit |
| 2026-11-20 | 89 | 0 | [`4kun/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-NVFP4A16`](https://huggingface.co/4kun/MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-NVFP4A16) | image-text-to-text | transformers, qwen3_5, image-text-to-text, nvfp4, nvfp4a16, compressed-tensors |
| 2026-12-11 | 77 | 0 | [`RationallyPrime/MiniMax-H3-VAE`](https://huggingface.co/RationallyPrime/MiniMax-H3-VAE) |  | vae, license:other |
| 2026-11-26 | 55 | 0 | [`ElectronGirl/pixelart1x-h3-decoder`](https://huggingface.co/ElectronGirl/pixelart1x-h3-decoder) |  | vae, video, pixel-art, comfyui, license:other |
| 2026-09-19 | 45 | 3 | [`ygugyg/Minimax-H3-Latent-Upscaler-BF16-MAXQUALITY`](https://huggingface.co/ygugyg/Minimax-H3-Latent-Upscaler-BF16-MAXQUALITY) |  | minimax_h3_latent_upscaler, minimax, h3, video-upscaler, latent-upscaler, bf16 |
| 2026-12-10 | 37 | 0 | [`linkqpsfa/minimax-h3-image-pe-extra-weights`](https://huggingface.co/linkqpsfa/minimax-h3-image-pe-extra-weights) |  | comfyui, prompt-enhancer, qwen3.5, w4a8, not-for-all-audiences, license:other |
| 2026-11-25 | 33 | 0 | [`MonkeyMagic100/qwen3-vl-32b-affine-8bit`](https://huggingface.co/MonkeyMagic100/qwen3-vl-32b-affine-8bit) |  | qwen3_vl, qwen3-vl, text-encoder, vision-encoder, quantized, 8-bit |
| 2026-12-04 | 22 | 0 | [`ElectronGirl/pixelart4x-h3-lora-pure2`](https://huggingface.co/ElectronGirl/pixelart4x-h3-lora-pure2) | image-to-video | lora, pixel-art, text-to-video, image-to-video, fl2va, video-vae-decoder |
| 2026-10-14 | 15 | 0 | [`diffusers-modular/MiniMax-H3-LightVAE`](https://huggingface.co/diffusers-modular/MiniMax-H3-LightVAE) | image-to-video | video, modular-diffusers, lightvae, image-to-video, license:apache-2.0 |
| 2026-09-14 | 0 | 0 | [`fretdr/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/fretdr/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-09-16 | 0 | 2 | [`jhong520/ClipProj-MiniMax-H3`](https://huggingface.co/jhong520/ClipProj-MiniMax-H3) | text-to-video | comfyui, text-to-video, qwen3-vl, text-encoder, license:mit |
| 2026-09-21 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-qwen3vl32b-prompt-generation-overlay-polaris-r16-plus-heretic-v2.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-qwen3vl32b-prompt-generation-overlay-polaris-r16-plus-heretic-v2.safetensors-lora) |  | comfyui, lora |
| 2026-09-27 | 0 | 4 | [`t8star/MinimaxH3-HyperVae-V2`](https://huggingface.co/t8star/MinimaxH3-HyperVae-V2) |  |  |
| 2026-09-28 | 0 | 3 | [`RunningHubAI/rh-lsfqwen3vl-32b-minimax-h3-ultra-uncensored-heretic-int8-convrot.safetensors-checkpoint`](https://huggingface.co/RunningHubAI/rh-lsfqwen3vl-32b-minimax-h3-ultra-uncensored-heretic-int8-convrot.safetensors-checkpoint) | text-to-image | comfyui, checkpoint, text-to-image |
| 2026-09-29 | 0 | 4 | [`linjian257/minimax-h3-t1-image-vae-int8-convrot`](https://huggingface.co/linjian257/minimax-h3-t1-image-vae-int8-convrot) |  | comfyui, vae, int8, convrot |
| 2026-10-24 | 0 | 1 | [`czb2010/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/czb2010/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-10-29 | 0 | 3 | [`dully3865/Minimax_H3_seamless_anime_VAE`](https://huggingface.co/dully3865/Minimax_H3_seamless_anime_VAE) |  | onnx, vae, anime, illustration, video, license:other |
| 2026-10-30 | 0 | 1 | [`makisekurisu-jp/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B`](https://huggingface.co/makisekurisu-jp/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B) |  | comfyui, license:other |
| 2026-11-03 | 0 | 7 | [`kozak23/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA-REF2VA-Heretic-ARA_int8_convrot-ComfyUI`](https://huggingface.co/kozak23/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-FL2VA-REF2VA-Heretic-ARA_int8_convrot-ComfyUI) |  | Minimax, H3, Prompt, Rewriter, Enhancer, Heretic |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-prompt-rewriter-lora.safetensors-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-prompt-rewriter-lora.safetensors-lora) |  |  |
| 2026-11-08 | 0 | 4 | [`siraxe/lightx2v_MiniMax-H3-Prompt-Rewriter_loras`](https://huggingface.co/siraxe/lightx2v_MiniMax-H3-Prompt-Rewriter_loras) |  | MiniMax H3, Prompt Rewriter, Qwen3.8-27B, en |
| 2026-11-10 | 0 | 0 | [`taurusduan/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4`](https://huggingface.co/taurusduan/Qwen3-VL-32B-Heretic-MiniMax-H3-NVFP4) |  | comfyui, text-encoder, qwen3-vl, nvfp4, video-generation, uncensored |
| 2026-11-12 | 0 | 4 | [`MidFR-CAI/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA_w4a8_convrot`](https://huggingface.co/MidFR-CAI/MiniMax-H3-Prompt-Rewriter-Qwen3.5-9B-Ref2VA_w4a8_convrot) |  | quantized, comfyui |
| 2026-11-19 | 0 | 0 | [`Renedffd/ClipProj-MiniMax-H3`](https://huggingface.co/Renedffd/ClipProj-MiniMax-H3) | text-to-video | comfyui, text-to-video, qwen3-vl, text-encoder, license:mit |
| 2026-11-23 | 0 | 0 | [`kinetixfx/qwen3vl_32b_minimax_h3_action`](https://huggingface.co/kinetixfx/qwen3vl_32b_minimax_h3_action) |  |  |
| 2026-11-26 | 0 | 0 | [`loom-draft/pytraveler-MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-loom`](https://huggingface.co/loom-draft/pytraveler-MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-FL2VA-loom) | image-text-to-text | loom, loom-serve, gguf, strix-halo, radeon-r9700, vision |
| 2026-11-26 | 0 | 0 | [`loom-draft/pytraveler-MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-loom`](https://huggingface.co/loom-draft/pytraveler-MiniMax-H3-Prompt-Rewriter-Qwen3.8-27B-Ref2VA-loom) | image-text-to-text | loom, loom-serve, gguf, strix-halo, radeon-r9700, vision |
| 2026-11-20 | 0 | 84 | [`lovartai/H3-VAE-MT`](https://huggingface.co/lovartai/H3-VAE-MT) |  | autoencoder, video-generation, audio-video-generation, license:other |
| 2026-11-26 | 0 | 1 | [`cjbrigato/fast_h3_vae_v2_24l-INT8-CONVROT`](https://huggingface.co/cjbrigato/fast_h3_vae_v2_24l-INT8-CONVROT) |  |  |
| 2026-10-11 | 0 | 0 | [`Gurningllama/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot`](https://huggingface.co/Gurningllama/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot) | image-text-to-text | comfyui, h3, qwen3-vl, qwen3-vl-32b, heretic, abliterated |
| 2026-10-13 | 0 | 0 | [`blazex639/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot`](https://huggingface.co/blazex639/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot) | image-text-to-text | comfyui, h3, qwen3-vl, qwen3-vl-32b, heretic, abliterated |
| 2026-11-02 | 0 | 1 | [`taurusduan/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot`](https://huggingface.co/taurusduan/Qwen3-VL-32B-Ultra-Heretic-H3-ComfyUI-INT8-ConvRot) | image-text-to-text | comfyui, h3, qwen3-vl, qwen3-vl-32b, heretic, abliterated |

### 12-题材角色LoRA含NSFW

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-24 | 382402 | 409 | [`OliviaRossi/Minimax-h3_Singularity-x-10Eros-Max_PRISM`](https://huggingface.co/OliviaRossi/Minimax-h3_Singularity-x-10Eros-Max_PRISM) |  | merge, ref2va, license:other |
| 2026-10-13 | 260387 | 5 | [`JoaoZaokk/10Eros-Max-beta6-W4A8-ConvRot`](https://huggingface.co/JoaoZaokk/10Eros-Max-beta6-W4A8-ConvRot) | image-text-to-video | diffusion-single-file, comfyui, video, audio, quantized, int4 |
| 2026-09-25 | 4088 | 2 | [`kalyaskye/h3-loras`](https://huggingface.co/kalyaskye/h3-loras) |  | not-for-all-audiences, lora |
| 2026-11-05 | 3190 | 1 | [`ibyteohdear/10Eros-Max-Transformer_hybrid_beta5_VBVR_FUSED`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_hybrid_beta5_VBVR_FUSED) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-10 | 2963 | 3 | [`berryber09/10Eros-Max-h3-turbo-beta6-pruned-w4a8`](https://huggingface.co/berryber09/10Eros-Max-h3-turbo-beta6-pruned-w4a8) | text-to-video | comfyui, w4a8, quantized, text-to-video, turbo, license:other |
| 2026-11-01 | 1928 | 2 | [`ibyteohdear/10Eros-Max-Transformer_hybrid_beta5`](https://huggingface.co/ibyteohdear/10Eros-Max-Transformer_hybrid_beta5) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-10-04 | 642 | 0 | [`f23gg/Deepthroat-Face-Fuck-Minimax-H3-I2V`](https://huggingface.co/f23gg/Deepthroat-Face-Fuck-Minimax-H3-I2V) | image-to-video | lora, template:diffusion-lora, i2v, image-to-video |
| 2026-10-08 | 592 | 1 | [`nobodyatalliguess/minimax-h3-loras`](https://huggingface.co/nobodyatalliguess/minimax-h3-loras) |  | not-for-all-audiences, lora, license:other |
| 2026-10-02 | 198 | 0 | [`nobodyatalliguess/epic-cumshots-h3-lora`](https://huggingface.co/nobodyatalliguess/epic-cumshots-h3-lora) |  | lora, not-for-all-audiences, license:other |
| 2026-10-02 | 197 | 0 | [`nobodyatalliguess/fingering-h3-lora`](https://huggingface.co/nobodyatalliguess/fingering-h3-lora) |  | lora, not-for-all-audiences, license:other |
| 2026-10-15 | 150 | 6 | [`SexGod1979/MiniMax-H3-refmods`](https://huggingface.co/SexGod1979/MiniMax-H3-refmods) | text-to-video | transformers, text-to-video, license:apache-2.0, endpoints_compatible |
| 2026-10-03 | 95 | 0 | [`BluePrintSky/MinimaxH3Assets`](https://huggingface.co/BluePrintSky/MinimaxH3Assets) | text-to-image | text-to-image, lora, template:diffusion-lora, license:other |
| 2026-12-02 | 81 | 0 | [`tomedonaku29/Minimax-H3-RefMods-2929Dance`](https://huggingface.co/tomedonaku29/Minimax-H3-RefMods-2929Dance) |  | refmod, comfyui, character, license:other |
| 2026-11-24 | 59 | 1 | [`johnnywalker007/PinkCherry-NSFW_MiniMax-H3`](https://huggingface.co/johnnywalker007/PinkCherry-NSFW_MiniMax-H3) | text-to-video | transformers, text-to-video, nsfw, nfaa, license:apache-2.0, endpoints_compatible |
| 2026-11-28 | 55 | 1 | [`Iskabdbski2917173/PinkCherry-NSFW_MiniMax-H3`](https://huggingface.co/Iskabdbski2917173/PinkCherry-NSFW_MiniMax-H3) | text-to-video | transformers, text-to-video, nsfw, nfaa, license:apache-2.0, endpoints_compatible |
| 2026-10-10 | 43 | 1 | [`neggy555/h3andgoo`](https://huggingface.co/neggy555/h3andgoo) | text-to-image | not-for-all-audiences, text-to-image, lora, template:diffusion-lora |
| 2026-09-24 | 33 | 1 | [`Imfiilthyfrankdead/AfterMidnight-MiniMax-H3-NSFW`](https://huggingface.co/Imfiilthyfrankdead/AfterMidnight-MiniMax-H3-NSFW) |  | license:apache-2.0, not-for-all-audiences |
| 2026-12-06 | 33 | 1 | [`thepru/PinkCherry-NSFW_MiniMax-H3`](https://huggingface.co/thepru/PinkCherry-NSFW_MiniMax-H3) | text-to-video | transformers, text-to-video, nsfw, nfaa, license:apache-2.0, endpoints_compatible |
| 2026-12-05 | 30 | 0 | [`Kinimod84/PinkCherry-NSFW_MiniMax-H3`](https://huggingface.co/Kinimod84/PinkCherry-NSFW_MiniMax-H3) | text-to-video | transformers, text-to-video, nsfw, nfaa, license:apache-2.0, endpoints_compatible |
| 2026-09-19 | 23 | 0 | [`Scorpio1111/AfterMidnight-MiniMax-H3-NSFW`](https://huggingface.co/Scorpio1111/AfterMidnight-MiniMax-H3-NSFW) |  | license:apache-2.0, not-for-all-audiences |
| 2026-09-16 | 6 | 0 | [`coeboy/PinkCherry_MiniMax-H3`](https://huggingface.co/coeboy/PinkCherry_MiniMax-H3) | text-to-video | transformers, text-to-video, license:apache-2.0, endpoints_compatible |
| 2026-09-16 | 5 | 0 | [`concil859856/MiniMax-H3-Longvideos`](https://huggingface.co/concil859856/MiniMax-H3-Longvideos) | text-to-video | comfyui, comfyui-nodes, minimax, video, text-to-video, audio |
| 2026-12-07 | 1 | 0 | [`Sapiensinteticos/Batkin-H3-LoRA`](https://huggingface.co/Sapiensinteticos/Batkin-H3-LoRA) | text-to-video | lora, sint-fyi, character, cat, bat, creature |
| 2026-11-24 | 0 | 46 | [`OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-SingularityV2-TriPrism`](https://huggingface.co/OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-SingularityV2-TriPrism) | image-to-video | comfyui, text-to-video, image-to-video, model-merge, prism, int8 |
| 2026-11-22 | 0 | 52 | [`OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-Merge`](https://huggingface.co/OliviaRossi/Minimax-H3-Sulphur3-10Erosmax-Merge) | image-to-video | comfyui, text-to-video, image-to-video, model-merge, int8, convrot |
| 2026-09-16 | 0 | 0 | [`marin73tomas/minimax-h3-teneros-faststart-20260916`](https://huggingface.co/marin73tomas/minimax-h3-teneros-faststart-20260916) |  |  |
| 2026-09-23 | 0 | 0 | [`rdvl89/blowjob-minimaxh3`](https://huggingface.co/rdvl89/blowjob-minimaxh3) |  | license:apache-2.0, not-for-all-audiences |
| 2026-09-23 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-turbo-4step-10erosmax-test4-pruned-curveproj1025-exp-v001-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-turbo-4step-10erosmax-test4-pruned-curveproj1025-exp-v001-t8-lora) |  | comfyui, lora |
| 2026-09-23 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-10erosmax-beta1-pruned-compat-v001-t8-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-fl2v-turbo-8step-v1.0-10erosmax-beta1-pruned-compat-v001-t8-lora) |  | comfyui, lora |
| 2026-09-23 | 0 | 0 | [`AliceThirty/PinkCherry_MiniMax-H3_pruned_int8_convrot`](https://huggingface.co/AliceThirty/PinkCherry_MiniMax-H3_pruned_int8_convrot) |  |  |
| 2026-09-28 | 0 | 1 | [`RunningHubAI/rh-minimaxh3-dasiwa-10eros-hybird-8steps-turbo-lora`](https://huggingface.co/RunningHubAI/rh-minimaxh3-dasiwa-10eros-hybird-8steps-turbo-lora) |  | comfyui, lora |
| 2026-09-28 | 0 | 4 | [`RunningHubAI/rh-minimax-h3-astro-nsfw-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-astro-nsfw-lora) |  | comfyui, lora, not-for-all-audiences |
| 2026-09-30 | 0 | 0 | [`masra2/MiniMax-H3-Megan-Fox-LoRA`](https://huggingface.co/masra2/MiniMax-H3-Megan-Fox-LoRA) | text-to-video | peft, lora, text-to-video, license:apache-2.0 |
| 2026-10-02 | 0 | 1 | [`RunningHubAI/rh-moawxx-female-pleasure-moans-body-writhing-minimax-h3-lora`](https://huggingface.co/RunningHubAI/rh-moawxx-female-pleasure-moans-body-writhing-minimax-h3-lora) |  | comfyui, lora |
| 2026-10-02 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-mans-p-uncut-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-mans-p-uncut-lora) |  | comfyui, lora |
| 2026-10-03 | 0 | 0 | [`NazGulation/comfyui_model_minimaxH3_h3eros`](https://huggingface.co/NazGulation/comfyui_model_minimaxH3_h3eros) |  |  |
| 2026-10-07 | 0 | 0 | [`0xSojalSec/Minimax_H3-was-Zendaya`](https://huggingface.co/0xSojalSec/Minimax_H3-was-Zendaya) |  | license:apache-2.0 |
| 2026-10-08 | 0 | 0 | [`suryatmodulus/Minimax_H3-Zendaya`](https://huggingface.co/suryatmodulus/Minimax_H3-Zendaya) |  | license:apache-2.0 |
| 2026-10-25 | 0 | 2 | [`RunningHubAI/rh-minimaxh3-nsfw-lora`](https://huggingface.co/RunningHubAI/rh-minimaxh3-nsfw-lora) |  | comfyui, lora, not-for-all-audiences |
| 2026-10-29 | 0 | 2 | [`0001hmnt/F4C3SPL4SH_Cumshot_MiniMax_H3_LoRa_K3NK_masomenos`](https://huggingface.co/0001hmnt/F4C3SPL4SH_Cumshot_MiniMax_H3_LoRa_K3NK_masomenos) |  |  |
| 2026-11-06 | 0 | 0 | [`mhh7icc/F4C3SPL4SH_Cumshot_MiniMax_H3_LoRa_K3NK_masomenos`](https://huggingface.co/mhh7icc/F4C3SPL4SH_Cumshot_MiniMax_H3_LoRa_K3NK_masomenos) |  |  |
| 2026-11-15 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-cum-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-cum-lora) |  |  |
| 2026-11-24 | 0 | 0 | [`chdp207/Minimax-H3-Sulphur3-10Erosmax-Merge`](https://huggingface.co/chdp207/Minimax-H3-Sulphur3-10Erosmax-Merge) | image-to-video | comfyui, text-to-video, image-to-video, model-merge, int8, convrot |
| 2026-09-29 | 0 | 0 | [`RunningHubAI/rh-10eros-max-h3-turbo-hybrid-beta3-int8-convrot-unet`](https://huggingface.co/RunningHubAI/rh-10eros-max-h3-turbo-hybrid-beta3-int8-convrot-unet) | text-to-video | comfyui, unet, text-to-video |
| 2026-10-14 | 0 | 0 | [`vdaular/10Eros-Max-h3-int8-convrot`](https://huggingface.co/vdaular/10Eros-Max-h3-int8-convrot) |  | comfyui, int8, convrot, diffusion-model, license:other |
| 2026-11-12 | 0 | 0 | [`cokeadrink/h3-10eros-beta7-fix1-int8`](https://huggingface.co/cokeadrink/h3-10eros-beta7-fix1-int8) | image-text-to-video | comfyui, int8, convrot, runpod, model-cache, image-text-to-video |
| 2026-09-15 | 0 | 6 | [`AiAngelGallery/AiAngelH3`](https://huggingface.co/AiAngelGallery/AiAngelH3) | image-to-video | comfyui, video, merge, not-for-all-audiences, image-to-video, license:other |
| 2026-09-26 | 0 | 0 | [`DevXCoder2025/10Eros-Max`](https://huggingface.co/DevXCoder2025/10Eros-Max) | image-text-to-video | text-to-video, image-text-to-video, image-to-video, not-for-all-audiences, license:other |
| 2026-10-09 | 0 | 0 | [`matheus58457/10Eros-Max`](https://huggingface.co/matheus58457/10Eros-Max) | image-text-to-video | text-to-video, image-text-to-video, image-to-video, not-for-all-audiences, license:other |
| 2026-10-20 | 0 | 2 | [`Gen3dx/titty_drop`](https://huggingface.co/Gen3dx/titty_drop) |  |  |
| 2026-10-26 | 0 | 1 | [`uzzal1/10Eros-Max`](https://huggingface.co/uzzal1/10Eros-Max) | image-text-to-video | text-to-video, image-text-to-video, image-to-video, license:other |
| 2026-11-10 | 0 | 0 | [`Darklock/10Eros-Max`](https://huggingface.co/Darklock/10Eros-Max) | image-text-to-video | text-to-video, image-text-to-video, image-to-video, license:other |
| 2026-11-22 | 0 | 0 | [`chdp207/10Eros-Max`](https://huggingface.co/chdp207/10Eros-Max) | image-text-to-video | text-to-video, image-text-to-video, image-to-video, license:other |
| 2026-11-23 | 0 | 0 | [`orz99/10Eros-Max`](https://huggingface.co/orz99/10Eros-Max) | image-text-to-video | text-to-video, image-text-to-video, image-to-video, license:other |
| 2026-10-24 | 0 | 2 | [`kimjob/h3_NSFW_lora`](https://huggingface.co/kimjob/h3_NSFW_lora) |  | not-for-all-audiences |
| 2026-10-01 | 0 | 0 | [`maximsobolev275/PinkCherry-H3-V1-final-LoRA`](https://huggingface.co/maximsobolev275/PinkCherry-H3-V1-final-LoRA) |  |  |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-10eros-max-h3-fl2va-pruned-int8-convrot-unet`](https://huggingface.co/RunningHubAI/rh-10eros-max-h3-fl2va-pruned-int8-convrot-unet) | text-to-video | comfyui, unet, text-to-video |
| 2026-10-16 | 0 | 0 | [`RunningHubAI/rh-10eros-max-h3-hybrid-beta5-int8-unet`](https://huggingface.co/RunningHubAI/rh-10eros-max-h3-hybrid-beta5-int8-unet) | text-to-video | comfyui, unet, text-to-video |
| 2026-10-29 | 0 | 0 | [`0001hmnt/Facial_CumShot_MM_H3_by_FunPhantom_Mejor`](https://huggingface.co/0001hmnt/Facial_CumShot_MM_H3_by_FunPhantom_Mejor) |  |  |
| 2026-09-14 | 0 | 17 | [`NeuralDreamer/h3ErosMax_beta5_turbo_lora`](https://huggingface.co/NeuralDreamer/h3ErosMax_beta5_turbo_lora) |  |  |
| 2026-09-23 | 0 | 0 | [`RunningHubAI/rh-10eros-max-h3-fl2va-beta1-pruned-unet`](https://huggingface.co/RunningHubAI/rh-10eros-max-h3-fl2va-beta1-pruned-unet) |  |  |
| 2026-09-26 | 0 | 0 | [`RunningHubAI/rh-h3jiggle-tit-physics-lora`](https://huggingface.co/RunningHubAI/rh-h3jiggle-tit-physics-lora) |  | comfyui, lora |
| 2026-09-23 | 0 | 0 | [`RunningHubAI/rh-h3nsfwlora-lora`](https://huggingface.co/RunningHubAI/rh-h3nsfwlora-lora) |  | comfyui, lora |
| 2026-09-26 | 0 | 1 | [`RunningHubAI/rh-h3nsfwlora-lora-2096782313941434370`](https://huggingface.co/RunningHubAI/rh-h3nsfwlora-lora-2096782313941434370) |  | comfyui, lora |
| 2026-10-10 | 0 | 0 | [`Woovee/h3-10eros-beta5-runpod`](https://huggingface.co/Woovee/h3-10eros-beta5-runpod) |  |  |

### 13-微调合并实验

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-27 | 126276 | 48 | [`Deno2026/MiniMax-H3-DenoMix`](https://huggingface.co/Deno2026/MiniMax-H3-DenoMix) | image-text-to-video | diffusion-single-file, reference-to-video, video-generation, comfyui, int8, merge |
| 2026-11-22 | 41067 | 37 | [`sandpies/cleantie-v2Sing-hybrid`](https://huggingface.co/sandpies/cleantie-v2Sing-hybrid) | image-to-video | diffusion-single-file, comfyui, ref2va, fl2va, hybrid, prism-v2 |
| 2026-11-03 | 23074 | 29 | [`OliviaRossi/Minimax-H3-Hybrid-DMAD-PDMD`](https://huggingface.co/OliviaRossi/Minimax-H3-Hybrid-DMAD-PDMD) | text-to-video | text-to-video, image-to-video, video-generation, comfyui, quantized, int8 |
| 2026-10-11 | 20510 | 8 | [`Efficient-Large-Model/StreamRender-H3`](https://huggingface.co/Efficient-Large-Model/StreamRender-H3) |  | video-generation, streaming, interactive, world-model, license:other |
| 2026-12-10 | 10713 | 38 | [`CCP6/DopeRef`](https://huggingface.co/CCP6/DopeRef) | image-to-video | video-generation, hybrid-merge, comfyui, lora, ref2va, fl2va |
| 2026-12-02 | 2885 | 0 | [`Roland2531/MiniMax-H3-RDNA4-RX9070`](https://huggingface.co/Roland2531/MiniMax-H3-RDNA4-RX9070) | text-to-video | comfyui, amd, rocm, rdna4, rx9070, w6a8 |
| 2026-11-30 | 2170 | 1 | [`Stuubs/Stubelius_Remix_H3`](https://huggingface.co/Stuubs/Stubelius_Remix_H3) |  | comfyui, video, not-for-all-audiences, license:other |
| 2026-09-16 | 1753 | 194 | [`XGENlabs/XGEN-JING`](https://huggingface.co/XGENlabs/XGEN-JING) | image-text-to-video | diffusion-single-file, xgen-jing, world-model, egocentric, video-generation, audio-video-generation |
| 2026-11-30 | 1742 | 0 | [`Ravenveil/MiniMax-H3`](https://huggingface.co/Ravenveil/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-12-08 | 1427 | 6 | [`aaaaxiaoxu/Ascend-H3`](https://huggingface.co/aaaaxiaoxu/Ascend-H3) |  | ascend, video-generation, arxiv:2612.09934, license:other |
| 2026-09-18 | 1406 | 0 | [`fkyyy/MiniMax-H3-comfy-slim`](https://huggingface.co/fkyyy/MiniMax-H3-comfy-slim) |  | diffusion-single-file, comfyui, license:other |
| 2026-12-05 | 1353 | 0 | [`param134/MiniMax-H3`](https://huggingface.co/param134/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-12-05 | 1350 | 0 | [`Terellwtf/MiniMax-H3`](https://huggingface.co/Terellwtf/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-12-02 | 1320 | 0 | [`Jonny5ive/MiniMax-H3`](https://huggingface.co/Jonny5ive/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-12-06 | 1269 | 0 | [`Yruzoro/MiniMax-H3`](https://huggingface.co/Yruzoro/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-12-06 | 1253 | 0 | [`THEStormBlessed/MiniMax-H3`](https://huggingface.co/THEStormBlessed/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-02 | 1228 | 0 | [`wxx2785/MiniMax-H3`](https://huggingface.co/wxx2785/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-30 | 1147 | 0 | [`Exciter2002/MiniMax-H3`](https://huggingface.co/Exciter2002/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-12-04 | 1104 | 0 | [`Nordinegb/MiniMax-H3-Image`](https://huggingface.co/Nordinegb/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-12-01 | 1006 | 2 | [`Z4z3/Minimax-H3-Image-Pose-Transfer-Lora`](https://huggingface.co/Z4z3/Minimax-H3-Image-Pose-Transfer-Lora) | text-to-image | text-to-image, lora, template:diffusion-lora, license:apache-2.0 |
| 2026-09-18 | 904 | 0 | [`keyyj/MiniMax-H3`](https://huggingface.co/keyyj/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-12-07 | 834 | 0 | [`odissey/MiniMax-H3`](https://huggingface.co/odissey/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-12-03 | 829 | 2 | [`Eth8/MiniMax-H3-ETH8-Vidal`](https://huggingface.co/Eth8/MiniMax-H3-ETH8-Vidal) | image-to-video | diffusion-single-file, text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video |
| 2026-12-06 | 820 | 0 | [`beardedTechExec/MiniMax-H3`](https://huggingface.co/beardedTechExec/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-12-07 | 775 | 1 | [`Yountjuh/MiniMax-H3`](https://huggingface.co/Yountjuh/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-19 | 775 | 1 | [`QrusherZA/H3_Hybrid_Merge_Prism`](https://huggingface.co/QrusherZA/H3_Hybrid_Merge_Prism) | image-text-to-video | comfyui, hybrid, adaln, pruned, video-generation, audio-video-generation |
| 2026-12-11 | 680 | 0 | [`augen6/MiniMax-H3`](https://huggingface.co/augen6/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-12-11 | 648 | 0 | [`MianHu/MiniMax-H3`](https://huggingface.co/MianHu/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-30 | 515 | 5 | [`hyukudan/Pika-H3-Flex-Hybrid-b30-49`](https://huggingface.co/hyukudan/Pika-H3-Flex-Hybrid-b30-49) | image-to-video | pika-h3-flex, lora, comfyui, video-generation, text-to-audio-video, image-to-video |
| 2026-12-02 | 433 | 2 | [`Eth8/MiniMax-H3-ETH8`](https://huggingface.co/Eth8/MiniMax-H3-ETH8) | text-to-image | text-to-image, lora, template:diffusion-lora, doi:10.57967/hf/12082, license:apache-2.0 |
| 2026-12-12 | 428 | 0 | [`Szakalakel/MiniMax-H3`](https://huggingface.co/Szakalakel/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-12-02 | 425 | 1 | [`Eth8/H3-wan22-i2v-low-noise`](https://huggingface.co/Eth8/H3-wan22-i2v-low-noise) | text-to-image | diffusion-single-file, text-to-image, lora, template:diffusion-lora, license:apache-2.0 |
| 2026-12-11 | 347 | 0 | [`lk3-5opb48xb/MiniMax-H3-Image`](https://huggingface.co/lk3-5opb48xb/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-10-22 | 342 | 0 | [`yichengup/MiniMax-H3-x-Z-Image-hybrid`](https://huggingface.co/yichengup/MiniMax-H3-x-Z-Image-hybrid) | image-to-video | minimax, z-image, fl2va, ref2va, hybrid, bf16 |
| 2026-12-02 | 283 | 130 | [`sensenova/SenseNova-Realita-V1.0`](https://huggingface.co/sensenova/SenseNova-Realita-V1.0) | image-text-to-video | H3, realtime, video, avatar, infinite, image-text-to-video |
| 2026-12-10 | 150 | 0 | [`RuminansiArt/MinimaxH3Lora`](https://huggingface.co/RuminansiArt/MinimaxH3Lora) | text-to-image | text-to-image, lora, template:diffusion-lora |
| 2026-10-30 | 145 | 1 | [`jsm0661/MiniMax-H3-DenoMix`](https://huggingface.co/jsm0661/MiniMax-H3-DenoMix) | image-text-to-video | diffusion-single-file, reference-to-video, video-generation, comfyui, int8, merge |
| 2026-12-08 | 123 | 3 | [`stdstu123/LynnReal-Omni-2-base`](https://huggingface.co/stdstu123/LynnReal-Omni-2-base) | text-to-video | lynnreal, text-to-video, text-to-audiovisual, image-to-video, video-to-video, multi-reference |
| 2026-10-28 | 120 | 4 | [`PedroMarinhoDev/MiniMax-H3-Experimental`](https://huggingface.co/PedroMarinhoDev/MiniMax-H3-Experimental) | image-to-video | comfyui, video-generation, text-to-video, image-to-video, int8, license:other |
| 2026-12-05 | 95 | 1 | [`Hpl90/Pika-H3-Flex`](https://huggingface.co/Hpl90/Pika-H3-Flex) | image-to-video | pika-h3-flex, video-generation, audio-video-generation, lora, image-to-video, license:other |
| 2026-12-08 | 88 | 1 | [`stdstu123/Lynnreal-Omni-2-flash-3-step-distil`](https://huggingface.co/stdstu123/Lynnreal-Omni-2-flash-3-step-distil) |  | ref-to-video, arxiv:2612.11071, license:other |
| 2026-12-10 | 88 | 28 | [`lightx2v/SenseNova-Realita-V1.0`](https://huggingface.co/lightx2v/SenseNova-Realita-V1.0) | image-text-to-video | H3, realtime, video, avatar, infinite, image-text-to-video |
| 2026-12-08 | 83 | 1 | [`stdstu123/Lynnreal-Omni-2-flash`](https://huggingface.co/stdstu123/Lynnreal-Omni-2-flash) |  | ref-to-video, arxiv:2612.11071, license:other |
| 2026-12-03 | 52 | 0 | [`Markus077/minimax-h3-custom-charles_curran_agi_2028`](https://huggingface.co/Markus077/minimax-h3-custom-charles_curran_agi_2028) | text-to-image | text-to-image, lora, template:diffusion-lora, license:apache-2.0 |
| 2026-12-03 | 34 | 0 | [`yunsooJ/minimax-h3-tenstorrent-qb2-opt`](https://huggingface.co/yunsooJ/minimax-h3-tenstorrent-qb2-opt) | text-to-video | tenstorrent, blackhole, p300c, quietbox, tt-metal, tt-dit |
| 2026-10-05 | 30 | 0 | [`KENIC-1/MiniMax-H3-BF16`](https://huggingface.co/KENIC-1/MiniMax-H3-BF16) |  | diffusion-single-file, comfyui, license:other |
| 2026-12-01 | 29 | 0 | [`AlopexFox/h3-ncnn`](https://huggingface.co/AlopexFox/h3-ncnn) | image-to-video | h3-ncnn, ncnn, vulkan, image-to-video, text-to-video, license:other |
| 2026-12-07 | 22 | 1 | [`gustahonorato/continuum-models`](https://huggingface.co/gustahonorato/continuum-models) |  | video-generation, comfyui, license:apache-2.0 |
| 2026-11-10 | 5 | 0 | [`QrusherZA/H3_LoRA_Resize_Experimental`](https://huggingface.co/QrusherZA/H3_LoRA_Resize_Experimental) |  | lora, comfyui, video-generation |
| 2026-12-08 | 0 | 8 | [`BobMcoy/MinimaxH3_Temporal_Upscaler4x`](https://huggingface.co/BobMcoy/MinimaxH3_Temporal_Upscaler4x) | video-to-video | video, temporal-upscaler, latent-upscaler, comfyui, video-to-video |
| 2026-12-10 | 0 | 1 | [`KalponicStudio/Choloman-MiniMax-H3-Detail-LoRA`](https://huggingface.co/KalponicStudio/Choloman-MiniMax-H3-Detail-LoRA) | text-to-video | comfyui, ojon, w4a8, w6a8, text-to-video, audio-video-generation |
| 2026-09-14 | 0 | 0 | [`Stonerao/MiniMax-H3`](https://huggingface.co/Stonerao/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-28 | 0 | 0 | [`SEVUNX/minimax_H3_merged`](https://huggingface.co/SEVUNX/minimax_H3_merged) |  |  |
| 2026-09-29 | 0 | 0 | [`steveo23/Minimax-H3-fl2va-ref2va-hybrid-models`](https://huggingface.co/steveo23/Minimax-H3-fl2va-ref2va-hybrid-models) | text-to-video | video-generation, text-to-video, image-to-video, audio-video-generation, diffusion-transformer, merge |
| 2026-10-03 | 0 | 1 | [`z1771485039/minimax-h3-selflift-bundle`](https://huggingface.co/z1771485039/minimax-h3-selflift-bundle) |  | comfyui, license:other |
| 2026-10-05 | 0 | 0 | [`KENIC-1/MiniMax-H3-BF16-ggsh`](https://huggingface.co/KENIC-1/MiniMax-H3-BF16-ggsh) |  | diffusion-single-file, comfyui, license:other |
| 2026-10-06 | 0 | 1 | [`jashansinghTT/minimax-h3-blackhole`](https://huggingface.co/jashansinghTT/minimax-h3-blackhole) | image-text-to-video | blackhole, p150, p300x2, tt-dit-server, tt-model-cache, tt-model-catalog |
| 2026-10-10 | 0 | 3 | [`QrusherZA/MiniMaxH3_Experimental`](https://huggingface.co/QrusherZA/MiniMaxH3_Experimental) |  |  |
| 2026-10-16 | 0 | 0 | [`shen940127/Minimax-H3-fl2va-ref2va-hybrid-models`](https://huggingface.co/shen940127/Minimax-H3-fl2va-ref2va-hybrid-models) | text-to-video | video-generation, text-to-video, image-to-video, audio-video-generation, diffusion-transformer, merge |
| 2026-10-17 | 0 | 0 | [`RunningHubAI/rh-minimax-h3-tests-lora`](https://huggingface.co/RunningHubAI/rh-minimax-h3-tests-lora) |  | comfyui, lora |
| 2026-10-22 | 0 | 2 | [`angelarose210/A_MiniMax_H3_hybrids_blocks_0-24_plus_token_refiner_only`](https://huggingface.co/angelarose210/A_MiniMax_H3_hybrids_blocks_0-24_plus_token_refiner_only) |  | license:apache-2.0 |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-h25-hybrid-multiref-293`](https://huggingface.co/AI-KSK/minimax-h3-h25-hybrid-multiref-293) |  |  |
| 2026-11-13 | 0 | 3 | [`SimpleTuner/minimax-h3-image-LoRA-experiments`](https://huggingface.co/SimpleTuner/minimax-h3-image-LoRA-experiments) |  | simpletuner, minimax-h3-image, lora, experiments, license:other |
| 2026-11-24 | 0 | 0 | [`ai-mixed/minimax-h3-image`](https://huggingface.co/ai-mixed/minimax-h3-image) |  |  |
| 2026-11-24 | 0 | 4 | [`PRISSETIK/Minimax-H3-Sulphur3-Singularity13-Merge`](https://huggingface.co/PRISSETIK/Minimax-H3-Sulphur3-Singularity13-Merge) |  | comfyui, ref2va, model-merge, task-arithmetic, int8, convrot |
| 2026-11-28 | 0 | 0 | [`vienduong88/Minimax-H3-DDMix`](https://huggingface.co/vienduong88/Minimax-H3-DDMix) |  | license:apache-2.0 |
| 2026-12-08 | 0 | 0 | [`majinN00b/MiniMax-H3-Phone-NPU`](https://huggingface.co/majinN00b/MiniMax-H3-Phone-NPU) | image-to-video | text-to-video, text-to-audio-video, image-to-video, android, qualcomm-hexagon, npu |
| 2026-12-11 | 0 | 0 | [`lihongjie007/MiniMax-H3-AX8860`](https://huggingface.co/lihongjie007/MiniMax-H3-AX8860) |  |  |
| 2026-12-06 | 0 | 75 | [`Relic-Studios/DWD-UltraFrame`](https://huggingface.co/Relic-Studios/DWD-UltraFrame) | text-to-video | comfyui, ref2va, pi-h3, dwd, decoder-free-diffusion, dmd2 |
| 2026-12-12 | 0 | 0 | [`algoscienceacademy/DWD-UltraFrame`](https://huggingface.co/algoscienceacademy/DWD-UltraFrame) | text-to-video | comfyui, ref2va, pi-h3, dwd, decoder-free-diffusion, dmd2 |
| 2026-09-20 | 0 | 0 | [`liskasYR/XGEN-JING`](https://huggingface.co/liskasYR/XGEN-JING) | image-text-to-video | xgen-jing, world-model, egocentric, video-generation, audio-video-generation, image-text-to-video |
| 2026-10-04 | 0 | 1 | [`GSsmart/XGEN-GSsmart-JING`](https://huggingface.co/GSsmart/XGEN-GSsmart-JING) | image-text-to-video | xgen-jing, world-model, egocentric, video-generation, audio-video-generation, image-text-to-video |
| 2026-12-01 | 0 | 0 | [`mrfakename/diffutoon-2-assets`](https://huggingface.co/mrfakename/diffutoon-2-assets) | video-to-video | diffutoon, video-to-video, diffsynth-studio, license:other |
| 2026-12-02 | 0 | 0 | [`sgko1/proxycam`](https://huggingface.co/sgko1/proxycam) | video-to-video | video-to-video, dataset:nkp37/OpenVid-1M, dataset:KlingTeam/MultiCamVideo-Dataset, arxiv:2612.00794 |
| 2026-12-03 | 0 | 0 | [`shlomo77018/ai-clip-h3-video`](https://huggingface.co/shlomo77018/ai-clip-h3-video) |  | comfyui, mirror, license:other |
| 2026-12-08 | 0 | 0 | [`kevinc21ox/BeckyH3`](https://huggingface.co/kevinc21ox/BeckyH3) |  |  |
| 2026-11-05 | 0 | 0 | [`RunningHubAI/rh-feihou-h3-remix-enhancer-lora`](https://huggingface.co/RunningHubAI/rh-feihou-h3-remix-enhancer-lora) |  | comfyui, lora |
| 2026-11-17 | 0 | 0 | [`RunningHubAI/rh-h3-wan2.2-i2v-motion-rank1024-test0.2-lora`](https://huggingface.co/RunningHubAI/rh-h3-wan2.2-i2v-motion-rank1024-test0.2-lora) |  |  |
| 2026-09-25 | 0 | 1 | [`RunningHubAI/rh-dasiwaminimaxh3-dasiwaref2vahybridv1.0-unet`](https://huggingface.co/RunningHubAI/rh-dasiwaminimaxh3-dasiwaref2vahybridv1.0-unet) | text-to-video | comfyui, unet, text-to-video |
| 2026-09-24 | 0 | 0 | [`RunningHubAI/rh-dasiwaminimaxh3-dasiwaref2vahybridv1-0-unet`](https://huggingface.co/RunningHubAI/rh-dasiwaminimaxh3-dasiwaref2vahybridv1-0-unet) | text-to-video | comfyui, unet, text-to-video |

### 14-工作流工具箱

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-13 | 89949 | 0 | [`ramusgill/comfyui-colab-flash`](https://huggingface.co/ramusgill/comfyui-colab-flash) |  | comfyui, qwen-image-edit, colab, blackwell, cuda13, license:apache-2.0 |
| 2026-10-28 | 4097 | 11 | [`father558/H3-Open-Regenerate-2K-ComfyUI-r128`](https://huggingface.co/father558/H3-Open-Regenerate-2K-ComfyUI-r128) |  | lora, comfyui, video-refinement |
| 2026-11-30 | 1124 | 8 | [`aptech0081/h3_ref_char_replace_v1`](https://huggingface.co/aptech0081/h3_ref_char_replace_v1) | text-to-video | comfyui, workflow, lora, video, character-swap, text-to-video |
| 2026-11-18 | 58 | 0 | [`Russ1on/MiniMax-H3-Multishot-Workflow`](https://huggingface.co/Russ1on/MiniMax-H3-Multishot-Workflow) | text-to-video | comfyui, video-generation, text-to-video, workflow, audio-video, license:apache-2.0 |
| 2026-10-08 | 50 | 12 | [`Aazeus/Spark-H3`](https://huggingface.co/Aazeus/Spark-H3) | text-to-video | text-to-video, image-to-video, audio-video-generation, sparse-attention, block-sparse, inference-acceleration |
| 2026-09-19 | 46 | 16 | [`LaDruid/MiniMax-H3-Multishot-Workflow`](https://huggingface.co/LaDruid/MiniMax-H3-Multishot-Workflow) | text-to-video | comfyui, video-generation, text-to-video, workflow, audio-video, license:apache-2.0 |
| 2026-09-30 | 9 | 2 | [`OzzyGT/minimax_h3_preview_blocks`](https://huggingface.co/OzzyGT/minimax_h3_preview_blocks) | text-to-video | text-to-video, text-to-audio, modular-diffusers, diffusion, minimax, preview |
| 2026-11-14 | 0 | 99 | [`vyrekai/minimax-h3-image-comfyui-workflows`](https://huggingface.co/vyrekai/minimax-h3-image-comfyui-workflows) | text-to-image | comfyui, workflow, text-to-image, image-editing, license:apache-2.0 |
| 2026-09-30 | 0 | 0 | [`StellarVoyager/MiniMax-H3-SpeedKit-RTX5090Dv2`](https://huggingface.co/StellarVoyager/MiniMax-H3-SpeedKit-RTX5090Dv2) |  | comfyui, inference, acceleration, rtx-5090, sm120, int8 |
| 2026-09-30 | 0 | 0 | [`Work-Fisher/MiniMax-H3-Wuxia-Fight-Workflow`](https://huggingface.co/Work-Fisher/MiniMax-H3-Wuxia-Fight-Workflow) | image-to-video | comfyui, comfyui-workflow, video-generation, image-to-video, en, zh |
| 2026-10-04 | 0 | 0 | [`manateelazycat/MiniMax-H3-Runtime`](https://huggingface.co/manateelazycat/MiniMax-H3-Runtime) |  | jetson, docker, license:other |
| 2026-10-07 | 0 | 7 | [`comfyanonymous/minimax_h3_experiments`](https://huggingface.co/comfyanonymous/minimax_h3_experiments) |  |  |
| 2026-10-07 | 0 | 9 | [`jinwyp/MinimaxH3_4K_ComfyUI`](https://huggingface.co/jinwyp/MinimaxH3_4K_ComfyUI) |  | license:mit |
| 2026-10-31 | 0 | 3 | [`AI-KSK/minimax-h3-refmod-workflows-327`](https://huggingface.co/AI-KSK/minimax-h3-refmod-workflows-327) |  |  |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-ten-official-workflows-288`](https://huggingface.co/AI-KSK/minimax-h3-ten-official-workflows-288) |  |  |
| 2026-11-20 | 0 | 1 | [`vishenwei/minimax-h3-image-comfyui-workflows`](https://huggingface.co/vishenwei/minimax-h3-image-comfyui-workflows) | text-to-image | comfyui, workflow, text-to-image, image-editing, license:apache-2.0 |
| 2026-11-19 | 0 | 8 | [`vyrekai/recavsr-video-upscale-comfyui-workflows`](https://huggingface.co/vyrekai/recavsr-video-upscale-comfyui-workflows) |  | comfyui, workflow, video-upscaling, super-resolution, recavsr, license:apache-2.0 |
| 2026-12-12 | 0 | 2 | [`tazmannner/misc`](https://huggingface.co/tazmannner/misc) |  | comfyui, workflows, anime |
| 2026-10-06 | 0 | 18 | [`sandpies/ComfyUI-H3-Video-Upsampler`](https://huggingface.co/sandpies/ComfyUI-H3-Video-Upsampler) |  | comfyui, lora, video-upscale, license:other |
| 2026-11-14 | 0 | 7 | [`sandpies/ComfyUI-SandTie-PromptRig`](https://huggingface.co/sandpies/ComfyUI-SandTie-PromptRig) |  | comfyui, hailuo-h3, custom-node, prompt-engineering, ref2va, i2va |
| 2026-10-16 | 0 | 2 | [`COMFYUI4NOOBS/workflows`](https://huggingface.co/COMFYUI4NOOBS/workflows) |  | comfyui, workflow, refmod, license:other |
| 2026-11-05 | 0 | 5 | [`Thelocallab/Pika-H3-Flex-ComfyUI-Workflow`](https://huggingface.co/Thelocallab/Pika-H3-Flex-ComfyUI-Workflow) | image-to-video | comfyui, workflow, pika-h3-flex, reference-to-video, image-to-video, license:other |
| 2026-11-28 | 0 | 0 | [`Sapiensinteticos/Sint-Turntable-H3-Workflow`](https://huggingface.co/Sapiensinteticos/Sint-Turntable-H3-Workflow) | image-to-video | comfyui, sint-fyi, workflow, 3d, game-asset, character-sheet |
| 2026-12-01 | 0 | 0 | [`AI-KSK/ksk-video-334-comfyui-workflows`](https://huggingface.co/AI-KSK/ksk-video-334-comfyui-workflows) |  | comfyui, video-generation, dance, choreography, long-video, addguide |
| 2026-12-02 | 0 | 0 | [`AI-KSK/ksk-video-335-comfyui-workflows`](https://huggingface.co/AI-KSK/ksk-video-335-comfyui-workflows) |  | comfyui, workflow, vbvr-v2, en, zh |
| 2026-12-12 | 0 | 0 | [`wang410922/ComfyUI-FPS-Converter`](https://huggingface.co/wang410922/ComfyUI-FPS-Converter) |  | comfyui, comfyui-custom-node, frame-interpolation, rife, fps-converter, video |

### 15-镜像转载与其它

| 创建日 | 下载量 | Likes | 仓库 | 管线/库 | 标签摘要 |
| --- | ---: | ---: | --- | --- | --- |
| 2026-10-31 | 1497027 | 1616 | [`SulphurAI/Sulphur-3`](https://huggingface.co/SulphurAI/Sulphur-3) |  | license:other |
| 2026-11-04 | 849647 | 342 | [`VideoRebirthAI/hyperflow-h3-flash`](https://huggingface.co/VideoRebirthAI/hyperflow-h3-flash) | image-text-to-video | gguf, hyperflow-h3, audio-video-generation, text-to-video, image-to-video, reference-to-video |
| 2026-09-17 | 344673 | 1 | [`AiAngelGallery/ComfyPod-Models`](https://huggingface.co/AiAngelGallery/ComfyPod-Models) |  | comfyui, krea-2, scail-2, mirror, license:other |
| 2026-11-12 | 295221 | 398 | [`Lakonik/pi-H3`](https://huggingface.co/Lakonik/pi-H3) | image-text-to-video | flow-matching, distillation, text-to-audio-video, image-to-audio-video, comfyui, image-text-to-video |
| 2026-11-21 | 119727 | 45 | [`H3-Tiny/MiniMax-H3-Tiny-ComfyUI`](https://huggingface.co/H3-Tiny/MiniMax-H3-Tiny-ComfyUI) | text-to-video | diffusion-single-file, video-generation, audio-generation, comfyui, pruning, h3-tiny |
| 2026-11-26 | 40011 | 180 | [`Alissonerdx/TE-PK-Minimax-H3`](https://huggingface.co/Alissonerdx/TE-PK-Minimax-H3) |  | comfyui, text-encoder, platos-key, ridge-regression, qwen4, qwen3.5 |
| 2026-11-30 | 37090 | 2 | [`AXERA-TECH/MiniMax-H3-AX8860`](https://huggingface.co/AXERA-TECH/MiniMax-H3-AX8860) | text-to-video | axera, ax8860, text-to-video, zh, en, license:other |
| 2026-11-16 | 33680 | 64 | [`Wuli-art/Gemma4-for-MiniMax-H3-Prompt-Extend`](https://huggingface.co/Wuli-art/Gemma4-for-MiniMax-H3-Prompt-Extend) | image-to-video | image-to-video, zh, en, license:apache-2.0 |
| 2026-10-23 | 17655 | 198 | [`LiconStudio/Minimax-H3-VBVR`](https://huggingface.co/LiconStudio/Minimax-H3-VBVR) |  | dataset:Video-Reason/VBVR-Pro-SFT-Video, license:apache-2.0 |
| 2026-10-30 | 13956 | 51 | [`MATLOWAI/H3-Dials`](https://huggingface.co/MATLOWAI/H3-Dials) |  | comfyui, video, steering, dials, license:other |
| 2026-10-31 | 12454 | 25 | [`Alissonerdx/Molmo2-8B-Minimax-H3`](https://huggingface.co/Alissonerdx/Molmo2-8B-Minimax-H3) | image-text-to-text | molmo2, int8, convrot, custom-code, molmopoint, nvfp4-awq |
| 2026-11-30 | 9658 | 0 | [`WAS/conditioning-stems`](https://huggingface.co/WAS/conditioning-stems) |  | comfyui, moss-image, conditioning, license:other |
| 2026-11-10 | 8832 | 10 | [`Woovee/MiniMax-H3-Image-LowVRAM`](https://huggingface.co/Woovee/MiniMax-H3-Image-LowVRAM) | text-to-image | comfyui, quantized, image-to-image, text-to-image, license:other |
| 2026-11-30 | 8787 | 16 | [`Winnougan/MiniMax-H3-MoE-Experts`](https://huggingface.co/Winnougan/MiniMax-H3-MoE-Experts) |  | comfyui, mixture-of-experts, license:other |
| 2026-11-23 | 6233 | 0 | [`ibyteohdear/Sulphur-3`](https://huggingface.co/ibyteohdear/Sulphur-3) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-11-19 | 5742 | 5 | [`H3-Tiny/MiniMax-H3-Tiny-14B-OKD-Ref2VA-v0.1`](https://huggingface.co/H3-Tiny/MiniMax-H3-Tiny-14B-OKD-Ref2VA-v0.1) | text-to-video | video-generation, audio-generation, reference-to-video, pruning, h3-tiny, text-to-video |
| 2026-09-28 | 3944 | 0 | [`ibuildproducts/MiniMax-H3`](https://huggingface.co/ibuildproducts/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-10 | 3838 | 7 | [`pmczip/MiniMaxH3_RefMod`](https://huggingface.co/pmczip/MiniMaxH3_RefMod) | text-to-video | RefMod, ref2vid, t2v, text-to-video, photorealistic, woman |
| 2026-11-04 | 3555 | 0 | [`FenomAI/Minimax-h3_Singularity`](https://huggingface.co/FenomAI/Minimax-h3_Singularity) | image-to-video | video-generation, text-to-video, image-to-video, video-to-video, reference-to-video, comfyui |
| 2026-11-03 | 3438 | 1 | [`Fluid-Motion-AI/minimax-h3-weights`](https://huggingface.co/Fluid-Motion-AI/minimax-h3-weights) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-22 | 3314 | 0 | [`chdp207/Sulphur-3`](https://huggingface.co/chdp207/Sulphur-3) |  | license:other |
| 2026-11-12 | 3198 | 1 | [`namcut18/MiniMax-H3`](https://huggingface.co/namcut18/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-23 | 3097 | 0 | [`ibyteohdear/Sulphur-3_VBVR_FUSED`](https://huggingface.co/ibyteohdear/Sulphur-3_VBVR_FUSED) | image-to-video | text-to-video, image-to-video, audio-video, 10eros, not-for-all-audiences, custom_code |
| 2026-11-25 | 2814 | 0 | [`Infinity-io/MiniMax-H3`](https://huggingface.co/Infinity-io/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-18 | 2808 | 0 | [`DuSpectra/MiniMax-H3`](https://huggingface.co/DuSpectra/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-13 | 2705 | 1 | [`jayalakshimi/hyperflow-h3-flash`](https://huggingface.co/jayalakshimi/hyperflow-h3-flash) | image-text-to-video | gguf, hyperflow-h3, audio-video-generation, text-to-video, image-to-video, reference-to-video |
| 2026-10-27 | 2647 | 230 | [`PrunaAI/P-Image-OSS`](https://huggingface.co/PrunaAI/P-Image-OSS) | text-to-image | text-to-image, image-to-image, image-generation, image-editing, prompt-upsampling, modular-diffusers |
| 2026-11-14 | 2505 | 0 | [`donx10th/MiniMax-H3`](https://huggingface.co/donx10th/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-26 | 2442 | 1 | [`CoachBate/Wuli-art-Gemma4-for-MiniMax-H3-Prompt-Extend-Uncensored`](https://huggingface.co/CoachBate/Wuli-art-Gemma4-for-MiniMax-H3-Prompt-Extend-Uncensored) | text-generation | gguf, ollama, llama.cpp, prompt-enhancement, gemma4, uncensored |
| 2026-11-21 | 2381 | 0 | [`nokkela-ai/MiniMax-H3`](https://huggingface.co/nokkela-ai/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-08 | 2278 | 3 | [`binglingzhimeng/MiniMax-H3-b25-49-full`](https://huggingface.co/binglingzhimeng/MiniMax-H3-b25-49-full) |  | comfyui, video-generation, model-merge, int8, convrot, license:apache-2.0 |
| 2026-11-08 | 2262 | 3 | [`nodevorg/studio-models-h3`](https://huggingface.co/nodevorg/studio-models-h3) |  | diffusion-single-file, comfyui, hyperflow-h3, pi-h3, h3-tiny, h3-vae-mt |
| 2026-09-18 | 2220 | 0 | [`baselquants/MiniMax-H3`](https://huggingface.co/baselquants/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-31 | 2214 | 3 | [`eatyet/Heptagram_MNH3_series`](https://huggingface.co/eatyet/Heptagram_MNH3_series) | image-text-to-video | heptagram, video-generation, text-to-video, image-to-video, reference-to-video, audio-video-generation |
| 2026-11-26 | 2105 | 0 | [`Uhvg856/MiniMax-H3`](https://huggingface.co/Uhvg856/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-05 | 2098 | 0 | [`A20labs/MiniMax-H3`](https://huggingface.co/A20labs/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-19 | 2080 | 0 | [`akshay42/MiniMax-H3-Image`](https://huggingface.co/akshay42/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-09-28 | 2068 | 0 | [`alexterieur2026/MiniMax-H3`](https://huggingface.co/alexterieur2026/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-09-25 | 2044 | 0 | [`baharedorsa/MiniMax-H3`](https://huggingface.co/baharedorsa/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-19 | 2041 | 14 | [`kabachuha/ReDiverse-MiniMax-H3-Comfy`](https://huggingface.co/kabachuha/ReDiverse-MiniMax-H3-Comfy) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-16 | 2014 | 0 | [`Jinstudio/MiniMax-H3`](https://huggingface.co/Jinstudio/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-17 | 1888 | 0 | [`lichnew/MiniMax-H3`](https://huggingface.co/lichnew/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-17 | 1878 | 0 | [`mirtorabilo/MiniMax-H3`](https://huggingface.co/mirtorabilo/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-13 | 1873 | 1 | [`786King786/MiniMax-H3-copy`](https://huggingface.co/786King786/MiniMax-H3-copy) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-21 | 1823 | 0 | [`nokkela-ai/MiniMax-H3-Image`](https://huggingface.co/nokkela-ai/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-08 | 1813 | 0 | [`MistyViolet/MiniMax_H3`](https://huggingface.co/MistyViolet/MiniMax_H3) |  | gguf, endpoints_compatible, imatrix, conversational |
| 2026-11-23 | 1809 | 0 | [`Infinity-io/MiniMax-H3-Image`](https://huggingface.co/Infinity-io/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-09-26 | 1755 | 0 | [`Zane91/MiniMax-H3`](https://huggingface.co/Zane91/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-18 | 1749 | 0 | [`csa5188/MiniMax-H3`](https://huggingface.co/csa5188/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-16 | 1743 | 0 | [`Jinstudio/MiniMax-H3-Image`](https://huggingface.co/Jinstudio/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-20 | 1697 | 1 | [`AgentAnon/MiniMax-H3-Image`](https://huggingface.co/AgentAnon/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-17 | 1643 | 1 | [`lichnew/MiniMax-H3-Image`](https://huggingface.co/lichnew/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-29 | 1617 | 0 | [`andrewbobrov38/MiniMax-H3`](https://huggingface.co/andrewbobrov38/MiniMax-H3) |  | diffusion-single-file, onnx, gguf |
| 2026-11-20 | 1614 | 0 | [`nesoai-qa-org/MiniMaxAI-MiniMax-H3-Image`](https://huggingface.co/nesoai-qa-org/MiniMaxAI-MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-19 | 1554 | 0 | [`Infinix-io/MiniMax-H3-Image`](https://huggingface.co/Infinix-io/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-12 | 1539 | 0 | [`Microguy1/MiniMax-H3-Image-DUPLI`](https://huggingface.co/Microguy1/MiniMax-H3-Image-DUPLI) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-26 | 1504 | 0 | [`aevionlabs/MiniMax-H3-Image`](https://huggingface.co/aevionlabs/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-24 | 1488 | 0 | [`Yujinpgz/MiniMax-H3`](https://huggingface.co/Yujinpgz/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-19 | 1437 | 0 | [`Kasiura/MiniMax-H3-Image`](https://huggingface.co/Kasiura/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-26 | 1404 | 0 | [`aevionlabs/MiniMax-H3`](https://huggingface.co/aevionlabs/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-10 | 1401 | 0 | [`suryatmodulus/MiniMax-H3-Image`](https://huggingface.co/suryatmodulus/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-19 | 1392 | 35 | [`nihui-szyl/h3-ncnn`](https://huggingface.co/nihui-szyl/h3-ncnn) | image-to-video | h3-ncnn, ncnn, vulkan, image-to-video, text-to-video, license:other |
| 2026-11-15 | 1375 | 0 | [`liumouren1314/MiniMax-H3-Image`](https://huggingface.co/liumouren1314/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-21 | 1328 | 0 | [`EclipseMist/Sulphur-3`](https://huggingface.co/EclipseMist/Sulphur-3) |  | license:other |
| 2026-11-12 | 1276 | 2 | [`infosave/MiniMax-H3-Image-cmf`](https://huggingface.co/infosave/MiniMax-H3-Image-cmf) | text-to-image | cortiq, cmf, quantized, q4tp, cuda, nvidia |
| 2026-11-21 | 1276 | 0 | [`orz99/Sulphur-3`](https://huggingface.co/orz99/Sulphur-3) |  | license:other |
| 2026-11-24 | 1272 | 0 | [`wg1103/MiniMax-H3`](https://huggingface.co/wg1103/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-10 | 1266 | 0 | [`Russ1on/MiniMax-H3`](https://huggingface.co/Russ1on/MiniMax-H3) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-21 | 1215 | 0 | [`CRullo/MiniMax-H3`](https://huggingface.co/CRullo/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-24 | 1201 | 0 | [`Nymgogo757/MiniMax-H3`](https://huggingface.co/Nymgogo757/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-23 | 1198 | 0 | [`bpravin56784/MiniMax-H3`](https://huggingface.co/bpravin56784/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-27 | 1126 | 0 | [`Microguy1/MiniMax-H3-DUPLI`](https://huggingface.co/Microguy1/MiniMax-H3-DUPLI) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-01 | 1121 | 0 | [`addlabsviral/minimax-h3-combined`](https://huggingface.co/addlabsviral/minimax-h3-combined) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-15 | 1084 | 3 | [`shaohao011/LynnReal-Hand-Base-1.0`](https://huggingface.co/shaohao011/LynnReal-Hand-Base-1.0) | image-to-video | lynnreal-hand, arxiv:2611.21479, world-model, hand-control, hand-controlled-video-generation, video-generation |
| 2026-11-24 | 1062 | 0 | [`Poij-cv1/MiniMax-H3`](https://huggingface.co/Poij-cv1/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-09 | 1057 | 1 | [`George0667/MiniMax_Temporal_Upscaler`](https://huggingface.co/George0667/MiniMax_Temporal_Upscaler) |  | latent-upscaler, latent-space-upscaling, video-super-resolution, video-frame-interpolation, super-resolution, comfyui |
| 2026-11-21 | 1036 | 0 | [`Marclebo/MiniMax-H3`](https://huggingface.co/Marclebo/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-09-18 | 1022 | 0 | [`lin929/MiniMax-H3`](https://huggingface.co/lin929/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-09-19 | 1013 | 0 | [`Nadun29/MiniMax-H3`](https://huggingface.co/Nadun29/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-24 | 965 | 0 | [`Dima133722/MiniMax-H3-Tiny-ComfyUI`](https://huggingface.co/Dima133722/MiniMax-H3-Tiny-ComfyUI) | text-to-video | diffusion-single-file, video-generation, audio-generation, comfyui, pruning, h3-tiny |
| 2026-11-12 | 963 | 1 | [`hhq88001/MiniMax-H3-Image`](https://huggingface.co/hhq88001/MiniMax-H3-Image) | text-to-image | diffusion-single-file, comfyui, text-to-image, license:other |
| 2026-11-10 | 954 | 1 | [`toxicdog/MiniMax-H3-Image`](https://huggingface.co/toxicdog/MiniMax-H3-Image) | text-to-image | diffusion-single-file, comfyui, text-to-image, license:other |
| 2026-11-28 | 927 | 0 | [`Goghor/TE-PK-Minimax-H3`](https://huggingface.co/Goghor/TE-PK-Minimax-H3) |  | comfyui, text-encoder, platos-key, ridge-regression, qwen3.5, gemma4 |
| 2026-10-21 | 905 | 0 | [`Hikari999/MiniMax-H3`](https://huggingface.co/Hikari999/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-01 | 899 | 0 | [`Ozzy787/MiniMax-H3`](https://huggingface.co/Ozzy787/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-24 | 885 | 0 | [`Terrygmx/Sulphur-3`](https://huggingface.co/Terrygmx/Sulphur-3) |  | license:other |
| 2026-10-29 | 857 | 6 | [`WAS/Pika-H3-Flex-PTD`](https://huggingface.co/WAS/Pika-H3-Flex-PTD) | image-to-video | pika, ptd, comfyui, video-generation, text-to-video, image-to-video |
| 2026-11-08 | 852 | 0 | [`chenzs/H3-Latent-Upscaler-3D-BF16`](https://huggingface.co/chenzs/H3-Latent-Upscaler-3D-BF16) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-09-30 | 815 | 0 | [`Ismailsalman444/MiniMax-H3`](https://huggingface.co/Ismailsalman444/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-27 | 794 | 0 | [`Woovee/h3-prism-runpod`](https://huggingface.co/Woovee/h3-prism-runpod) | image-text-to-video | comfyui, runpod, text-to-video, image-to-video, reference-to-video, image-text-to-video |
| 2026-09-22 | 784 | 0 | [`zhanglangdawang/MiniMax-H3`](https://huggingface.co/zhanglangdawang/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-12 | 777 | 1 | [`manateelazycat/MiniMax-H3-Duo-AIPod`](https://huggingface.co/manateelazycat/MiniMax-H3-Duo-AIPod) | text-to-video | jetson-thor, multi-gpu, ai-pod, text-to-video, license:other |
| 2026-10-24 | 772 | 0 | [`zouchangcheng/MiniMax-H3`](https://huggingface.co/zouchangcheng/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-09-24 | 759 | 0 | [`1ST-PLACE-WINNER/MiniMax-H3`](https://huggingface.co/1ST-PLACE-WINNER/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-09 | 753 | 0 | [`dubin1232/MiniMax-H3`](https://huggingface.co/dubin1232/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-11 | 750 | 0 | [`Rahsauce/MiniMax-H3`](https://huggingface.co/Rahsauce/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-10 | 730 | 0 | [`vdaular/MiniMax-H3`](https://huggingface.co/vdaular/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-10 | 716 | 0 | [`AndersonRR54/MiniMax-H3`](https://huggingface.co/AndersonRR54/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-28 | 701 | 0 | [`Mk1227/MiniMax-H3`](https://huggingface.co/Mk1227/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-26 | 699 | 0 | [`maomao1714/Sulphur-3`](https://huggingface.co/maomao1714/Sulphur-3) |  | license:other |
| 2026-10-06 | 679 | 0 | [`dware/MiniMax-H3`](https://huggingface.co/dware/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-19 | 643 | 0 | [`Gavining/Minimax_h3_latent_Upscaler`](https://huggingface.co/Gavining/Minimax_h3_latent_Upscaler) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-10-23 | 636 | 0 | [`Gogotogya/MiniMax-H3`](https://huggingface.co/Gogotogya/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-24 | 628 | 0 | [`lowhigh/MiniMax-H3`](https://huggingface.co/lowhigh/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-03 | 621 | 0 | [`landtml/minimax-h3-worker-weights`](https://huggingface.co/landtml/minimax-h3-worker-weights) |  | comfyui, mirror, license:other |
| 2026-10-05 | 614 | 0 | [`x-atm-x/MiniMax-H3`](https://huggingface.co/x-atm-x/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-07 | 605 | 0 | [`pradeepkumar2772/MiniMax-H3`](https://huggingface.co/pradeepkumar2772/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-21 | 574 | 0 | [`naveenma/MiniMax-H3`](https://huggingface.co/naveenma/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-12 | 570 | 0 | [`Jay-33/MiniMax-H3`](https://huggingface.co/Jay-33/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-09 | 545 | 0 | [`Giantneitz/MiniMax-H3`](https://huggingface.co/Giantneitz/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-12 | 528 | 0 | [`Codydaoust/MiniMax-H3`](https://huggingface.co/Codydaoust/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-04 | 517 | 0 | [`gongchengyun/MiniMax-H3`](https://huggingface.co/gongchengyun/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-09-21 | 504 | 0 | [`saramara/MiniMax-H3`](https://huggingface.co/saramara/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-27 | 493 | 0 | [`gitbigbang/MiniMax-H3`](https://huggingface.co/gitbigbang/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-14 | 481 | 1 | [`A1597404395/Minimax_h3_latent_Upscaler`](https://huggingface.co/A1597404395/Minimax_h3_latent_Upscaler) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-11-24 | 474 | 0 | [`Felldude/MiniMax-H3-Image-BnB-NF4-Diffusers`](https://huggingface.co/Felldude/MiniMax-H3-Image-BnB-NF4-Diffusers) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-09 | 465 | 0 | [`kai19870423/MiniMax-H3`](https://huggingface.co/kai19870423/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-11-21 | 460 | 0 | [`siyarajput/MiniMax-H3-Image-Backup`](https://huggingface.co/siyarajput/MiniMax-H3-Image-Backup) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-10-25 | 430 | 0 | [`adamantiumacnt/MiniMax-H3`](https://huggingface.co/adamantiumacnt/MiniMax-H3) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-27 | 415 | 0 | [`fkyyy/MiniMax-H3-comfy-r2v-slim`](https://huggingface.co/fkyyy/MiniMax-H3-comfy-r2v-slim) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-29 | 406 | 4 | [`t8star/semantic_bridge_T8-comic-combat`](https://huggingface.co/t8star/semantic_bridge_T8-comic-combat) |  | comfyui, semantic-bridge, anime, combat, license:apache-2.0 |
| 2026-11-10 | 383 | 2 | [`PotatoForge/P-H3-Image-W4A4`](https://huggingface.co/PotatoForge/P-H3-Image-W4A4) | text-to-image | diffusion-single-file, comfyui, text-to-image, image-to-image, image-generation, image-editing |
| 2026-11-27 | 382 | 0 | [`KalponicStudio/Molmo2-8B-H3Encoder-Ojon`](https://huggingface.co/KalponicStudio/Molmo2-8B-H3Encoder-Ojon) |  | gguf, molmo2, vlm, text-encoder, comfyui, quantized |
| 2026-10-13 | 381 | 0 | [`Syninlab/Megan-M1`](https://huggingface.co/Syninlab/Megan-M1) | image-text-to-video | text-to-video, image-to-video, image-text-to-video, video-to-video, text-to-audio-video, image-to-audio-video |
| 2026-10-25 | 366 | 0 | [`Rin247/MiniMax-H3`](https://huggingface.co/Rin247/MiniMax-H3) |  | quantized, mecha, weight-only, diffusers:MiniMaxH3ModularPipeline |
| 2026-12-07 | 364 | 0 | [`Patarapoom/h3-tela`](https://huggingface.co/Patarapoom/h3-tela) |  | tela, video-generation, license:other |
| 2026-11-09 | 351 | 0 | [`ms13d/h3-olivia-tp2-pieces`](https://huggingface.co/ms13d/h3-olivia-tp2-pieces) |  | tensor-parallel, int8, license:other |
| 2026-11-21 | 344 | 1 | [`AXERA-TECH/MiniMax-H3-Image-AX8860`](https://huggingface.co/AXERA-TECH/MiniMax-H3-Image-AX8860) |  |  |
| 2026-11-26 | 329 | 0 | [`D0na1d/Sulphur-3`](https://huggingface.co/D0na1d/Sulphur-3) |  | license:other |
| 2026-11-22 | 313 | 0 | [`EllipsesMark/soulfure`](https://huggingface.co/EllipsesMark/soulfure) |  | license:other |
| 2026-09-27 | 298 | 0 | [`aleksyuk/h3-comfy-video`](https://huggingface.co/aleksyuk/h3-comfy-video) |  | comfyui, video, license:other |
| 2026-11-27 | 211 | 0 | [`jackxuhaha/Sulphur-3`](https://huggingface.co/jackxuhaha/Sulphur-3) |  | license:other |
| 2026-11-04 | 198 | 1 | [`OzzyGT/P_H3_Image_sdnq_dynamic_4bit`](https://huggingface.co/OzzyGT/P_H3_Image_sdnq_dynamic_4bit) | text-to-image | image-generation, image-editing, p-h3-image, sdnq, text-to-image, en |
| 2026-11-28 | 195 | 1 | [`hahah33/Sulphur-3`](https://huggingface.co/hahah33/Sulphur-3) |  | license:other |
| 2026-11-16 | 192 | 0 | [`nop60000/MiniMax-H3-Image`](https://huggingface.co/nop60000/MiniMax-H3-Image) | text-to-image | diffusion-single-file, comfyui, text-to-image, license:other |
| 2026-11-16 | 188 | 8 | [`DiffSynth-Studio/MiniMax-H3-Image-EntroPack`](https://huggingface.co/DiffSynth-Studio/MiniMax-H3-Image-EntroPack) |  | arxiv:2609.34185 |
| 2026-11-27 | 188 | 0 | [`KalponicStudio/MiniMax-H3-Image-Ojon`](https://huggingface.co/KalponicStudio/MiniMax-H3-Image-Ojon) | text-to-image | gguf, image-generation, w4a8, w6a8, comfyui, ojon |
| 2026-11-22 | 181 | 0 | [`igorls/universal-conditioner`](https://huggingface.co/igorls/universal-conditioner) |  | diffusion-single-file, comfyui, text-encoder, adapter, qwen-image, ming-image |
| 2026-09-28 | 164 | 19 | [`Efficient-Large-Model/SoL-Refiner-LTX-2.5-for-MiniMax-H3`](https://huggingface.co/Efficient-Large-Model/SoL-Refiner-LTX-2.5-for-MiniMax-H3) |  | diffusers:SoLRefinerH3Pipeline |
| 2026-11-11 | 153 | 1 | [`OzzyGT/minimax_h3_image_sdnq_dynamic_4bit`](https://huggingface.co/OzzyGT/minimax_h3_image_sdnq_dynamic_4bit) | text-to-image | image-generation, image-editing, sdnq, text-to-image, en, license:other |
| 2026-10-18 | 152 | 0 | [`AEmotionStudio/H3-RefCap`](https://huggingface.co/AEmotionStudio/H3-RefCap) |  | comfyui, refcap |
| 2026-12-07 | 143 | 0 | [`taurusduan/Minimax_h3_latent_Upscaler`](https://huggingface.co/taurusduan/Minimax_h3_latent_Upscaler) |  | latent_upscaler, latent-upscaler, latent-space-upscaling, video-super-resolution, super-resolution, comfyui |
| 2026-11-10 | 121 | 0 | [`nigelimmanuel/h3-swap-models`](https://huggingface.co/nigelimmanuel/h3-swap-models) |  | comfyui, license:other |
| 2026-11-10 | 101 | 0 | [`alkyum/neverseen-minimax-h3`](https://huggingface.co/alkyum/neverseen-minimax-h3) |  | gguf |
| 2026-11-12 | 99 | 0 | [`alkyum/neverseen-minimax-h3-image`](https://huggingface.co/alkyum/neverseen-minimax-h3-image) |  | gguf |
| 2026-11-16 | 99 | 0 | [`Jinstudio/MiniMax-H3-Image-PE`](https://huggingface.co/Jinstudio/MiniMax-H3-Image-PE) | text-generation | transformers, qwen3_5, image-text-to-text, prompt-expansion, text-to-image, fp4 |
| 2026-12-10 | 95 | 4 | [`TaoLiveAIGC/TaoMate-RefVSR`](https://huggingface.co/TaoLiveAIGC/TaoMate-RefVSR) | video-to-video | taomate_refvsr, video-super-resolution, reference-guided, video-to-video, license:other |
| 2026-11-27 | 88 | 0 | [`KalponicStudio/PRISM-H3-Video-Ojon`](https://huggingface.co/KalponicStudio/PRISM-H3-Video-Ojon) | image-to-video | video, text-to-video, image-to-video, comfyui, quantized, ojon |
| 2026-11-27 | 80 | 0 | [`KalponicStudio/P-H3-Image-Ojon`](https://huggingface.co/KalponicStudio/P-H3-Image-Ojon) | text-to-image | gguf, image-generation, w4a8, comfyui, ojon, quantized |
| 2026-11-24 | 72 | 0 | [`Cxrlee/minimax-h3-huihui-abliterated-encoder-4bit-50l`](https://huggingface.co/Cxrlee/minimax-h3-huihui-abliterated-encoder-4bit-50l) | image-text-to-text | transformers, qwen3_vl, image-text-to-text, qwen3-vl, abliterated, nf4 |
| 2026-11-20 | 58 | 0 | [`johndpope/dir-diffusion-h3-dwd`](https://huggingface.co/johndpope/dir-diffusion-h3-dwd) |  | dwd, dir, video-generation, decoder, research, arxiv:2611.22287 |
| 2026-11-26 | 53 | 0 | [`mimba/minimax-h3`](https://huggingface.co/mimba/minimax-h3) | image-text-to-video | text-to-audio-video, reference-to-audio-video, image-text-to-video, license:other, diffusers:MiniMaxH3ModularPipeline |
| 2026-11-23 | 51 | 0 | [`Makdiz/minimax-h3-aoti`](https://huggingface.co/Makdiz/minimax-h3-aoti) |  | aoti, license:other |
| 2026-10-27 | 48 | 1 | [`wanyi2026/Minimax-H3-R2VA-Veda-Preview`](https://huggingface.co/wanyi2026/Minimax-H3-R2VA-Veda-Preview) | text-to-video | veda_tile_score_predictor, ref-to-video, video, audio, text-to-audio-video, sparse-attention |
| 2026-11-11 | 46 | 0 | [`OzzyGT/minimax_h3_image_sdnq_dynamic_8bit`](https://huggingface.co/OzzyGT/minimax_h3_image_sdnq_dynamic_8bit) | text-to-image | image-generation, image-editing, sdnq, text-to-image, en, license:other |
| 2026-11-28 | 42 | 0 | [`zkwr1081/PinkCherry-MiniMax-H3-Reference`](https://huggingface.co/zkwr1081/PinkCherry-MiniMax-H3-Reference) | text-to-video | transformers, text-to-video, reference-mirror, not-for-all-audiences, license:apache-2.0, endpoints_compatible |
| 2026-11-27 | 41 | 0 | [`SKYMYTH/PlatoKeys`](https://huggingface.co/SKYMYTH/PlatoKeys) |  | comfyui, plato-keys, ridge, cross-encoder, qwen3-vl, qwen3.5 |
| 2026-11-20 | 40 | 0 | [`bhismaperkasa/d3w4_minimaxh3`](https://huggingface.co/bhismaperkasa/d3w4_minimaxh3) |  |  |
| 2026-11-12 | 38 | 0 | [`yujiepan/minimax-h3-image-tiny-random`](https://huggingface.co/yujiepan/minimax-h3-image-tiny-random) | text-to-image | text-to-image |
| 2026-10-31 | 38 | 2 | [`Harsha001/Pika-H3-Flex-ROCmFPX`](https://huggingface.co/Harsha001/Pika-H3-Flex-ROCmFPX) | image-to-video | gguf, rocmfpx, rocmfp4, amd, rocm, strix-halo |
| 2026-11-07 | 37 | 0 | [`taurusduan/Minimax-H3-VBVR`](https://huggingface.co/taurusduan/Minimax-H3-VBVR) |  | dataset:Video-Reason/VBVR-Pro-SFT-Video, license:apache-2.0 |
| 2026-11-19 | 36 | 0 | [`alibaybay/dualspace-h3-generator`](https://huggingface.co/alibaybay/dualspace-h3-generator) | image-to-video | comfyui, zerogpu, video-generator, image-to-video, rest-api, license:apache-2.0 |
| 2026-10-14 | 34 | 0 | [`KENIC-1/Minimax-H3-Latent-Upscaler-BF16-MAXQUALITY`](https://huggingface.co/KENIC-1/Minimax-H3-Latent-Upscaler-BF16-MAXQUALITY) |  | minimax_h3_latent_upscaler, minimax, h3, video-upscaler, latent-upscaler, bf16 |
| 2026-10-08 | 29 | 0 | [`opikdeopay/ads-custom-model`](https://huggingface.co/opikdeopay/ads-custom-model) | text-to-image | comfyui, ads-forge, video-generation, text-to-image, ltx-video, krea2 |
| 2026-10-18 | 29 | 0 | [`sabi123456/MosaiChunk-H3-Conditioning`](https://huggingface.co/sabi123456/MosaiChunk-H3-Conditioning) |  | comfyui, mosaichunk, raven, conditioning, video-generation, experimental |
| 2026-11-12 | 27 | 0 | [`tiny-random/minimax-h3-image`](https://huggingface.co/tiny-random/minimax-h3-image) | text-to-image | text-to-image |
| 2026-11-04 | 27 | 0 | [`OzzyGT/P_H3_Image_sdnq_dynamic_8bit`](https://huggingface.co/OzzyGT/P_H3_Image_sdnq_dynamic_8bit) | text-to-image | image-generation, image-editing, p-h3-image, sdnq, text-to-image, en |
| 2026-11-19 | 27 | 0 | [`alibaybay/dualspace-h3-clip`](https://huggingface.co/alibaybay/dualspace-h3-clip) |  | comfyui, zerogpu, clip, text-encoder, license:apache-2.0 |
| 2026-11-10 | 26 | 0 | [`cmjones1966/MiniMax-H3-Longvideos`](https://huggingface.co/cmjones1966/MiniMax-H3-Longvideos) | text-to-video | comfyui, comfyui-nodes, minimax, video, text-to-video, audio |
| 2026-10-28 | 26 | 0 | [`Granddyser/H3-Steady-Lab`](https://huggingface.co/Granddyser/H3-Steady-Lab) |  | comfyui, video-generation, experimental, license:apache-2.0 |
| 2026-11-28 | 12 | 0 | [`elismasilva/minimax_h3_video_custom_blocks`](https://huggingface.co/elismasilva/minimax_h3_video_custom_blocks) | text-to-audio | modular-diffusers, custom-blocks, text-to-video, text-to-audio, license:apache-2.0 |
| 2026-11-03 | 12 | 0 | [`TechnoBaptist/P-H3-Image`](https://huggingface.co/TechnoBaptist/P-H3-Image) | text-to-image | text-to-image, image-to-image, image-generation, image-editing, prompt-upsampling, modular-diffusers |
| 2026-10-23 | 10 | 0 | [`vftfnn/MiniMax-H3-ComfyOrg`](https://huggingface.co/vftfnn/MiniMax-H3-ComfyOrg) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-28 | 3 | 0 | [`ZeyuLing/HFTrainer-MiniMax-H3-Base-FL2VA`](https://huggingface.co/ZeyuLing/HFTrainer-MiniMax-H3-Base-FL2VA) | text-to-video | hftrainer, text-to-video, license:other |
| 2026-10-26 | 2 | 8 | [`Asirus/MiniMax-H3-Ref2VA-NEXORA`](https://huggingface.co/Asirus/MiniMax-H3-Ref2VA-NEXORA) | image-text-to-video | comfyui, ref2va, video-generation, audio-video, int8, convrot |
| 2026-11-13 | 2 | 0 | [`Agnilis/Timeline-H3-Optimized-Weights`](https://huggingface.co/Agnilis/Timeline-H3-Optimized-Weights) | image-to-video | comfyui, image-to-video, video, license:other |
| 2026-10-27 | 1 | 0 | [`yuanhaiguang/MiniMax-H3-Ref2VA-RunPod-4files`](https://huggingface.co/yuanhaiguang/MiniMax-H3-Ref2VA-RunPod-4files) |  | diffusion-single-file, comfyui, license:other |
| 2026-09-15 | 0 | 241 | [`UntMods/FaceSwap_MiniMaxH3_REF2VA`](https://huggingface.co/UntMods/FaceSwap_MiniMaxH3_REF2VA) |  | license:apache-2.0 |
| 2026-11-21 | 0 | 3 | [`BobMcoy/Minimax-H3-Temporal-Latent-Upscaler`](https://huggingface.co/BobMcoy/Minimax-H3-Temporal-Latent-Upscaler) |  |  |
| 2026-09-25 | 0 | 24 | [`LiseTY/Minimax-H3-ref2v_Anime_2_Realism`](https://huggingface.co/LiseTY/Minimax-H3-ref2v_Anime_2_Realism) |  | license:other |
| 2026-11-03 | 0 | 8 | [`yeowon/MiniMax-H3-Rung-Omega`](https://huggingface.co/yeowon/MiniMax-H3-Rung-Omega) | image-to-video | comfyui, video-generation, audio-video-generation, image-to-video, diffusion-transformer, quantization |
| 2026-11-07 | 0 | 1 | [`EllipsesMark/minimaxh3_characters`](https://huggingface.co/EllipsesMark/minimaxh3_characters) |  | license:apache-2.0 |
| 2026-11-10 | 0 | 1 | [`Jx2567/minimax-h3`](https://huggingface.co/Jx2567/minimax-h3) |  | license:unlicense |
| 2026-11-21 | 0 | 38 | [`Sentinel7/minimax-h3-image`](https://huggingface.co/Sentinel7/minimax-h3-image) |  |  |
| 2026-11-22 | 0 | 6 | [`AbstractFramework/minimax-h3-8bit`](https://huggingface.co/AbstractFramework/minimax-h3-8bit) | text-to-video | mlx-gen, mlx, mflux, apple-silicon, 8-bit, mixed-q8-bf16 |
| 2026-09-15 | 0 | 6 | [`Gonzaluigi/minimax-h3-refmods`](https://huggingface.co/Gonzaluigi/minimax-h3-refmods) |  |  |
| 2026-09-15 | 0 | 0 | [`EllipsesMark/MiniMax-H3_comfy`](https://huggingface.co/EllipsesMark/MiniMax-H3_comfy) |  |  |
| 2026-09-16 | 0 | 0 | [`carrot124/minimaxh3`](https://huggingface.co/carrot124/minimaxh3) |  |  |
| 2026-09-17 | 0 | 1 | [`carrot124/minimaxh3-r2v`](https://huggingface.co/carrot124/minimaxh3-r2v) |  |  |
| 2026-09-17 | 0 | 2 | [`yang1975/MinimaxH3_Actions`](https://huggingface.co/yang1975/MinimaxH3_Actions) |  |  |
| 2026-09-17 | 0 | 0 | [`bumasura/minimax-h3`](https://huggingface.co/bumasura/minimax-h3) |  |  |
| 2026-09-17 | 0 | 0 | [`xxx1311/minimax-h3`](https://huggingface.co/xxx1311/minimax-h3) |  |  |
| 2026-09-17 | 0 | 0 | [`smith1302/Minimaxh3`](https://huggingface.co/smith1302/Minimaxh3) |  |  |
| 2026-09-17 | 0 | 0 | [`carrot124/minimaxh3-i2v`](https://huggingface.co/carrot124/minimaxh3-i2v) |  |  |
| 2026-09-18 | 0 | 0 | [`Hoaschen06135/MINIMAXH3V3_Yz_tar`](https://huggingface.co/Hoaschen06135/MINIMAXH3V3_Yz_tar) |  |  |
| 2026-09-19 | 0 | 0 | [`KazumaSensei/MiniMax-H3`](https://huggingface.co/KazumaSensei/MiniMax-H3) |  |  |
| 2026-09-20 | 0 | 0 | [`Andri1987/FaceSwap_MiniMaxH3_REF2VA`](https://huggingface.co/Andri1987/FaceSwap_MiniMaxH3_REF2VA) |  | license:apache-2.0 |
| 2026-09-20 | 0 | 1 | [`pridewar/BHM-Minimax-H3`](https://huggingface.co/pridewar/BHM-Minimax-H3) |  | license:apache-2.0 |
| 2026-09-22 | 0 | 0 | [`boffee/MiniMax-H3-Piper`](https://huggingface.co/boffee/MiniMax-H3-Piper) |  |  |
| 2026-09-23 | 0 | 0 | [`rdvl89/cumshot-minimaxh3`](https://huggingface.co/rdvl89/cumshot-minimaxh3) |  | license:apache-2.0 |
| 2026-09-23 | 0 | 0 | [`Hoaschen06135/Minimaxh3HyLan`](https://huggingface.co/Hoaschen06135/Minimaxh3HyLan) |  |  |
| 2026-09-23 | 0 | 0 | [`Varlan97/minimaxh3`](https://huggingface.co/Varlan97/minimaxh3) |  | license:unknown |
| 2026-09-24 | 0 | 2 | [`kogehek/DaSiWa_MiniMax_H3`](https://huggingface.co/kogehek/DaSiWa_MiniMax_H3) |  | license:other |
| 2026-09-24 | 0 | 0 | [`Teddooo/MinimaxH3I2V`](https://huggingface.co/Teddooo/MinimaxH3I2V) |  |  |
| 2026-09-27 | 0 | 0 | [`Balkhaev/MiniMax-H3-RunPod`](https://huggingface.co/Balkhaev/MiniMax-H3-RunPod) |  | license:other |
| 2026-09-27 | 0 | 0 | [`cglearned/Minimax_H3_Face_Cut`](https://huggingface.co/cglearned/Minimax_H3_Face_Cut) |  |  |
| 2026-09-27 | 0 | 0 | [`chengxi1014/minimax-h3-comfyui-slim`](https://huggingface.co/chengxi1014/minimax-h3-comfyui-slim) |  | license:other |
| 2026-09-30 | 0 | 0 | [`vidGen654/minimax-h3-r2v-comfyui`](https://huggingface.co/vidGen654/minimax-h3-r2v-comfyui) |  |  |
| 2026-10-03 | 0 | 0 | [`r232e2/MinimaxH3`](https://huggingface.co/r232e2/MinimaxH3) |  |  |
| 2026-10-03 | 0 | 16 | [`Charlietooth/Animatediff_style_Minimax_H3`](https://huggingface.co/Charlietooth/Animatediff_style_Minimax_H3) |  |  |
| 2026-10-05 | 0 | 0 | [`diffusers-modular/minimax-h3-refmod`](https://huggingface.co/diffusers-modular/minimax-h3-refmod) |  | modular-diffusers, video-generation, license:apache-2.0 |
| 2026-10-07 | 0 | 4 | [`tsolful/minimaxh3_tests`](https://huggingface.co/tsolful/minimaxh3_tests) |  |  |
| 2026-10-08 | 0 | 0 | [`Wham13/FaceSwap_MiniMaxH3_REF2VA`](https://huggingface.co/Wham13/FaceSwap_MiniMaxH3_REF2VA) |  | license:apache-2.0 |
| 2026-10-08 | 0 | 0 | [`ascsda/FaceSwap_MiniMaxH3_REF2VA`](https://huggingface.co/ascsda/FaceSwap_MiniMaxH3_REF2VA) |  | license:apache-2.0 |
| 2026-10-08 | 0 | 1 | [`Ijaadddd/Minimax-h3-mis-insrt`](https://huggingface.co/Ijaadddd/Minimax-h3-mis-insrt) |  | license:apache-2.0 |
| 2026-10-11 | 0 | 0 | [`He1207/AmanoAkira_Style_MiniMaxH3`](https://huggingface.co/He1207/AmanoAkira_Style_MiniMaxH3) |  | license:apache-2.0 |
| 2026-10-11 | 0 | 0 | [`luoke013/MinimaxH3CinematicRealism`](https://huggingface.co/luoke013/MinimaxH3CinematicRealism) |  |  |
| 2026-10-11 | 0 | 2 | [`Ijaadddd/minimax-h3-video-reasoning`](https://huggingface.co/Ijaadddd/minimax-h3-video-reasoning) |  | license:apache-2.0 |
| 2026-10-14 | 0 | 7 | [`KENIC-1/minimax_h3_latent_upscaler_3d_fp16_V2`](https://huggingface.co/KENIC-1/minimax_h3_latent_upscaler_3d_fp16_V2) |  |  |
| 2026-10-14 | 0 | 0 | [`xiaosuanweilai/MiniMax-H3`](https://huggingface.co/xiaosuanweilai/MiniMax-H3) |  | license:apache-2.0 |
| 2026-10-15 | 0 | 0 | [`genjun/minimax_h3_repackaged`](https://huggingface.co/genjun/minimax_h3_repackaged) |  | en, license:mit |
| 2026-10-15 | 0 | 0 | [`NazGulation/comfyui_model_minimaxH3_V2`](https://huggingface.co/NazGulation/comfyui_model_minimaxH3_V2) |  | onnx |
| 2026-10-15 | 0 | 0 | [`NorbyQWEN/minimax_H3_diffusion_models`](https://huggingface.co/NorbyQWEN/minimax_H3_diffusion_models) |  |  |
| 2026-10-15 | 0 | 1 | [`ml-resources/MiniMax-H3-16G-HiFi`](https://huggingface.co/ml-resources/MiniMax-H3-16G-HiFi) |  | license:other |
| 2026-10-16 | 0 | 0 | [`ItBitter/minimaxh3`](https://huggingface.co/ItBitter/minimaxh3) |  | license:apache-2.0 |
| 2026-10-16 | 0 | 2 | [`Ghosty-Smoka/MiniMax-H3`](https://huggingface.co/Ghosty-Smoka/MiniMax-H3) |  |  |
| 2026-10-17 | 0 | 0 | [`AIxFuneStudio/Bombshell_Bliss_MiniMax_H3`](https://huggingface.co/AIxFuneStudio/Bombshell_Bliss_MiniMax_H3) |  | license:other |
| 2026-10-17 | 0 | 1 | [`Asirus/MiniMax-H3-Ref2VA-PDMD-4NFE-1p0`](https://huggingface.co/Asirus/MiniMax-H3-Ref2VA-PDMD-4NFE-1p0) |  | ref2va, pdmd-4nfe, int8, convrot |
| 2026-10-17 | 0 | 0 | [`T0ddy/frame-room-minimax-h3-prompt-mastery-exact`](https://huggingface.co/T0ddy/frame-room-minimax-h3-prompt-mastery-exact) |  |  |
| 2026-10-19 | 0 | 0 | [`khanglam0504/Minimax-H3-Lumio`](https://huggingface.co/khanglam0504/Minimax-H3-Lumio) |  |  |
| 2026-10-19 | 0 | 0 | [`Isi99999/Minimax-H3`](https://huggingface.co/Isi99999/Minimax-H3) |  |  |
| 2026-10-20 | 0 | 1 | [`xiaoxiong-one/minimax-h3-xiaoxiong`](https://huggingface.co/xiaoxiong-one/minimax-h3-xiaoxiong) |  |  |
| 2026-10-21 | 0 | 3 | [`0xSojalSec/Minimax_H3-Anya_Taylor_Joy`](https://huggingface.co/0xSojalSec/Minimax_H3-Anya_Taylor_Joy) |  | license:apache-2.0 |
| 2026-10-21 | 0 | 2 | [`supermind/Minimax-H3-tiled-upsampler`](https://huggingface.co/supermind/Minimax-H3-tiled-upsampler) |  |  |
| 2026-10-22 | 0 | 0 | [`Teddooo/MinimaxH3Hairy`](https://huggingface.co/Teddooo/MinimaxH3Hairy) |  |  |
| 2026-10-22 | 0 | 0 | [`kanye9118/MiniMax-H3-FL2VA`](https://huggingface.co/kanye9118/MiniMax-H3-FL2VA) |  |  |
| 2026-10-22 | 0 | 0 | [`Geargate1/MinimaxH3_Actions`](https://huggingface.co/Geargate1/MinimaxH3_Actions) |  |  |
| 2026-10-23 | 0 | 0 | [`AIxFuneStudio/Retro_Futuristic_MiniMax_H3`](https://huggingface.co/AIxFuneStudio/Retro_Futuristic_MiniMax_H3) |  | license:other |
| 2026-10-25 | 0 | 0 | [`jt6jgy/minimaxh3models`](https://huggingface.co/jt6jgy/minimaxh3models) |  |  |
| 2026-10-28 | 0 | 0 | [`xxnuo/MiniMax-H3-Sol`](https://huggingface.co/xxnuo/MiniMax-H3-Sol) |  | video-generation, model-mirror, license:other |
| 2026-10-28 | 0 | 0 | [`gwd200/minimax-h3-weights`](https://huggingface.co/gwd200/minimax-h3-weights) | image-to-video | comfyui, text-to-video, image-to-video, license:other |
| 2026-10-30 | 0 | 0 | [`MilaHartmann/mila-minimax-h3`](https://huggingface.co/MilaHartmann/mila-minimax-h3) |  |  |
| 2026-10-30 | 0 | 0 | [`jeon230/Minimax-H3-Dr1000`](https://huggingface.co/jeon230/Minimax-H3-Dr1000) |  |  |
| 2026-10-31 | 0 | 1 | [`yxmmhkd/minimax-h3-models`](https://huggingface.co/yxmmhkd/minimax-h3-models) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-action-director-9-presets-318`](https://huggingface.co/AI-KSK/minimax-h3-action-director-9-presets-318) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-cn2-video-control-315`](https://huggingface.co/AI-KSK/minimax-h3-cn2-video-control-315) |  |  |
| 2026-11-01 | 0 | 0 | [`kylinfires/minimax-h3-rdna2-windows`](https://huggingface.co/kylinfires/minimax-h3-rdna2-windows) |  | amd, rocm, rdna2, gfx1030, windows, stable-diffusion.cpp |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-role-swap-reference-edit-313`](https://huggingface.co/AI-KSK/minimax-h3-role-swap-reference-edit-313) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-depth-video-311`](https://huggingface.co/AI-KSK/minimax-h3-depth-video-311) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-character-pose-director-309`](https://huggingface.co/AI-KSK/minimax-h3-character-pose-director-309) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/minimax-h3-martial-taomate-305`](https://huggingface.co/AI-KSK/minimax-h3-martial-taomate-305) |  |  |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-ultra-hd-routes-304`](https://huggingface.co/AI-KSK/minimax-h3-ultra-hd-routes-304) |  |  |
| 2026-11-02 | 0 | 0 | [`fesvhtr/PGH-minimax-h3-v3b-point-tokens-sanity`](https://huggingface.co/fesvhtr/PGH-minimax-h3-v3b-point-tokens-sanity) | image-to-video | image-to-video |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-martial-arts-two-graphs-301`](https://huggingface.co/AI-KSK/minimax-h3-martial-arts-two-graphs-301) |  |  |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-keyframe-timeline-two-graphs-300`](https://huggingface.co/AI-KSK/minimax-h3-keyframe-timeline-two-graphs-300) |  |  |
| 2026-11-02 | 0 | 0 | [`AI-KSK/minimax-h3-two-stage-three-graphs-296`](https://huggingface.co/AI-KSK/minimax-h3-two-stage-three-graphs-296) |  |  |
| 2026-11-02 | 0 | 1 | [`AI-KSK/minimax-h3-voxcpm-digital-human-289`](https://huggingface.co/AI-KSK/minimax-h3-voxcpm-digital-human-289) |  |  |
| 2026-11-02 | 0 | 1 | [`AI-KSK/minimax-h3-video-upscale-six-routes-294`](https://huggingface.co/AI-KSK/minimax-h3-video-upscale-six-routes-294) |  |  |
| 2026-11-03 | 0 | 0 | [`yuanhaiguang/minimax-h3-slim`](https://huggingface.co/yuanhaiguang/minimax-h3-slim) |  | license:other |
| 2026-11-03 | 0 | 0 | [`Zwaigani/minimax-h3`](https://huggingface.co/Zwaigani/minimax-h3) |  |  |
| 2026-11-03 | 0 | 0 | [`George-Costanza/minimax-h3-reference-files`](https://huggingface.co/George-Costanza/minimax-h3-reference-files) |  |  |
| 2026-11-06 | 0 | 0 | [`bp-5193/MiniMax-H3`](https://huggingface.co/bp-5193/MiniMax-H3) |  |  |
| 2026-11-07 | 0 | 0 | [`haipv0203/minimax-h3-studio`](https://huggingface.co/haipv0203/minimax-h3-studio) |  |  |
| 2026-11-10 | 0 | 0 | [`Allmette/MiniMax-H3-Lite`](https://huggingface.co/Allmette/MiniMax-H3-Lite) |  |  |
| 2026-11-10 | 0 | 1 | [`StillDeadcode/minimax-h3-i8`](https://huggingface.co/StillDeadcode/minimax-h3-i8) | text-to-video | radiance, rocm, amd, rdna4, int8, w8a8 |
| 2026-11-10 | 0 | 0 | [`stimi/minimax-h3-lite-api`](https://huggingface.co/stimi/minimax-h3-lite-api) | image-text-to-video | text-to-video, image-to-video, reference-to-video, lip-sync, audio-to-video, api |
| 2026-11-10 | 0 | 1 | [`manateelazycat/MiniMax-H3-Image-AIPod`](https://huggingface.co/manateelazycat/MiniMax-H3-Image-AIPod) | text-to-image | jetson, sglang, minimax-h3-image, text-to-image, license:other |
| 2026-11-10 | 0 | 3 | [`PotatoForge/Minimax-H3-Image-W4A4`](https://huggingface.co/PotatoForge/Minimax-H3-Image-W4A4) | text-to-image | minimax-h3-image, w4a4, quantization, comfyui, text-to-image, license:other |
| 2026-11-10 | 0 | 2 | [`nativ-community/MiniMax-H3-Image-8bit`](https://huggingface.co/nativ-community/MiniMax-H3-Image-8bit) | text-to-image | mlx-vlm, mlx, minimax-h3-image, image-editing, 8-bit, quantized |
| 2026-11-10 | 0 | 2 | [`nativ-community/MiniMax-H3-Image-4bit`](https://huggingface.co/nativ-community/MiniMax-H3-Image-4bit) | text-to-image | mlx-vlm, mlx, minimax-h3-image, image-editing, 4-bit, quantized |
| 2026-11-10 | 0 | 0 | [`VD123DV/MiniMax-H3-h3x`](https://huggingface.co/VD123DV/MiniMax-H3-h3x) |  | not-for-all-audiences, license:other |
| 2026-11-11 | 0 | 0 | [`jt6jgy/minimaxh3image`](https://huggingface.co/jt6jgy/minimaxh3image) |  |  |
| 2026-11-11 | 0 | 1 | [`EllaPriest45/MinimaxH3Image_base`](https://huggingface.co/EllaPriest45/MinimaxH3Image_base) |  |  |
| 2026-11-11 | 0 | 5 | [`AI-KSK/MiniMax-H3-Image-Full-BF16-ComfyUI`](https://huggingface.co/AI-KSK/MiniMax-H3-Image-Full-BF16-ComfyUI) | text-to-image | comfyui, minimax-h3-image, bf16, unpruned, image-editing, text-to-image |
| 2026-11-12 | 0 | 4 | [`DeepNeuralNerd/Minimax_H3_Image_Prompt_Upsampler_Uncensored_Heretic`](https://huggingface.co/DeepNeuralNerd/Minimax_H3_Image_Prompt_Upsampler_Uncensored_Heretic) |  | comfyui, prompt-upsampling, p-h3-image, qwen3.5, heretic, int8 |
| 2026-11-12 | 0 | 0 | [`vml12/MiniMax-H3-Ext`](https://huggingface.co/vml12/MiniMax-H3-Ext) |  |  |
| 2026-11-12 | 0 | 0 | [`AI-KSK/minimax-h3-digital-human-329`](https://huggingface.co/AI-KSK/minimax-h3-digital-human-329) |  |  |
| 2026-11-13 | 0 | 0 | [`pinvou/minimax-h3-image-comfyui`](https://huggingface.co/pinvou/minimax-h3-image-comfyui) |  |  |
| 2026-11-14 | 0 | 0 | [`Ptrex666/MiniMax-H3`](https://huggingface.co/Ptrex666/MiniMax-H3) |  |  |
| 2026-11-14 | 0 | 0 | [`AI-KSK/minimax-h3-image-33b-331`](https://huggingface.co/AI-KSK/minimax-h3-image-33b-331) |  |  |
| 2026-11-14 | 0 | 1 | [`SceneWorks/minimax-h3-image-pe`](https://huggingface.co/SceneWorks/minimax-h3-image-pe) | text-generation | mlx, minimax-h3-image, prompt-expansion, qwen3_5, candle, quantized |
| 2026-11-17 | 0 | 0 | [`jeffreying/MinimaxH3`](https://huggingface.co/jeffreying/MinimaxH3) |  | license:apache-2.0 |
| 2026-11-18 | 0 | 0 | [`SimpleTuner/minimax-h3-image-training-assistant-v4`](https://huggingface.co/SimpleTuner/minimax-h3-image-training-assistant-v4) |  |  |
| 2026-11-18 | 0 | 0 | [`bp-5193/MiniMax-H3-Singularity`](https://huggingface.co/bp-5193/MiniMax-H3-Singularity) |  |  |
| 2026-11-19 | 0 | 1 | [`jiey-jp/minimax-h3-image-comfy`](https://huggingface.co/jiey-jp/minimax-h3-image-comfy) | text-to-image | comfyui, text-to-image, license:other |
| 2026-11-19 | 0 | 0 | [`intel-ai/MiniMax-H3-MXFP-Comfy`](https://huggingface.co/intel-ai/MiniMax-H3-MXFP-Comfy) | text-to-video | comfyui, diffusion-single-file, text-to-video, image-to-video, audio-video, quantization |
| 2026-11-19 | 0 | 0 | [`Tomoali/MiniMax-H3-Image-ryzen-ai-npu`](https://huggingface.co/Tomoali/MiniMax-H3-Image-ryzen-ai-npu) | text-to-image | onnxruntime, onnx, ryzen-ai, npu, int4, minimax-h3-image |
| 2026-11-20 | 0 | 0 | [`StableDiffusionVN/Minimax-H3-Image`](https://huggingface.co/StableDiffusionVN/Minimax-H3-Image) |  | license:apache-2.0 |
| 2026-11-20 | 0 | 0 | [`drawthingsai/MiniMax-H3-Image`](https://huggingface.co/drawthingsai/MiniMax-H3-Image) | text-to-image | text-to-image, image-to-image, image-editing, image-generation, en, license:other |
| 2026-11-22 | 0 | 0 | [`bp-5193/MiniMax-H3-Small`](https://huggingface.co/bp-5193/MiniMax-H3-Small) |  |  |
| 2026-11-22 | 0 | 0 | [`TattoodJake/MiniMaxH3-Good-shot`](https://huggingface.co/TattoodJake/MiniMaxH3-Good-shot) |  | license:other |
| 2026-11-22 | 0 | 2 | [`pocis/MiniMax-H3-Video-PixelHead`](https://huggingface.co/pocis/MiniMax-H3-Video-PixelHead) | text-to-video | comfyui, video-generation, pixel-head, pixel-decoder, fastframes, vae |
| 2026-11-22 | 0 | 2 | [`AbstractFramework/minimax-h3-4bit`](https://huggingface.co/AbstractFramework/minimax-h3-4bit) | text-to-video | mlx-gen, mlx, mflux, apple-silicon, 4-bit, mixed-q4 |
| 2026-11-23 | 0 | 0 | [`FardoX/MiniMax-H3-Image-rapido`](https://huggingface.co/FardoX/MiniMax-H3-Image-rapido) | text-to-image | 2-bit, quantized, text-to-image, image-editing, 16gb-gpu, license:other |
| 2026-11-23 | 0 | 0 | [`ganbozza/minimaxh3`](https://huggingface.co/ganbozza/minimaxh3) |  |  |
| 2026-11-23 | 0 | 0 | [`z1771485039/minimax-h3-ref2va-bundle`](https://huggingface.co/z1771485039/minimax-h3-ref2va-bundle) |  | comfyui, license:other |
| 2026-11-23 | 0 | 0 | [`AbstractFramework/minimax-h3-bf16`](https://huggingface.co/AbstractFramework/minimax-h3-bf16) | text-to-video | mlx-gen, mlx, mflux, apple-silicon, bf16, video-generation |
| 2026-11-24 | 0 | 0 | [`klassas/minimax-h3-image-slim`](https://huggingface.co/klassas/minimax-h3-image-slim) |  |  |
| 2026-11-25 | 0 | 1 | [`tanglei4423/minimaxH3`](https://huggingface.co/tanglei4423/minimaxH3) |  | license:other |
| 2026-11-26 | 0 | 0 | [`PYTHAI/MiniMax-H3-fork`](https://huggingface.co/PYTHAI/MiniMax-H3-fork) |  | diffusion-single-file, comfyui, license:other |
| 2026-11-26 | 0 | 0 | [`haubnh/FrameRush-Minimax-H3`](https://huggingface.co/haubnh/FrameRush-Minimax-H3) |  |  |
| 2026-11-26 | 0 | 0 | [`Jim507735/Minimax-H3-LongVideo`](https://huggingface.co/Jim507735/Minimax-H3-LongVideo) |  |  |
| 2026-11-26 | 0 | 0 | [`linkqpsfa/minimax-h3-unc-i2v-weights`](https://huggingface.co/linkqpsfa/minimax-h3-unc-i2v-weights) |  |  |
| 2026-11-26 | 0 | 0 | [`linkqpsfa/minimax-h3-i2v-weights`](https://huggingface.co/linkqpsfa/minimax-h3-i2v-weights) |  |  |
| 2026-11-27 | 0 | 1 | [`AI-KSK/minimax-h3-vbvr-v2-video-reasoning`](https://huggingface.co/AI-KSK/minimax-h3-vbvr-v2-video-reasoning) | image-to-video | comfyui, runninghub, vbvr-v2, video-generation, image-to-video, video-reasoning |
| 2026-11-27 | 0 | 0 | [`SceneWorks/minimax-h3-candle`](https://huggingface.co/SceneWorks/minimax-h3-candle) | text-to-video | candle, gguf-blocks, video-generation, text-to-video, audio-generation, license:other |
| 2026-11-28 | 0 | 1 | [`linkqpsfa/minimax-h3-image-edit-weights`](https://huggingface.co/linkqpsfa/minimax-h3-image-edit-weights) |  |  |
| 2026-11-29 | 0 | 0 | [`annahahn/vajunnie-summer-26-minimax-h3-image`](https://huggingface.co/annahahn/vajunnie-summer-26-minimax-h3-image) |  |  |
| 2026-11-29 | 0 | 0 | [`Cy-mon/Kaia-MiniMax-H3`](https://huggingface.co/Cy-mon/Kaia-MiniMax-H3) |  |  |
| 2026-11-29 | 0 | 0 | [`Myii/MiniMax-H3-Ref2VA-42GB`](https://huggingface.co/Myii/MiniMax-H3-Ref2VA-42GB) |  |  |
| 2026-11-29 | 0 | 0 | [`Cy-mon/Kaia-MiniMax-H3-Ref2VA`](https://huggingface.co/Cy-mon/Kaia-MiniMax-H3-Ref2VA) |  |  |
| 2026-11-30 | 0 | 0 | [`Mrbizarro/minimax-h3-small-pack`](https://huggingface.co/Mrbizarro/minimax-h3-small-pack) |  | license:other |
| 2026-11-30 | 0 | 0 | [`linkqpsfa/minimax-h3-video-extra-weights`](https://huggingface.co/linkqpsfa/minimax-h3-video-extra-weights) |  |  |
| 2026-11-30 | 0 | 0 | [`Gs3s/MiniMax-H3`](https://huggingface.co/Gs3s/MiniMax-H3) |  |  |
| 2026-12-02 | 0 | 0 | [`ComfyCloudModel/MinimaxH3-Latest`](https://huggingface.co/ComfyCloudModel/MinimaxH3-Latest) |  | license:apache-2.0 |
| 2026-12-02 | 0 | 0 | [`cemalgnlts/MiniMax-H3-Image`](https://huggingface.co/cemalgnlts/MiniMax-H3-Image) |  |  |
| 2026-12-03 | 0 | 0 | [`10e0/MiniMax-H3-experimental`](https://huggingface.co/10e0/MiniMax-H3-experimental) |  |  |
| 2026-12-04 | 0 | 0 | [`yeowon/MiniMax-H3-Video-Holo-Phase6-4bpw-v2`](https://huggingface.co/yeowon/MiniMax-H3-Video-Holo-Phase6-4bpw-v2) | image-to-video | lcap-holo, u-htq-omega, audio-video-generation, looped-dit, image-to-video, license:other |
| 2026-12-04 | 0 | 0 | [`yeowon/MiniMax-H3-Image-Holo-UHTQ-4bpw-v2`](https://huggingface.co/yeowon/MiniMax-H3-Image-Holo-UHTQ-4bpw-v2) | text-to-image | lcap-holo, minimax-h3-image, u-htq-omega, text-to-image, image-to-image, license:other |
| 2026-12-04 | 0 | 0 | [`Markus077/minimax-h3-custom-charles_curran_agi_step1250`](https://huggingface.co/Markus077/minimax-h3-custom-charles_curran_agi_step1250) |  | license:apache-2.0 |
| 2026-12-04 | 0 | 0 | [`Markus077/minimax-h3-custom-charles_curran_agi_1750`](https://huggingface.co/Markus077/minimax-h3-custom-charles_curran_agi_1750) |  | license:apache-2.0 |
| 2026-12-04 | 0 | 0 | [`linkqpsfa/minimax-h3-ref-weights`](https://huggingface.co/linkqpsfa/minimax-h3-ref-weights) |  |  |
| 2026-12-06 | 0 | 0 | [`vidfom/ultra-fast-minimax-h3`](https://huggingface.co/vidfom/ultra-fast-minimax-h3) |  |  |
| 2026-12-07 | 0 | 0 | [`merlemcdurrrmott/minimaxh3rorasmvp`](https://huggingface.co/merlemcdurrrmott/minimaxh3rorasmvp) |  |  |
| 2026-12-12 | 0 | 0 | [`JohnsonW1ckson/minimax-h3-endpoint`](https://huggingface.co/JohnsonW1ckson/minimax-h3-endpoint) |  | endpoints_compatible |
| 2026-12-12 | 0 | 0 | [`mandroid515/minimax-h3-serverless`](https://huggingface.co/mandroid515/minimax-h3-serverless) |  |  |
| 2026-12-13 | 0 | 0 | [`Simzy/FaceSwap_MiniMaxH3_REF2VA`](https://huggingface.co/Simzy/FaceSwap_MiniMaxH3_REF2VA) |  | license:apache-2.0 |
| 2026-12-07 | 0 | 93 | [`tazmannner/H3-Image-to-Splat`](https://huggingface.co/tazmannner/H3-Image-to-Splat) | image-to-3d | comfyui, gaussian-splatting, 3d, image-to-3d, license:mit |
| 2026-10-17 | 0 | 10 | [`aptech0081/H3-Character-Sheet-Creator`](https://huggingface.co/aptech0081/H3-Character-Sheet-Creator) | image-to-image | comfyui, workflow, character-sheet, image-to-image, en |
| 2026-09-22 | 0 | 2 | [`Jojocodex/ComfyUI-H3-WushuBridge`](https://huggingface.co/Jojocodex/ComfyUI-H3-WushuBridge) | other | comfyui, custom-nodes, wushu, fighting, semantic-bridge, other |
| 2026-10-12 | 0 | 1 | [`pianzhikuang/world_h3_dense_stage0_SolarWM`](https://huggingface.co/pianzhikuang/world_h3_dense_stage0_SolarWM) | image-to-video | pytorch, world-model, camera-control, dense, stage0, image-to-video |
| 2026-10-12 | 0 | 0 | [`pianzhikuang/world_h3_dense_stage1_first_frame_minwm`](https://huggingface.co/pianzhikuang/world_h3_dense_stage1_first_frame_minwm) | image-to-video | pytorch, world-model, camera-control, dense, stage1, image-to-video |
| 2026-10-12 | 0 | 0 | [`pianzhikuang/world_h3_dense_stage0_epoch3_minwm`](https://huggingface.co/pianzhikuang/world_h3_dense_stage0_epoch3_minwm) | text-to-video | pytorch, world-model, camera-control, dense, stage0, text-to-video |
| 2026-10-12 | 0 | 0 | [`pianzhikuang/world_h3_vdn_stage0_epoch3_minwm`](https://huggingface.co/pianzhikuang/world_h3_vdn_stage0_epoch3_minwm) | text-to-video | pytorch, world-model, camera-control, vdn, stage0, text-to-video |
| 2026-10-12 | 0 | 0 | [`pianzhikuang/world_h3_vdn_stage0_SolarWM`](https://huggingface.co/pianzhikuang/world_h3_vdn_stage0_SolarWM) | image-to-video | pytorch, world-model, camera-control, vdn, stage0, image-to-video |
| 2026-10-12 | 0 | 0 | [`pianzhikuang/world_h3_vdn_stage_1_first_frame_minwm`](https://huggingface.co/pianzhikuang/world_h3_vdn_stage_1_first_frame_minwm) | image-to-video | pytorch, world-model, camera-control, vdn, stage1, image-to-video |
| 2026-10-15 | 0 | 1 | [`Felox/e-art`](https://huggingface.co/Felox/e-art) | text-to-image | comfyui, comfyui-workflow, workflow, text-to-image, image-to-image, image-editing |
| 2026-10-21 | 0 | 0 | [`pianzhikuang/world_h3_dense_stage_2_minwm`](https://huggingface.co/pianzhikuang/world_h3_dense_stage_2_minwm) | image-to-video | pytorch, world-model, camera-control, dense, stage2, ode-distillation |
| 2026-10-31 | 0 | 8 | [`DutchIT/minimax-prompt-enhancer`](https://huggingface.co/DutchIT/minimax-prompt-enhancer) | image-text-to-text | prompt-enhancer, text-to-video, image-to-video, reference-to-video, ollama, qwen3-vl |
| 2026-11-02 | 0 | 1 | [`yj0942/H3MD-Director`](https://huggingface.co/yj0942/H3MD-Director) |  | comfyui, video, long-video, workflow, license:agpl-3.0 |
| 2026-11-02 | 0 | 2 | [`FriendsforHumanity/Pika-H3-Flex-FRef2VA`](https://huggingface.co/FriendsforHumanity/Pika-H3-Flex-FRef2VA) | image-to-video | pika-h3-flex, comfyui, modular-diffusers, video-generation, reference-to-video, image-to-video |
| 2026-11-08 | 0 | 5 | [`vyrekai/Viggle-Remake-Easy-ComfyUI`](https://huggingface.co/vyrekai/Viggle-Remake-Easy-ComfyUI) | video-to-video | comfyui, workflow, video-to-video, viggle, license:mit |
| 2026-11-12 | 0 | 1 | [`Walkerb09/Director-demo`](https://huggingface.co/Walkerb09/Director-demo) |  | comfyui, video-generation, ai-filmmaking, vast-ai, license:mit |
| 2026-11-17 | 0 | 0 | [`ARSADR/mickmumpitz-h3-filmmaking`](https://huggingface.co/ARSADR/mickmumpitz-h3-filmmaking) |  | comfyui, video-generation, anime, filmmaking |
| 2026-11-17 | 0 | 0 | [`alaintural/synctile-h3`](https://huggingface.co/alaintural/synctile-h3) |  | comfyui, comfyui-node, video-upscaling, video-generation, 4k, tiled-diffusion |
| 2026-11-19 | 0 | 0 | [`Richard-ZZZZZ/ominiwm-h3-av-dmd-iter2795`](https://huggingface.co/Richard-ZZZZZ/ominiwm-h3-av-dmd-iter2795) |  | dmd, audio-video, ominiwm, license:other |
| 2026-11-19 | 0 | 0 | [`jameskernedy/h3-pinkcherry-server`](https://huggingface.co/jameskernedy/h3-pinkcherry-server) | feature-extraction | transformers, custom-server, nsfw, image-to-video, reference-to-video, video-with-audio |
| 2026-11-24 | 0 | 0 | [`yj0942/H3MD-Expression`](https://huggingface.co/yj0942/H3MD-Expression) |  | comfyui, liveportrait, facial-expression, refmod, license:agpl-3.0 |
| 2026-11-26 | 0 | 0 | [`Andyson/LongLive-H3`](https://huggingface.co/Andyson/LongLive-H3) | text-to-video | text-to-audio-video, text-to-video, en, zh, license:other |
| 2026-12-11 | 0 | 0 | [`xiaoxiaojian/tela-sm75-linux`](https://huggingface.co/xiaoxiaojian/tela-sm75-linux) |  | tela, sm75, turing, t4 |
| 2026-12-12 | 0 | 0 | [`stdstu123/LynnReal-Omni-2-Flash-3-ComfyUI`](https://huggingface.co/stdstu123/LynnReal-Omni-2-Flash-3-ComfyUI) | image-to-video | comfyui, video-generation, audio-video, reference-to-video, lynnreal, image-to-video |
| 2026-12-12 | 0 | 0 | [`stdstu123/LynnReal-Omni-2-Flash-30-ComfyUI`](https://huggingface.co/stdstu123/LynnReal-Omni-2-Flash-30-ComfyUI) | image-to-video | comfyui, video-generation, audio-video, reference-to-video, lynnreal, image-to-video |
| 2026-12-13 | 0 | 0 | [`stdstu123/LynnReal-Omni-2-Base-8-ComfyUI`](https://huggingface.co/stdstu123/LynnReal-Omni-2-Base-8-ComfyUI) | video-to-video | comfyui, video-generation, image-to-video, whitebox, lynnreal, video-to-video |
| 2026-10-10 | 0 | 4 | [`epfl-vita/PTD-weights`](https://huggingface.co/epfl-vita/PTD-weights) | text-to-video | video-generation, audio-generation, distillation, few-step, text-to-video, arxiv:2610.11498 |
| 2026-10-13 | 0 | 0 | [`Madaoer-Otaku/Oneira_example_weights`](https://huggingface.co/Madaoer-Otaku/Oneira_example_weights) |  | license:mit |
| 2026-11-01 | 0 | 0 | [`Woovee/pika-h3-flex-runpod`](https://huggingface.co/Woovee/pika-h3-flex-runpod) | image-text-to-video | comfyui, video-generation, audio-video-generation, image-text-to-video, license:other |
| 2026-11-08 | 0 | 6 | [`Plaguekind/H3-ImageEdit`](https://huggingface.co/Plaguekind/H3-ImageEdit) |  |  |
| 2026-11-17 | 0 | 0 | [`ayanoby/hexanima-r2v-packs`](https://huggingface.co/ayanoby/hexanima-r2v-packs) | image-to-video | hexanima, qualcomm, hexagon, npu, android, text-to-video |
| 2026-11-23 | 0 | 0 | [`axonlabsai/h3-sift`](https://huggingface.co/axonlabsai/h3-sift) |  | video-generation, audio-video, distillation, svd, low-bit, license:other |
| 2026-11-24 | 0 | 0 | [`funzik/h3`](https://huggingface.co/funzik/h3) |  | not-for-all-audiences |
| 2026-09-25 | 0 | 1 | [`Georgiy1108/Georgiy-Max-H3`](https://huggingface.co/Georgiy1108/Georgiy-Max-H3) |  |  |
| 2026-10-06 | 0 | 0 | [`kirk86413/faster-anime-h3`](https://huggingface.co/kirk86413/faster-anime-h3) |  |  |
| 2026-11-22 | 0 | 0 | [`chdp207/h3`](https://huggingface.co/chdp207/h3) |  | not-for-all-audiences |
| 2026-11-01 | 0 | 0 | [`AI-KSK/h3-character-swap-sam-vdn8-323`](https://huggingface.co/AI-KSK/h3-character-swap-sam-vdn8-323) |  |  |
| 2026-11-01 | 0 | 0 | [`AI-KSK/h3-hero-shot-qwen21-composite-314`](https://huggingface.co/AI-KSK/h3-hero-shot-qwen21-composite-314) |  |  |
| 2026-09-29 | 0 | 0 | [`vftfnn/h3-3d-t48`](https://huggingface.co/vftfnn/h3-3d-t48) |  |  |
| 2026-09-30 | 0 | 0 | [`vftfnn/h3-t53`](https://huggingface.co/vftfnn/h3-t53) |  |  |
| 2026-11-02 | 0 | 2 | [`Woovee/h3-prism-dmad-pdmd-runpod`](https://huggingface.co/Woovee/h3-prism-dmad-pdmd-runpod) | image-text-to-video | image-text-to-video, license:other |
| 2026-11-22 | 0 | 0 | [`Woovee/pi-h3-runpod`](https://huggingface.co/Woovee/pi-h3-runpod) | image-text-to-video | comfyui, text-to-video, image-to-video, audio-video-generation, distillation, image-text-to-video |


- **15-镜像转载与其它**：多为同名镜像、个人备份、或尚未细分类的仓；使用前请核对 `base_model` 与文件哈希。
- **12-题材角色 LoRA**：含 NSFW / 名人向适配器，仅作索引，不代表推荐。
- 新增仓的分类由仓名/标签关键词自动归类（上一版已收录仓沿用原分类），个别仓可能归类偏差，以卡页为准。
- 快照文件：`hf_last3m.json`（同日 API 导出，按本页分类与下载量排序）。
