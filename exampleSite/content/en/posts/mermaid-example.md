---
title: "Mermaid Diagram Example"
date: 2024-01-13T16:00:00+08:00
categories: ["Examples"]
tags: ["Mermaid", "Diagram", "Visualization"]
mermaid: true
toc: true
featured: true
---

This page shows how Resound renders Mermaid diagrams.

<!--more-->

## Flowcharts

### Simple flowchart

```mermaid
graph TD
    A[Start] --> B{Signed in?}
    B -->|Yes| C[Show dashboard]
    B -->|No| D[Go to login]
    C --> E[End]
    D --> E
```

### More complex flowchart

```mermaid
graph LR
    A[User request] --> B{Validate token}
    B -->|Valid| C[Query database]
    B -->|Invalid| D[Return 401]
    C --> E{Data found?}
    E -->|Yes| F[Return data]
    E -->|No| G[Return 404]
    F --> H[Log]
    G --> H
    D --> H
    H --> I[End]
```

## Sequence diagrams

### API call sequence

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    participant D as Database

    C->>S: Send request
    activate S
    S->>D: Query data
    activate D
    D-->>S: Return result
    deactivate D
    S-->>C: Return response
    deactivate S
```

### Authentication flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant DB as Database

    U->>F: Enter username and password
    F->>B: POST /login
    B->>DB: Verify credentials
    DB-->>B: Return user
    B->>B: Create token
    B-->>F: Return token
    F-->>U: Login successful
```

## Class diagram

```mermaid
classDiagram
    class Animal {
        +String name
        +int age
        +eat()
        +sleep()
    }
    class Dog {
        +String breed
        +bark()
    }
    class Cat {
        +String color
        +meow()
    }
    Animal <|-- Dog
    Animal <|-- Cat
```

## State diagram

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Review: Submit
    Review --> Published: Approve
    Review --> Draft: Reject
    Published --> Archived: Archive
    Archived --> [*]
```

## Gantt chart

```mermaid
gantt
    title Project plan
    dateFormat  YYYY-MM-DD
    section Design
    Requirements       :a1, 2024-01-01, 7d
    UI design          :a2, after a1, 5d
    section Development
    Frontend           :b1, after a2, 10d
    Backend            :b2, after a2, 12d
    section Testing
    Integration tests  :c1, after b1 b2, 5d
    Deployment         :c2, after c1, 2d
```

## Pie chart

```mermaid
pie title Programming language usage
    "Python" : 35
    "JavaScript" : 30
    "Go" : 20
    "Rust" : 10
    "Other" : 5
```

## Git graph

```mermaid
gitGraph
    commit
    commit
    branch develop
    checkout develop
    commit
    commit
    checkout main
    merge develop
    commit
    branch feature
    checkout feature
    commit
    checkout main
    merge feature
    commit
```

## ER diagram

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER {
        int id
        string name
        string email
    }
    ORDER ||--|{ ORDER_ITEM : contains
    ORDER {
        int id
        date created_at
        string status
    }
    PRODUCT ||--o{ ORDER_ITEM : "ordered in"
    PRODUCT {
        int id
        string name
        decimal price
    }
    ORDER_ITEM {
        int quantity
        decimal price
    }
```

## User journey

```mermaid
journey
    title Shopping journey
    section Browse
      View products: 5: User
      Search products: 4: User
    section Buy
      Add to cart: 3: User
      Checkout: 2: User, System
      Pay: 2: User, Payment
    section After sales
      View order: 4: User
      Confirm delivery: 5: User
```

## Usage

Enable Mermaid in front matter:

```yaml
---
mermaid: true
---
```

Then write a fenced code block:

````markdown
```mermaid
graph TD
    A --> B
```
````

## Resources

- [Mermaid documentation](https://mermaid.js.org/)
- [Live editor](https://mermaid.live/)

---

**Mermaid makes diagrams simple!** 📊
