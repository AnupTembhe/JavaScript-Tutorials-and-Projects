// Check all Events
// what is happening in JS - it will be Event

function click(){
    console.log('Button was clicked')
    }
window.onload = function(){
    console.log('Document was loaded ')
}

// Events in JavaScript

// 1. Click Event
firstContainer.addEventListener('click', function(){
    console.log('Clicked on Container')
})

// 2. Mouse Over Event
firstContainer.addEventListener('mouseover', function(){
    console.log('Mouse in Container')
})

// 3. Mouse Out Event
firstContainer.addEventListener('mouseout', function(){
    console.log('Mouse out Container')
})

// 4. Mouse UP

firstContainer.addEventListener('mouseout', function(){
    console.log('Mouse UP when clicked on  Container')
})

// 5. MOuse DOWN
firstContainer.addEventListener('mouseout', function(){
    console.log('Mouse Down when clicked on   Container')
})