const emailRaw = prompt("შეიყვანე ელფოსტა:");
let email = emailRaw.trim().toLowerCase()
let atIndex = email.indexOf('@');
let login = email.slice(0, atIndex);
let domain = email.slice(atIndex + 1);
let isGmail = domain.includes('gmail');
let hiddenEmail = `${login[0]}***@${domain}`

console.log(`email: ${email}`);
console.log(`atIndex: ${atIndex}`);
console.log(`login: ${login}`);
console.log(`domain: ${domain}`);
console.log(`isGmail: ${isGmail}`);
console.log(`hiddenEmail: ${hiddenEmail}`);
alert(`მადლობა! სიახლეებს გამოგიგზავნით მისამართზე ${hiddenEmail}`);

