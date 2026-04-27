// document.getElementById("count-el").innerText = 5

// let firstBatch = 5

// let count= firstBatch

// console.log(count)


// let myAge = 21

// let humanDogRatio = 7

// let myDogAge = myAge * humanDogRatio

// console.log(myDogAge)

// function increment() {
//     console.log("The button was clicked")
// }


// function countdown(){
//     console.log(42)
// }
// countdown()

// let lap1=34
// let lap2=33
// let lap3=36

// function logLapTime(){
//     let totalTime = lap1 + lap2 + lap3
//     console.log(totalTime)
// }
// logLapTime()

// let lapsCompleted = 0

// function incrementLap() {
//     lapsCompleted += 1
// }
// incrementLap()
// incrementLap()
// incrementLap()
// console.log(lapsCompleted)

let count=0;
let countEl = document.getElementById("count-el")
console.log(countEl)

function increment() {
    count += 1
    countEl.innerText = count

}
let saveEl = document.getElementById("save-el")

function save() {

    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0

    console.log(count)
}
save()




// let username = "per"
// console.log(username)

// let message = "You have three new notifications"
// console.log(message + ", " + username + "!")

// let messageToUser = message + ", " + username + "!"
// console.log(messageToUser)

// let name = "Devang Shah"
// let greeting = "Hi, my name is "
// let myGreeting = greeting + name
// console.log(myGreeting)

// let points = 4
// let bonusPoints = "10"
// let totalPoints = points + bonusPoints
// console.log(totalPoints)

// let wish= "I'd love to see the show \"Marvel's Agents of S.H.I.E.L.D.\""
// console.log(wish)

// let welcomeEl = document.getElementById("welcome-el")
// let name = "Devang"
// let greeting = "Welcome back, "
// welcomeEl.innerText = greeting + name
// welcomeEl.innerText += " 👋"

// let firstName = "Devang"
// let lastName = "Shah"
// let fullName = firstName + " " + lastName
// console.log(fullName)

// let name = "Devang"
// let greeting = "Hi, my name is "

// function greet() {
//     console.log(greeting + name)
// }
// greet()

// let myPoints = 3

// function add3Points() {
//     myPoints += 3
// }
// function remove1Point() {
//     myPoints -= 1
// }
// add3Points()
// add3Points()
// add3Points()
// remove1Point()
// remove1Point()
// console.log(myPoints)

// console.log("2" + 2)
// console.log(11 + 7)
// console.log(6 + "5")
// console.log("My points: " + 5 + 9)
// console.log(2 + 2)
// console.log("11" + "14")


