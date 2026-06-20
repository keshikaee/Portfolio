---
title: "Quantum Computing Zone"
tagline: "Leading a hands-on quantum computing exhibition for 15,000+ visitors"
category: "Quantum Computing / Science Outreach"
tech: ["Qiskit", "Flutter", "ESP32", "IBM Quantum"]
timeframe: "Sep 2025 – Dec 2025"
role: "Lead / Project Coordinator"
link: "https://www.linkedin.com/posts/keshika-s-dulanjith_quantumcomputing-computerengineering-quantumphysics-ugcPost-7414975269226332160-hD-D/"
summary: ""
keyResults:
  - "Engaged and educated 15,000+ visitors, including school students and the general public"
  - "Designed a dome-like steel structure to create a dark, experiment-focused environment"
  - "Qubit Superposition"
  - "Double-Slit & Single-Slit Experiments"
  - "Bloch Sphere & Quantum Gates"
  - "Entanglement & Quantum Computing Demo"
featured: true
order: 1
---

## Hook & Introduction

The project focused on raising awareness of quantum computing concepts among the general public and school students. The team built a mini zone with 5 exhibits, each dedicated to explaining one major quantum concept, succeeding in attracting 15,000+ visitors over the 3-day Rextro exhibition at the University of Ruhuna Faculty of Engineering in December 2025.

As Project Coordinator, I oversaw the concept creation, structural design, integration of quantum software simulators, and physical hardware interfaces to turn abstract mathematics into interactive experiences.

---

## Background & Theory

To capture the imagination of the visitors and set a professional research atmosphere, we designed a dome-like steel structure to create a dark, experiment-focused environment. We targeted five core quantum mechanics and information processing concepts:

* **Qubit Superposition:** We designed an interactive bulb analogy demonstrating superposition and measurement collapse. Visitors could see how a system remains in a probabilistic state until a measurement forces it to project into a classical state $|0\rangle$ or $|1\rangle$.
* **Wave-Particle Duality:** Setting up physical double-slit and single-slit experiments to visualize wave-particle duality and quantum interference pattern formation.
* **Bloch Sphere & Quantum Gates:** A physical Bloch sphere model paired with a mobile app controlling $\alpha$ and $\beta$ state vector coefficients, letting visitors apply quantum gates (like Pauli-X, Hadamard) and watch the vector spin in real time.
* **Entanglement & Quantum Computing Demo:** Bell-state analogies, a physical IBM-style quantum computer model, and a superdense coding simulation powered by real-time Qiskit scripts running on the IBM Quantum Simulator.

---

## Design & Implementation

More detail coming soon. The system architecture integrated an ESP32 microcontroller for managing the physical Bloch sphere's mechanical servos and LEDs, communicating via Bluetooth with a Flutter mobile application, which queried Qiskit APIs for gate operations.

```python
# Conceptualizing gate rotation on the Bloch sphere via Qiskit
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

circuit = QuantumCircuit(1)
circuit.h(0) # Apply Hadamard to create superposition
state = Statevector.from_instruction(circuit)
print("State vector after H gate:", state.data)
```

---

## Challenges & Debugging

More detail coming soon. One of the main challenges was keeping the mechanical latency low when rotating the physical Bloch sphere model to match the quantum state vector computed by the simulator, especially when handles were dragged rapidly in the Flutter UI.

---

## Results & Impact

Over 15,000 visitors, ranging from school children to academic researchers, visited the mini-zone over the course of three days. The visual and tactile nature of the exhibits made otherwise intimidating mathematical topics like superposition and entanglement accessible and engaging.

---

## What I'd Improve Next

More detail coming soon. In future versions, we aim to interface the exhibits with cloud-based hardware runs rather than simulators, exposing visitors to real quantum computer coherence times and error rates.
