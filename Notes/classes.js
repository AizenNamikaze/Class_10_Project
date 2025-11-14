// -------------------------------
// 🔹 GENERAL KNOWLEDGE QUESTIONS
// -------------------------------

// 1) What does OOP stand for, and why do we use it?
//object-oriented programming, to organize code into reusable and modular structures called objects and classes.

// 2) What is an object in JavaScript?
//An object is a collection of related data and functionality, consisting of properties (data) and methods (functions) that operate on that data.

// 3) What are properties and methods? Give an example of each. 
//properties are charactionteristics or attributes of an object, while methods are functions that perform actions on the object's data.
//Example of property: name, age
//Example of method: introduce(), makeSound()


// 4) What is a class, and how is it different from an object?
//A class is a blueprint for creating objects, defining their properties and methods. An object is an instance of a class, created based on the class definition.

// 5) What is a constructor, and when is it automatically called?
//A constructor is a special method in a class that is called when a new instance (object) of the class is created. It initializes the object's properties.

// 6) What keyword do we use to create a new instance (object) of a class?
//The "new" keyword is used to create a new instance of a class.

// 7) What does the "this" keyword refer to inside a class?
//The "this" keyword refers to the current instance of the class, allowing access to its properties and methods.

// 8) What does "extends" mean when defining a class?
//"extends" is used to create a subclass that inherits properties and methods from a parent class, allowing for code reuse and hierarchical relationships.

// 9) What is the purpose of the "super()" keyword inside a subclass?
//The "super()" keyword is used to call the constructor of the parent class, allowing the subclass to inherit and initialize properties defined in the parent class.

// 10) Name and briefly describe the 4 pillars of OOP.
//Encapsulation: protecting data by restricting direct access to an object's properties and hiding internal details.
//Abstraction: hides complexity by exposing a simple interface.
//Inheritance: allows a class to inherit properties and methods from another class allowing code reuse.
//Polymorphism: allows methods to do different things based on the object it is acting upon, even if they share the same name.



// -------------------------------
// 🔹 FILL-IN-THE-BLANK 
// -------------------------------

// 1) Complete the class below so it correctly defines a Person with a name and age, 
// and a method introduce() that logs “Hi, my name is <name> and I am <age> years old.”

/*
class ________ {
    constructor(______, ______) {
        this.______ = ______;
        this.______ = ______;
    }

    introduce() {
        console.log(`Hi, my name is ${______} and I am ${______} years old.`);
    }
}

const person1 = new ________("Martin", 33);
person1.introduce();
*/
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    introduce() {
        console.log(`Hi, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

const person1 = new Person("jack", 44)
person1.introduce();


// 2) Complete the following class definition for Animal.  
// It should have a constructor with species and sound parameters,
// and a makeSound() method that logs “<species> says <sound>!”

/*
class ________ {
    constructor(______, ______) {
        this.______ = ______;
        this.______ = ______;
    }

    makeSound() {
        console.log(`${this.______} says ${this.______}!`);
    }
}

const cat = new ________("Cat", "Meow");
cat.makeSound();
*/
class Animal {
    constructor(species,sound) {
        this.species = species;
        this.sound = sound;
    }
    makeSound() {
        console.log(`${this.species} says ${this.sound}!`);
    }
}
const cat = new Animal("cat","meow");
cat.makeSound();



// -------------------------------
// 🔹 CODING EXERCISES
// -------------------------------

// 3) Add a method haveBirthday() to Person that increases the age by 1 and logs a message showing the new age.
class Person {
    constructor(name, age) {
        this.name = name;
        this.age= age;
    }
    introduce() {
        console.log(`hi, my name is ${this.name} and I am ${this.age} years old.` );
    }
    haveBirthday() {
        this.age++;
        console.log(`${this.name} is now ${this.age} years old!`);
    }
}
const person2 = new Person("james", 66);
person2.introduce();
person2.haveBirthday();

// 4) Create a subclass called "Dog" that extends Animal. 
// Add a constructor that uses super() and includes a breed property.
// Add a fetch() method that logs "The <breed> is fetching the ball!"
class Dog extends Animal {
    constructor(species, breed, sound) {
        super(species, sound);
        this.breed = breed;
    }
    fetch() {
        console.log(`The ${this.breed} is fetching the ball!`);
    }
}
const myDog = new Dog("Dog", "Great Dane");
myDog.fetch();

// 5) Create a class "Rectangle" with private properties #width and #height. 
// Add a method getArea() that returns the area (width * height).
class Rectangle {
    #width;
    #height;

    constructor( width, height) {
        this.#width = width;
        this.#height = height;
    }
    getArea(){
        return this.#width * this.#height;
    }

    get width(){
        return this.#width;
    }

    set width(value) {
        if (value > 0) this.#width = value;
    }

    get height() {
        return this.#height;
    }

    set height(value) {
        if (value > 0) this.#height = value;
    }
}

const rect = new Rectangle(5,10);
console.log(rect.width); //5
rect.width = 8;
console.log(rect.getArea()); //80

// 6) Add getters and setters for #width and #height to allow controlled access and updates.

// 7) Create a base class "Vehicle" with make and model, and methods start() and stop().

// 8) Create a subclass "Truck" that extends Vehicle and adds a property cargoWeight. 
// Add a loadCargo(weight) method that increases cargoWeight and logs a message.
// Override the start() method to include a custom message.

// 9) Create a class "Account" with a private property #balance, a constructor for owner and balance, 
// and methods deposit(amount), withdraw(amount), and getBalance().

// 10) Create subclasses "SavingsAccount" (adds interestRate + addInterest method) 
// and "BusinessAccount" (adds overdraftLimit + overridden withdraw method).

// 11) Create instances of both account types and test their methods. 
// Demonstrate encapsulation by trying to access #balance directly (should error).

// 12) BONUS: Create a Shape class, then extend it with Circle and Square, 
// each with their own getArea() formula.

// 13) BONUS: Create a Bank class that holds multiple Account objects and calculates totalBalances().
