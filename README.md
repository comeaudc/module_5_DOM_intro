# The DOM (Document Object Model)
- DOM - in browser representation of your html web application
- DOM is made up of nodes (objects and can be accessed and explord as such)
    -   Element nodes - represent html element tags
    -   Text nodes - represent text
    -   Root node - root document

- HTML - layout/structure
- CSS styling
- Javascript - logic/dynamic

## Element Node Selection
-   `element.getElementById('idValue');` - get element from DOM by ID
-   `element.getElementsByClassName('classname')` - gets element(s) by classname, ALWAYS returns a HTML Collection (array like object)
-   `element.querySelector()` - get element by ANY selector. Only returns first element to match criteria
-   `element.querySelectorAll()` - gets ALL elements by any selector, returns a NODE list, array LIKE object


## Node Collections
-   HTMLCollection - array like object of nodes, live. Cannot use regular array methods (UNLESS using class prototype syntax)
-   NodeList - array like object of nodes, static, CAN use some regular array methods


# Function Differences
- Function Declaration - BEST - Hoistable, `function sum(){}`
- Function Expression - `let sum = function(){}` - NOT hoistable
- Arrow function - `let sum = () => {}` NOT hoistable, does have 1 line implicit return

## Adding/Using Events
- `document.addEventListener()` - method called on a node, to bind an event


## Events:
- click
- mouseover
- mousedown
- mouseup
- keypress
- keydown
- keyup
- onPLay
- onPause
- onload

## Event deligation - adding an event listener to a parent element who then shares that event with all children elements/nodes


## Classes in JS
-   In JS, you use the object property `classList` to access the class of a node.
-   classList
-   `classList.add()` - add a class
-   `classList.remove()` - remove a class
-   `classList.toggle()` - toggle a class
-   `classList.contains() `- returns boolean on whether node contains that class.


## Attributes in JS
-   `.getAttribute()` - get an attribute value from a node
-   `.setAttribute()` - set an attrivute and value in a node
-   `.hasAttribute()` - returns a boolean showing whether attribute exists