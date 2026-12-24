---
title: "Distributed Downlink Precoding for Cell-Free Massive MIMO: A Quasi-Neural Network Approach"
paper_id: 9
authors:
  - Weijie Dai
  - Rui Wang
  - Junkai Liu
  - Yi Jiang
equal: 0
date: "2025-01-01"
publication_types: ["article-journal"]
publication: "IEEE Transactions on Communications"
abbr: "TCOM"
featured: false
volume: "73"
issue: "2"
pages: "1157-1168"
doi: "10.1109/TCOMM.2024.3443735"
url_paper: "https://ieeexplore.ieee.org/document/10636243"
url_pdf: "pubs/Distributed_Downlink_Precoding.pdf"
summary: >-
  We used downlink pilots to update the users’ receive combiners and uplink gradient feedback to update each access point’s precoder.
  We introduced slack variables so that each access point could optimize its augmented precoder on a complex unit sphere.
  Riemannian gradient descent on this sphere kept each access point within its transmit power budget. The access points did not need to
  share channel estimates over the fronthaul. In the simulations shown in Fig. 5, DQNPM achieved a higher average sum rate at convergence than
  Distributed-OTA and LMMSE.
abstract: >-
  This paper proposes a novel downlink precoding method for a cell-free massive multiple-input multiple-output (CF-mMIMO)
  network, requiring no channel state information sharing between the access points via fronthaul links. By
  drawing analogies between a CF-mMIMO network and an artificial neural network, the proposed algorithm borrows
  the idea of backpropagation to train the precoders and the combiners through over-the-air ping-pong signaling
  between the access points and user equipments. It utilizes manifolds optimization to meet the per-AP
  power constraint and is named as distributed quasi-neural network precoding on manifold (DQNPM). The DQNPM
  algorithm can accommodate a large category of objective functions for fully distributed implementation. Numerical simulations
  show that our method outperforms the state-of-the-art approaches, and is robust against pilot contamination.
---
