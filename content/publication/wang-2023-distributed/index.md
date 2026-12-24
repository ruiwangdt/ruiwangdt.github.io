---
title: "Distributed Learning for Uplink Cell-Free Massive MIMO Networks"
paper_id: 2
authors:
  - Rui Wang
  - Weijie Dai
  - Yi Jiang
equal: 0
date: "2023-01-01"
publication_types: ["article-journal"]
publication: "IEEE Transactions on Communications"
abbr: "TCOM"
featured: true
volume: "71"
issue: "9"
pages: "5595-5606"
doi: "10.1109/TCOMM.2023.3288578"
url_paper: "https://ieeexplore.ieee.org/document/10159406"
url_pdf: "pubs/Distributed_Learning_for_Uplink.pdf"
url_code: "https://github.com/ruiwangdt/dlcb"
summary: >-
  We modeled the uplink of a cell-free network as a quasi-neural network. Drawing on backpropagation, we jointly optimized
  the users’ transmit weights and the receive combining weights at the access points and the central processor.
  We parameterized each user’s transmit weights by direction and amplitude to satisfy its power constraint.
  The access points can cooperate without explicit channel estimates. We evaluated the algorithm for both
  mean squared error minimization and sum rate maximization.
abstract: >-
  Cell-free massive multiple-input multiple-output (MIMO) can resolve the inter-cell interference issue in cellular networks through
  cooperative beamforming of the distributed access points (APs). This paper focuses on an uplink cell-free
  massive MIMO network and investigates novel methods to train the central processing unit (CPU), the
  APs, and the users in the network. To reduce the communication burden posed on the
  fronthaul, each AP applies receive beamforming to compress the vector signals into scalar ones before
  passing them to the CPU for centralized processing. By drawing analogies between an uplink cell-free
  network and a quasi-neural network and borrowing the idea of backpropagation algorithm, we propose a
  novel scheme named the distributed learning for uplink cell-free massive MIMO beamforming (DLCB), which can
  achieve the multi-AP cooperation without explicit estimation of their channel state information (CSI). The DLCB
  has low computational complexity and is applicable to various objective functions, such as the minimum
  mean squared error criterion and the maximum sum rate criterion. Extensive simulations verify that the
  proposed scheme achieves superior performance over the state-of-the-art methods.
---
