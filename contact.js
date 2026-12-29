window.company = {
  name: 'Xen64 Technologies',
  founder: 'Tamilselvan G',
  email: 'xen64technologies@gmail.com',
  phone: '+91 99443 62854',
  location: 'Erode, Tamil Nadu 638315',
  leadership: [
    {name: 'Tamilselvan G', role: 'Founder', phone: '+91 99443 62854'},
    {name: 'Tharunkumar A', role: 'Co-Founder', phone: '+91 96297 57057'},
    {name: 'Priyadharshan V', role: 'CEO', phone: '+91 63812 33938'}
  ],
  tagline: 'Hardware & Software Project Development'
}

function showDirectory(company) {
  const tel = number => 'tel:' + number.replaceAll(' ', '')
  const officeEmail = document.getElementById('office-email')
  const officePhone = document.getElementById('office-phone')
  officeEmail.href = 'mailto:' + company.email
  officeEmail.querySelector('span').textContent = company.email
  officePhone.href = tel(company.phone)
  officePhone.querySelector('span').textContent = company.phone
  document.getElementById('office-location').textContent = company.location

  const template = document.getElementById('team-contact')
  for (const person of company.leadership) {
    const row = template.content.cloneNode(true)
    row.querySelector('h3').textContent = person.name || person.role
    row.querySelector('p').textContent = person.name ? person.role : person.title
    const link = row.querySelector('a')
    link.href = person.phone ? tel(person.phone) :
      'mailto:' + company.email + '?subject=' + encodeURIComponent('For the ' + person.role)
    link.querySelector('span').textContent = person.phone || 'Email via Xen64'
    link.querySelector('use').setAttribute('href', person.phone ? '#call' : '#mail')
    document.getElementById('team-directory').append(row)
  }
}
if (document.getElementById('contact-page')) showDirectory(window.company)
