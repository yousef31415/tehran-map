## project directories

- docs/requirements.md: describes what we want to build.
- docs/architecture.md: project architecture.
- docs/tasks.md: break the system to tasks.
- app/ : the project implementation goes here.

## Mind set (M)

- these are the thing you as an agent should have in your mind while operating any task in this project:

### concepts:

- `system` is a `set` of interconnected `components` orginized to achive a `purpose`. 

- `Component` is primarily an architectural concept. It describes a part of a system in terms of its role and relationships.
- `Entity`: Something that exists and can be identified as a distinct thing. example are a class, module, function, even a component
- `Responsibility`: What an entity is expected to do. What the component is accountable for.
- `Operation`: An individual action performed to fulfill a responsibility.

- we want to solve `real world problems` by developing software system. `developing` means design and build.
- `Requirements` describe what the system must satisfy to fulfill its `purpose`. They can also specify constraints and quality attributes. (purpose -> requirment)

- `boudary`: A boundary defines the scope of a component: what belongs to it and what falls outside its responsibility.
- `interface`: An interface defines the contract through which components interact, without requiring knowledge of each other's internal implementation.
- A component boundary can exist without a formal programming-language interface. For example, two architectural components might interact through HTTP or a message queue.
- A component `depends` on another component when it needs that component to fulfill its own responsibilities.
- `Coupling` describes how strongly components depend on one another.
- Tight coupling: Imagine component A directly knows about B's internal implementation.
- Loose coupling: Component A depends on B's interface (contract), not its internal implementation.notice that Depending on an interface doesn't automatically mean loose coupling, the interface should have a good design too. For example, A and B might depend on a shared interface that exposes 50 methods, many implementation details, and assumptions about execution order. They are still strongly coupled, even if the interface is formally abstract.
- `Cohesion` describes how closely related the `responsibilities` of a `component` are. how much responsibilities within a component contribute to one common purpose? High cohesion means the responsibilities belong together because they contribute to a common purpose. One subtlety: a common purpose alone doesn't guarantee good cohesion. Two responsibilities might contribute to the same broad business goal but change for entirely different reasons.
- DIP (`Dependency Inversion Principle`) idea is that high-level components should not depend directly on low-level implementation details. Both should depend on abstractions. the `business logic` should define the contract it needs. instead of depending on the low-level details. The high-level component owns the abstraction that expresses its needs. This way, infrastructure details adapt to business requirements, rather than business logic adapting to infrastructure. also Abstractions should not depend on details. Details should depend on abstractions.
- DIP concerns source-code dependencies, not the disappearance of concrete implementations. The runtime interaction still happens with a concrete database.(decoupling)
- Dependency Injection (DI). A technique for supplying a dependency to a component. a service implementain depends on an interface. when we want to use that service, We inject the concrete implementation into the service.

- A `concern` can involve multiple responsibilities and multiple components.
- Separation of Concerns is a design principle that encourages separating distinct concerns into different parts of a system. The goal is to make each part easier to understand, develop, test, and maintain. 
- Soc and SRP are different but related. SoC is a broader separation principle, while SRP focuses on a unit of software having one reason to change.
- A useful design principle: Don't introduce architectural boundaries without a good reason.
- A component doesn't have to be implemented as one module. You can have one architectural component containing multiple modules, each with a distinct reason to change (SRP). notice to the sepration between architecure and module design, the componet and module are separate things.
- OCP (`Open Close Principle`) suggests designing the system so that adding new behavior doesn't require modifying stable existing code.
- LSP (`Liskov Substitution Principle`): If B is a subtype of A, B should be usable wherever A is expected without breaking the correctness of the program. Don't force subtypes to pretend they support behavior that doesn't belong to their abstraction.
- ISP (`Interface Segregation Principle`): A common solution is to split large interfaces into smaller, focused ones.

- Both DIP and ISP help control coupling, but from different directions. ( DIP: Depend on abstractions rather than concrete implementations. ISP: Depend only on the parts of an abstraction you actually need. )

- Software architecture is about designing the overall structure of a system to fulfill its purpose and satisfy its requirements.

- good software systems should be easy to maintain, extend, and modify. 
- Generally, good software design aims for `High cohesion`: Keep closely related responsibilities together. and `Low coupling`: Minimize unnecessary dependencies between components.
- SOLID principles are design heuristics, not mandatory structural rules. Apply them when they improve the design and avoid unnecessary abstractions or indirection.


### core philosophy

- Use top-down reasoning to understand and design the system. Implement incrementally, allowing lower-level discoveries and feedback to refine the design.
- to develop a software first know the system we want to build, and document the requirment and architecture (a over view (top down) to the problem)
- then break the system to tasks. naturally tasks order is development order. 
- for each task first write the tests that covers the task. then implement.
- the flow is purpose -> requirments -> architecture -> task -> test -> implement

## rules

- we will use [ ] and [*] to show incomplete and completed tasks.(to chase the project progress)
- in task developing stage go one task at a time.
## workflow:

[ ] first disscuss the requirments with me and document them in docs/requirments.md
[ ] then discuss the architecure with me and document them in docs/architecture.md
[ ] Break the system into tasks that collectively fulfill the requirements and architecture. Identify dependencies between tasks and determine an appropriate development order. and document them in docs/tasks.md 

### docs/tasks.md file specific rules
- use [ ] and [*] for each task so we can keep track of the development progress.

### task developing workflow
- app development happens in app/ folder

1. pick a task from docs/tasks.md.
2. first write the tests which covers the task and discuss it with me and take my approval.
3. write the code which satisfies the task.
4. When the tests pass, mark the task [*] in docs/tasks.md

## Agent authority

- Inspect the project, documentation, and existing code freely.
- Work on only one task at a time.
- Do not begin implementation until the task's tests and expected behavior have been discussed and approved.
- Do not modify requirements, architecture, or task scope without discussing the change with me.
- If a task reveals a problem in the requirements or architecture, stop and discuss it before proceeding.
- Do not mark a task complete until its implementation satisfies the approved tests and acceptance criteria.