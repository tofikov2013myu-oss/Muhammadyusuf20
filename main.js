// uy ishi

// 1

let son = prompt("Son kiriting");

if (son > 0) {
    alert("Kiritilgan son musbat");
} else if (son < 0) {
    alert("Kiritilgan son manfiy");
} else if (son === 0) {
    alert("Kiritilgan son 0 ga teng");
} else {
    alert("Iltimo togri son kiriting");
}

// 2

let number = prompt("son yozing")

if (number % 2 === 0) {
    alert("son Juft")
} else {
    alert("son toq")
}

// 3

let login = prompt("login yozing")

if (login === "admin") {
    alert("Hush kelibsiz")
} else {"ishchi"
    alert("Xatolik")
}

let parol = prompt("parol yozing")

if (parol === "12345") {
    alert("Hush kelibsiz")
} else {
    alert("Xatolik")
}

// 4

let yosh = +prompt("yoshingizni kiriting")



if (yosh < 7) {
    alert("bog‘cha")
} else if (yosh < 18) {
    alert("maktab")
} else if (yosh < 23) {
    alert("talaba")
} else if (yosh < 24 * 10) {
    alert("ishchi")
} else {
    alert("bu yosh emas")
}

// 5

let kun = prompt("1–7 oralig‘ida raqam kiriting")

if (kun === "1") {
    alert("Dushanba")
} else if (kun === " 2") {
    alert("Seshanba")
} else if (kun === "3") {
    alert("Сhorshanba")
} else if (kun === "4") {
    alert("Payshanba")
} else if (kun === "5") {
    alert("Juma")
} else if (kun === "6") {
    alert("Shanba")
} else if (kun === "7") {
    alert("Yakshanba")
} else {
    alert("Bunday kun yo‘q")
}

// 6

let yoshi = prompt("yoshingizni kiriting")
let pasport = prompt("paspot bormi?")

if (yoshi > 18 && (pasport === "ha")) {
alert("Kirish mumkin")    
} else {
    alert("Kirish taqiqlangan")
}




