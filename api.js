let mockStudentDb = [
    {
        id: new Date().getTime(),
        firstName: "Leslie",
        lastName: "Andrews",
        email: "leslie.andrews@example.com"
    },
    {
        id: new Date().getTime(),
        firstName: "Emma",
        lastName: "Baumgarten",
        email: "emma.baumgarten@example.com"
    }
]

export function getStudentsAPI() {
    return  mockStudentDb
}

export function addStudentAPI(newStudentData) {
    let savedStudent = {
        id: new Date().getTime(),
        firstName: newStudentData.firstName,
        lastName: newStudentData.lastName,
        email: newStudentData.email
    }

    mockStudentDb.push(savedStudent)

    return console.log(savedStudent)
}

console.log("Initial DB State: ")
console.log(getStudentsAPI())

let newStudentData = [
    {
        firstName: "Light",
        lastName: "Yagami",
        email: "light.yagami@example.com"
    }
]

console.log("Return Saved Object: ")
addStudentAPI(newStudentData[0])

console.log("Updated DB State: ")
console.log(getStudentsAPI())

