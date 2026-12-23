---
title: Over-the-air learning for cell-free massive MIMO
summary: Training access points to cooperate through over-the-air pilot signals.
papers: [2, 4, 9, 12]
image_alt: A quasi-neural network representation of users, access points and a central processor.
---

In a cell-free network, many access points serve the same users. The links between those access points and a central processor are called the fronthaul. We developed an uplink training method that reduces the traffic on those links during data transmission. Each access point learns to combine its antenna signals into one value per sample. The central processor then combines the values from different access points to recover the users’ data.

For the downlink, we trained access points and user devices by exchanging pilot signals over the air. Each access point updates its precoder within its own power budget, without sharing channel estimates with other access points. In simulations, we tracked the average sum rate over successive training iterations.

I designed and simulated the uplink training algorithm. For the downlink study, I analyzed convergence and supervised the first author’s work on algorithm design and simulation.
