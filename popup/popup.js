const banglistEl = document.getElementById('bang-list')
const supportedEnginesEl = document.getElementById('supported-engines')

if (typeof supportedEngines !== 'undefined') {
  supportedEnginesEl.textContent = supportedEngines.join(', ')
} else {
  supportedEnginesEl.textContent = 'Error loading configuration.'
  supportedEnginesEl.style.color = 'red'
}

if (typeof bangs !== 'undefined') {
  bangs.forEach(bang => {
    const div = document.createElement('div')
    div.className = 'bang-item'
    div.title = bang.url // hover shows the url
    
    const triggerSpan = document.createElement('span')
    triggerSpan.className = 'trigger'
    triggerSpan.textContent = bang.trigger
    div.appendChild(triggerSpan)

    if (bang.name) {
      const nameSpan = document.createElement('span')
      nameSpan.className = 'name'
      nameSpan.textContent = bang.name
      div.appendChild(nameSpan)
    }
    
    banglistEl.appendChild(div)
  })
} else {
  banglistEl.textContent = 'Error loading configuration.'
  banglistEl.style.color = 'red'
}
