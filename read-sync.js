const fs = require("fs")

console.log("Start Reading...");

try {
  const data = fs.readFileSync("./data/diary.txt", "utf-8")
  console.log("file content")
  console.log(data)
} catch{
  console.error(error.message)
}

console.log("finished")



