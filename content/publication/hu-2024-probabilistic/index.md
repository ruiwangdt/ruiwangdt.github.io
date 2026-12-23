---
title: "A Probabilistic Generative Method for Safe Physical System Control Problems"
paper_id: 14
authors:
  - Peiyan Hu
  - Xiaowei Qian
  - Wenhao Deng
  - Rui Wang
  - Haodong Feng
  - Ruiqi Feng
  - Tao Zhang
  - Long Wei
  - Yue Wang
  - Zhi-Ming Ma
  - Tailin Wu
equal: 2
date: "2024-01-01"
publication_types: ["paper-conference"]
publication: "NeurIPS Workshop on Safe Generative AI"
abbr: "NeurIPS Workshop"
featured: false
url_paper: "https://openreview.net/forum?id=OkPDLLNLnM"
abstract: >-
  Controlling complex physical systems is a crucial task in science and engineering, often requiring the
  balance of control objectives and safety constraints. Recently, diffusion models have demonstrated a strong ability
  to model high-dimensional state spaces, giving them an advantage over recent deep learning and reinforcement
  learning-based methods in complex control tasks. However, they do not inherently address safety concerns. In
  contrast, while safe reinforcement learning methods consider safety, they typically fail to provide guarantees for
  satisfying safety constraints. To address these limitations, we propose Safe Conformal Physical system control (SafeConPhy),
  which optimizes the diffusion model with a provable safety bound iteratively to satisfy the safety
  constraint. We pre-train a diffusion model on the training set. Given the calibration set and
  the specific control targets, we derive a provable safety bound using conformal prediction. After iteratively
  enhancing the safety of the diffusion model with the progressively updated bound, the model's output
  can be certified as safe with a user-defined probability. We evaluate our algorithm on two
  control tasks 1D Burgers' equation and 2D incompressible fluid. Our results show that our algorithm
  satisfies safety constraints, and outperforms prior control methods and safe offline RL algorithms.
---
