# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

In your own words, define what **inheritance** is in object-oriented programming. Then, explain what benefits it provides to developers who use it. Consider what problem it solves — what would be harder or messier without inheritance?

## Response 1
Inheritance is when one class is able to use the properties and methods of another class without having to rewrite them. It’s like the new class gets a “head start” because it already has the basic features built in. This helps developers avoid repeating the same code over and over. Without inheritance, we would have to copy the same functions into every similar class, which would make the code messy and harder to update.
---

## Prompt 2

Consider these classes:

```js
class Animal {
  eat() { return "eating"; }
}

class Dog extends Animal {
  bark() { return "woof"; }
}

class Puppy extends Dog {
  play() { return "playing"; }
}

const rex = new Puppy();
```

Explain what happens when `rex.eat()` is invoked. In your answer, describe the role of **inheritance** and the **prototype chain**.

## Response 2

When `rex.eat()` is called, JavaScript looks for the `eat` method on the `Puppy` class first. It doesn’t find it there, so it goes up the prototype chain to `Dog`, and then to `Animal`, where the method finally exists. Because of inheritance, a `Puppy` automatically gets access to all the methods from `Dog` and `Animal`. The prototype chain is what allows JavaScript to keep searching through parent classes until it finds the method to run.

--- 

## Prompt 3

Look at these classes:

```js
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }
  getDetails() {
    return `${this.name} earns $${this.salary}`;
  }
}

class Manager extends Employee {
  constructor(name, salary, department) {
    super(name, salary);      
    this.department = department;
  }
  getDetails() {
   return `${super.getDetails()} and manages the ${this.department} department`; 
   // YOUR CODE HERE - should include both the Employee details 
    // AND the department info
  }
}
```

Complete the `Manager` class by filling in the `constructor` and `getDetails` methods. Explain why you need to use `super` in each method and what would happen if you didn't use it.

## Response 3
We use super in the constructor so the Employee class can set up the name and salary properties. If we didn’t use it, the object wouldn’t be created correctly and JavaScript would give an error. We also use super.getDetails() so we don’t rewrite the same code again. Without it, we’d have to manually recreate the Employee details, which would make the code messier.


