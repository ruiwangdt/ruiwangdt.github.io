---
title: Over-the-air learning for cell-free massive MIMO
summary: How can access points learn to cooperate while keeping training data local?
papers: [2, 4, 9, 12]
image_alt: A quasi-neural network representation of users, access points and a central processor.
---

In a cell-free network, many access points serve the same users. Forwarding detailed channel estimates to a central processor can put a heavy load on the fronthaul. I extended over-the-air learning to train uplink receivers at the access points. The diagram shows how the wireless links and local processing steps form a quasi-neural network.

Our team also developed a downlink precoding method that respects the power limit at each access point. I proved convergence and supervised the first author in designing and simulating the algorithm.
