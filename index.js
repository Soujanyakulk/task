// 1
function reverseString(str) {
  let rev = "";
  for (let i = str.length - 1; i >= 0; i--) {
    rev = rev + str[i];
  }
  return rev;
}
console.log(reverseString("hello"));

// 2
function secondLargest(arr) {
  let first = arr[0];
  let second = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > first) {
      second = first;
      first = arr[i];
    } else if (arr[i] > second && arr[i] != first) {
      second = arr[i];
    }
  }
  return second;
}
console.log(secondLargest([10, 20, 5, 15]));

// 3
function isAnagram(str1, str2) {
  str1 = str1.split("").sort().join("");
  str2 = str2.split("").sort().join("");
  return str1 === str2;
}
console.log(isAnagram("listen", "silent"));

// 4
function debounce(func, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(func, delay);
  };
}
let print = debounce(() => console.log("Hello"), 1000);
print();
print();
print(); 

// 5
function flatten(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      result = result.concat(flatten(arr[i]));
    } else {
      result.push(arr[i]);
    }
  }
  return result;
}
console.log(flatten([1, [2, [3, 4]], 5]));

// 6
In the first statement console.log([] == false);, JavaScript uses loose equality (==), which means it will convert the data types before 
comparing. Here [] is an empty array (object). When JavaScript compares an array with a boolean, it converts the array into a primitive value. 
An empty array becomes an empty string "". So the comparison becomes "" == false.

Now JavaScript again converts both values into numbers. The empty string "" becomes 0 and false also becomes 0. So finally it 
becomes 0 == 0, which is true. That is why the output of [] == false is true.

In the second statement console.log([] === false);, JavaScript uses strict equality (===), which means it does not do any type conversion.
 Here [] is an object (array type) and false is a boolean. Since their data types are different, JavaScript directly returns false. 
 That is why the output of [] === false is false.

 ******************************************************************************

//  1
function removeDuplicates(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

// 2
A shallow copy copies only the top-level values.
If the object has nested objects, they still share the same reference.

// Example
let obj1 = { name: "A", address: { city: "Pune" } };
let shallowCopy = { ...obj1 };
shallowCopy.address.city = "Mumbai";
console.log(obj1.address.city); 
console.log(shallowCopy.address.city); 

A deep copy copies everything including nested objects, so both objects are totally independent.

// Example
let obj1 = { name: "A", address: { city: "Pune" } };
let deepCopy = JSON.parse(JSON.stringify(obj1));
deepCopy.address.city = "Mumbai";
console.log(obj1.address.city); 
console.log(deepCopy.address.city); 

// 3
Because var is one shared variable in the loop.
setTimeout runs after 1 second, and by that time the loop is finished and i became 3.
So all 3 timeouts print 3.

// 4
Array.prototype.myMap = function (callback) {
  let result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  return result;
};
// Example
let arr = [1, 2, 3];
let newArr = arr.myMap((num) => num * 2);
console.log(newArr); // [2, 4, 6]

**************************************************************************
// Section 2: React 
// 1
import React, { useState } from "react";

function Child({ count, setCount }) {
  return (
    <div>
      <h2>Child Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Parent Count: {count}</h1>
      <Child count={count} setCount={setCount} />
    </div>
  );
}

// 2
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}

export default Counter;

// 3
Syntax
useEffect(() => {
  // code
}, []);

// Real use case: fetch API data
import React, { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      {users.map((u) => (
        <p key={u.id}>{u.name}</p>
      ))}
    </div>
  );
}
export default Users;

// 4
A controlled component is a form element whose value is controlled by React state.

Example:

<input value={name} onChange={(e) => setName(e.target.value)} />

React controls the input value.

// 5
import React, { useState } from "react";

function FormExample() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default FormExample;

// 6
function handleSubmit(e) {
  e.preventDefault();

  if (name === "" || email === "" || password === "") {
    alert("All fields are required!");
    return;
  }

  if (!email.includes("@")) {
    alert("Invalid email!");
    return;
  }

  alert("Form Submitted Successfully!");
}

// 7
Lifting state up means moving state from a child component to the common parent so that multiple child components can share the 
same data.
Example: Parent holds state and passes it to Child1 and Child2.

// 8
A component re-renders when:

->state changes (useState)
->props change
->parent component re-renders
->context value change

// 9
✅ useState
updates value
causes re-render
const [count, setCount] = useState(0);

✅ useRef
updates value
does NOT re-render
const inputRef = useRef();

// 10
import React from "react";

function ListExample() {
  const fruits = ["Apple", "Banana", "Mango"];

  return (
    <div>
      <h2>Fruits List</h2>

      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListExample;

********************************************************************************
//  Section 3: Node.js + Express

// 1
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello Express Server!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

// 2
1.express.json()
2.express.urlencoded({ extended: true })
3.app.use(express.static("public"))

// 3
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.post("/submit", (req, res) => {
  const name = req.body.name;
  const email = req.body.email;

  res.send(`Name: ${name}, Email: ${email}`);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

// 4
express.json() is a middleware used to convert JSON request data into JavaScript object.

It helps to access JSON data using:req.body

Example:
app.use(express.json());
Used mainly when frontend sends JSON like:{ "name": "abc" }

// 5
Routing means creating different URLs (routes) like:

/
/about
/contact

const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/about", (req, res) => {
  res.send("About Page");
});

app.get("/contact", (req, res) => {
  res.send("Contact Page");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

**********************************************************************************
//  Section 4: MongoDB 

// 1
db.users.insertOne({
  name: "Soujanya",
  age: 21,
  email: "soujanya@gmail.com"
});

// 2
-> db.users.find();
-> db.users.find({ email: "soujanya@gmail.com" });
-> db.users.updateOne(
  { email: "soujanya@gmail.com" },
  { $set: { name: "New Name" } }
);

->db.users.deleteOne({ email: "soujanya@gmail.com" });

// 3
=> find() is used to get all matching documents from a collection. It returns a cursor (multiple records). 
Even if only one document matches, it still returns results in list form.

Example:
db.users.find({ age: 20 });

=> findOne() is used to get only the first matching document. It returns a single object/document, not a list.

Example:
db.users.findOne({ age: 20 });
