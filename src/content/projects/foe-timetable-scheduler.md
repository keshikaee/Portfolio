---
title: "Faculty Timetable Scheduling System"
tagline: "AI/optimization-based timetable scheduler for the Faculty of Engineering"
category: "Software Engineering / Optimization"
tech: ["Spring Boot", "Angular", "MySQL", "Python", "OR-Tools"]
timeframe: "Semester 5–6 (Ongoing)"
role: "Team Lead & Algorithm Designer"
link: ""
summary: "Led a 4-person team building an AI and optimization-based timetable scheduling system for the Faculty of Engineering, University of Ruhuna, with Dr. Prabhath as the academic client. Formulated the scheduling problem as a constraint satisfaction / integer linear programming problem and implemented the solver using Google OR-Tools."
keyResults:
  - "Formulated the timetable scheduling problem as an ILP/CSP model with a binary decision variable, 9 hard constraints, and 5 soft constraints forming the optimization objective, grounded in real faculty timetable data"
  - "Structured the system across 6 development sprints with a clean modular repo layout (/backend, /frontend, /database, /algorithm, /docs)"
  - "Resolved a team Git workflow issue by establishing branch protection rules after a direct-to-main commit incident"
featured: true
order: 2
---

## Hook & Introduction

As team lead, I took on the challenge of automating a process that was previously done manually — building a system to generate conflict-free, optimized timetables for the Faculty of Engineering, University of Ruhuna. Working under the guidance of Dr. Prabhath as our academic client, our team set out to construct a robust, scalable system to replace days of manual planning with minutes of mathematical execution.

---

## Background & Theory

The scheduling problem was modeled as a **Constraint Satisfaction Problem (CSP)** / **Integer Linear Program (ILP)**. We defined a binary decision variable:

$$x_{c, t, r, i} \in \{0, 1\}$$

representing whether a given course session $c$ is assigned to a particular time slot $t$, room $r$, and instructor $i$. 

We specified **9 hard constraints** that must never be violated, including:
1. No instructor double-bookings (an instructor cannot teach two sessions at the same time).
2. No room double-bookings (a room cannot host two classes simultaneously).
3. Student batch availability (a student cohort cannot attend two sessions concurrently).
4. Room capacity constraints (the room must fit the enrolled student size).
5. Fixed lab durations and consecutive slots.

We also defined **5 soft constraints** combined into a weighted objective function to optimize:
1. Minimizing gaps in student daily schedules (avoiding long idle hours).
2. Balancing daily course load (no single day is overloaded).
3. Preferred teaching slots for instructors.
4. Consecutive lectures for the same course.
5. Minimizing room changes for consecutive classes of the same student cohort.

---

## Design & Implementation

Before jumping into code, I walked through the constraint formulations manually with my team using a backtracking exercise on a miniature grid. This visual grounding was crucial before translating the mathematical model into code using Google OR-Tools' **CP-SAT solver** in Python.

The system architecture separates the optimization engine from the rest of the application:
- **Frontend:** Angular dashboard for administrators to view, edit, and trigger schedule generation.
- **Backend:** Spring Boot API that orchestrates the data flow, manages metadata, and triggers the solver.
- **Optimization Engine:** A Python microservice that consumes the database snapshot, invokes Google OR-Tools, and returns the optimized schedule.
- **Database:** MySQL for persistent storage of schedules, constraints, rooms, and courses.

The repository was organized into clear modules:
* `/backend` (Spring Boot API)
* `/frontend` (Angular application)
* `/database` (Migration scripts and schemas)
* `/algorithm` (Python OR-Tools optimization logic)
* `/docs` (Technical documentation and API schemas)

Early in the project, we encountered a direct-to-main commit conflict that disrupted the build. I resolved this by establishing branch protection rules and a clean PR review workflow, setting up a Git branching strategy that allowed our 4-person team to commit concurrently without code overlap.

---

## Challenges & Debugging

Coordinating a 4-person team across backend, frontend, and algorithm work while ensuring the constraint model accurately captured real faculty scheduling rules (drawn from real batch timetable data) required multiple rounds of constraint refinement. Grounding our data schemas on historical scheduling files revealed edge cases where multiple batches merged for elective courses, prompting updates to the decision variables.

---

## Results & Impact

More detail and final results coming soon. Currently, the core solver engine compiles successfully, and we have completed the integration between the Spring Boot backend and the Python optimization service.

---

## What I'd Improve Next

Complete remaining sprints and validate the optimizer against a full semester's real scheduling data. In the future, we hope to explore genetic algorithms as an alternative solver to compare solve-times and output quality for larger-scale constraints.
