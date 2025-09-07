const student1 = {
    name: "Anna",
    lastname: "Karapetyan",
    age: 19,
    mails: ["anna.k@example.com", "a.karapetyan@uni.am"],
    city: "Yerevan"
};
  
  const student2 = {
    name: "David",
    lastname: "Sahakyan",
    age: 21,
    mails: ["david.sahakyan98@mail.com"],
    city: "Gyumri"
};
const student3 = {
    name: "Lia",
    lastname: "Galstyan",
    age: 24,
    mails: ["Lia.g@example.com", "l.galstyan@uni.am"],
    city: "Yerevan"
};
  
  const student4 = {
    name: "Vahe",
    lastname: "Vanesyan",
    age: 25,
    mails: ["vahe.vanesyan21@mail.com"],
    city: "Ijeavan"
}; 
  const students = [student1, student2, student3, student4];
  
  const tbody = document.getElementById("tb");
  
  students.forEach(s => {
    const row = document.createElement("tr");
  
    row.innerHTML = `
      <td>${s.name}</td>
      <td>${s.lastname}</td>
      <td>${s.age}</td>
      <td>${s.mails.join(", ")}</td>
      <td>${s.city}</td>
    `;
  
    tbody.appendChild(row);
});



const btn = document.getElementById("mood");

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    btn.textContent = "☀️ Light Mode";
  } else {
    btn.textContent = "🌙 Dark Mode";
  }
});
