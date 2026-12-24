---
title: Distributed learning for wireless relays
summary: Distributed relay beamforming using pilot signals and error feedback.
papers: [3, 5, 6, 7, 8]
image_alt: A source and destination communicating through multiple relays in the presence of interference.
---

I modeled a network of wireless relays as a quasi-neural network and derived the gradient of the mean squared error with respect to each relay’s complex beamforming matrix. The source sends a known pilot sequence through the relays. Each destination compares its received signal with the pilot sequence and sends a beamformed error signal back to the relays. Channel reciprocity lets each relay compute its gradient locally and update its beamforming weights without explicitly estimating the channel.

As technical lead on a project with Huawei Wireless, I guided three graduate students through the design and engineering validation of a distributed relay beamforming algorithm. I also designed a 5G NR-compatible frame with separate time slots for pilots and error feedback so the relays can adjust their weights as channels change.
