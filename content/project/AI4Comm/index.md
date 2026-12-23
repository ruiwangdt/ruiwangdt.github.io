---
title: Over-the-air learning for cell-free massive MIMO
summary: Distributed optimization of uplink combining and downlink precoding using pilot signals.
papers: [2, 4, 9, 12]
image_alt: A quasi-neural network representation of users, access points and a central processor.
---

In a cell-free network, many access points serve the same users. I designed and simulated a distributed algorithm for uplink beamforming. Each access point uses pilots from the users and feedback from the central processor to update its receive combining weights. During data transmission, it sends one weighted sum of its antenna signals per sample over the fronthaul link to the central processor. The processor combines these values across access points to recover the users’ data.

On the downlink, we used pilot signals exchanged between access points and users to jointly optimize transmit precoders and receive combiners. Each access point updates its precoder within its own power budget without sharing channel estimates with other access points. In simulations, we tracked the average sum rate over successive iterations.
