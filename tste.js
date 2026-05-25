const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZF91c3VhcmlvIjo3LCJlbWFpbCI6ImVpdGFAZW1haWwuY29tIiwiaWF0IjoxNzc4NjAyNzY4fQ.gtQaGFbeWQyvhLEJX-3Ns6ybgGEgm48lj0r7sJxaPmw' //ch

const asas = await fetch('http://localhost:3000/usuarios', {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    Authorization: `Bearer ${token}` //ch

})

const oia = await asas.json()

console.log(oia);
