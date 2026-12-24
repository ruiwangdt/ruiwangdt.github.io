---
title: Over-the-air learning for cell-free massive MIMO
summary: Distributed optimization of uplink combining and downlink precoding using pilot signals.
papers: [2, 4, 9, 12]
image_alt: A quasi-neural network representation of users, access points and a central processor.
---

In a cell-free network, many access points serve the same users. I designed and simulated a distributed algorithm for uplink beamforming. Each access point uses pilots from the users and feedback from the central processor to update its receive combining weights. In the single-output design, each access point combines its antenna signals into one complex value per sample, reducing fronthaul traffic during data transmission. The central processor combines these values across access points to recover the users’ data.

In DQNPM, we used downlink pilots to update the users’ receive combiners. Each access point used uplink gradient feedback and manifold optimization to update its precoder within its own transmit power budget. The access points did not need to share channel estimates. In the simulations shown in Fig. 5 of our 2025 TCOM paper, DQNPM achieved a higher average sum rate at convergence than Distributed-OTA and LMMSE.
