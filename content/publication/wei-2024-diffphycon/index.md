---
title: "DiffPhyCon: A Generative Approach to Control Complex Physical Systems"
paper_id: 16
authors:
  - Long Wei
  - Peiyan Hu
  - Ruiqi Feng
  - Haodong Feng
  - Yixuan Du
  - Tao Zhang
  - Rui Wang
  - Yue Wang
  - Zhi-Ming Ma
  - Tailin Wu
equal: 3
date: "2024-01-01"
publication_types: ["paper-conference"]
publication: "Advances in Neural Information Processing Systems"
abbr: "NeurIPS"
ccf: A
featured: false
volume: "37"
doi: "10.52202/079017-0134"
url_paper: "https://proceedings.neurips.cc/paper_files/paper/2024/file/07a363fd2263091c2063998e0034999c-Paper-Conference.pdf"
url_pdf: "pubs/DiffPhyCon.pdf"
url_code: "https://github.com/AI4Science-WestlakeU/diffphycon"
abstract: >-
  Controlling the evolution of complex physical systems is a fundamental task across science and engineering.
  Classical techniques suffer from limited applicability or huge computational costs. On the other hand, recent
  deep learning and reinforcement learning-based approaches often struggle to optimize long-term control sequences under the
  constraints of system dynamics. In this work, we introduce Diffusion Physical systems Control (DiffPhyCon), a
  new class of method to address the physical systems control problem. DiffPhyCon excels by simultaneously
  minimizing both the learned generative energy function and the predefined control objectives across the entire
  trajectory and control sequence. Thus, it can explore globally and plan near-optimal control sequences. Moreover,
  we enhance DiffPhyCon with prior reweighting, enabling the discovery of control sequences that significantly deviate
  from the training distribution. We test our method on three tasks: 1D Burgers equation, 2D
  jellyfish movement control, and 2D high-dimensional smoke control, where our generated jellyfish dataset is released
  as a benchmark for complex physical system control research. Our method outperforms widely applied classical
  approaches and state-of-the-art deep learning and reinforcement learning methods. Notably, DiffPhyCon unveils an intriguing fast-close-slow-open
  pattern observed in the jellyfish, aligning with established findings in the field of fluid dynamics.
  The project website, jellyfish dataset, and code can be found at https://github.com/AI4Science-WestlakeU/diffphycon.
---
