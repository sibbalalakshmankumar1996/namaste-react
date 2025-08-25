
/* 
<div id="parent">
<div id="child">
    <h1>iam a h1 tag</h1>
    <h2>iam a h2 tag</h2>
</div>
<p>this is paragraph</p>

we will add sibling elements using []

React element(object) ==> HTML(Browser understanding)
*/

const parent = React.createElement("div", 
{id:'parent'}, [React.createElement("div", {id:'child'},
[React.createElement("h1", {}, "iam a h1 tag"), React.createElement("h2", {}, "iam a h2 tag")]), React.createElement("p", {}, "this is paragraph")]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

/* const heading = React.createElement("h1", {}, "Hello World this is react element"); //reactElement takes 3 arguments
console.log(heading) // here heading is s react eleemnt(javascript object)
// React.createElement creates the object
// console.log(heading.props);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
//responisbility of render() fn is it takes object and converts to h1 tag and put it on dDOM */