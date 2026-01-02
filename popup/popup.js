const banglistEl = document.getElementById('bang-list')
const supportedEnginesEl = document.getElementById('supported-engines')

if (typeof supportedEngines !== 'undefined') {
  supportedEnginesEl.textContent = supportedEngines.join(', ')
} else {
  supportedEnginesEl.innerHTML = '<span style="color:red">Error loading configuration.</span>'
}

if (typeof bangs !== 'undefined') {
  bangs.forEach(bang => {
    const div = document.createElement('div')
    div.className = 'bang-item'
    div.title = bang.url // hover shows the url
    
    const nameHtml = bang.name ? `<span class="name">${bang.name}</span>` : ''
    
    div.innerHTML = `
      <span class="trigger">${bang.trigger}</span>
      ${nameHtml}
    `
    banglistEl.appendChild(div)
  })
} else {
  banglistEl.innerHTML = '<div style="color:red">Error loading configuration.</div>'
}
