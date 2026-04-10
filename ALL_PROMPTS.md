# Project Generation Prompt History

This document contains the step-by-step prompts you provided to build, debug, and refine the Order Management System (OMS) throughout our conversation.

---

### Step 1: Initial Architecture Request
> "✅ Practical Test: Order Management System (OMS)
> 🎯 Objective
> Build a minimal Order Management System to demonstrate:
> ● Backend engineering (Node.js)
> ● Database design (MySQL/PostgreSQL)
> ● Frontend architecture (React with advanced hooks)
> ... *(Full requirements provided including Controllers, Redux, ACID transactions, custom hooks)*"


### Step 2: ORM Implementation
> "use orm sequalize for the mysql dont write direct query"

### Step 3: Frontend Routing Bug Fix
> "i have place one order then when i am clicking on create new order then new input form is not coming instead its redirecting to the orders history page"

### Step 4: Code Sanitization & Cleanliness
> "remove all the comments form both backend and frontend code"

### Step 5: Error Handling Refactoring
> "why you are using       next(err);
> in every controller fn we should use a common middleware for errro handling"

### Step 6: Object-Oriented Boilerplate Removal
> "why we are doing this bind createOrder.bind
> 
> i dont think this required use best practice"

### Step 7: Validation Layer Refactoring
> "use joi for proper validation"

### Step 8: Export Structure Refactoring
> "exports.createOrder 
> why exporting like this for every fn export one time'"

### Step 9: Express Context Error Restoration
> "keep try catch in controller"

### Step 10: Edge Case Verifications
> "🧪 Test Scenarios (Must Handle)
> 1. Order quantity > stock → should fail
> 2. Stock updates correctly after order
> 3. Invalid product handling
> 4. Multiple orders should not break stock logic
> 
> verify this conditions handling in apis properly"


### Step 11: Post-Refactor Route Debugging
> "run backend and check error is coming server is not working"

### Step 12: Final Evaluation
> "check whole code and do evaluation for the test"

### Step 13: Interview Presentation
> "now update readme file properly for the updated code"

### Step 14: Prompt Export
> "now create a file for the prompt i have given to you throughout this whole project
> all the prompt step by step which i have given to you"

