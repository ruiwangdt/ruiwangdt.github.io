---
title: Distributed learning for wireless relays
summary: Distributed relay beamforming using pilot signals and error feedback.
papers: [3, 5, 6, 7, 8]
image_alt: A source and destination communicating through multiple relays in the presence of interference.
---

I modeled a network of wireless relays as a quasi-neural network. The source sends known pilot signals through the relays. The destinations compare the received signals with the pilots and send error information back through the network. When the channel is reciprocal, each relay can use the returning signals to update its beamforming weights without explicitly estimating the channel.

In a project with Huawei Wireless, I led three graduate students in designing and testing a distributed relay beamforming algorithm. I also designed a 5G NR-compatible frame with separate time slots for pilots and error feedback so the relays can adjust their weights as channels change.
