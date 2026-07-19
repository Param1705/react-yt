// for example, if i want to access a variable defined in another file,
// then i have to use import and export. it helps to transfer data from one file to another file.
// we have to make (type="module") in html file for this.

// there are two types of export:
// 1.named export- gave name and export
// 2.default export - every file is sending something forward
// const a=50
// export default a
// in default , while importing we can give name anything, because it unique

// const arr=[2,4,54,34,6]
// export default arr

// can also write
// this is named import/export
export const arr=[2,3,4,5,6]
// we have to write (import {arr} from './script.js') in app.js


// real dom vs virtual dom
// The Real DOM is the actual webpage that the browser displays.
// problem is Updating the Real DOM is slow, especially when a page has thousands of elements.
// The Virtual DOM is a lightweight JavaScript copy of the Real DOM.
// React first updates this copy instead of directly touching the browser.
// then react compares old virtual dom and new virtual dom,
// and find what changed and then it updates only those parts in real dom
// this is called reconcilliation(drifting)



// JSX- javascript xml
// combination of javascript+html
