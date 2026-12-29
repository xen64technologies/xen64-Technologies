(() => {
  const topics = window.xenProjects
  const categoryURL = topic => 'projects.html?category=' + encodeURIComponent(topic.id)
  const number = n => String(n).padStart(2,'0')
  const arrow = '<svg aria-hidden="true"><use href="#up"/></svg>'

  // Each locally hosted sheet holds two rows of five project photos.
  function photo(topic,index) {
    const x = (index % 5 + .5) * 20
    const y = index < 5 ? 25 : 75
    const sheet = topics.indexOf(topic) + 1
    return `<div class="product-photo"><img alt="" loading="lazy" decoding="async" src="assets/products-${sheet}.webp" style="transform:translate(-${x}%,-${y}%)"></div>`
  }

  function setupRail(rail) {
    const prev = $('#category-prev')
    const next = $('#category-next')
    const count = $('#category-count')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let step = 0

    function sync() {
      const end = rail.scrollWidth - rail.clientWidth
      prev.disabled = rail.scrollLeft <= 1
      next.disabled = rail.scrollLeft >= end - 1
    }
    function measure() {
      step = rail.children[1].offsetLeft - rail.children[0].offsetLeft
      sync()
    }
    function move(direction) {
      const left = rail.scrollLeft + direction * step
      rail.scrollTo({left,behavior:reduced.matches ? 'instant' : 'smooth'})
    }
    function show(filter) {
      for (const button of $$('[data-filter]')) {
        button.setAttribute('aria-pressed',button.dataset.filter === filter)
      }
      const visible = topics.filter(topic => filter === 'All' || topic.type === filter)
      rail.replaceChildren(...visible.map(topic => {
        const tile=document.createElement('a')
        tile.href=categoryURL(topic)
        tile.className='topic'
        tile.innerHTML=`
          ${photo(topic,topic.cover)}
          <div class="topic-caption">
            <span class="card-label">${topic.type}</span>
            <h3>${topic.title}</h3>
            <span class="card-link">Explore ${topic.projects.length} projects ${arrow}</span>
          </div>`
        return tile
      }))
      count.textContent=visible.length+' categories'
      rail.scrollLeft=0
      measure()
    }
    for (const button of $$('[data-filter]')) button.onclick=()=>show(button.dataset.filter)
    prev.onclick=()=>move(-1)
    next.onclick=()=>move(1)
    rail.addEventListener('scroll',sync,{passive:true})
    rail.addEventListener('keydown',event=>{
      if(event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const direction=event.key==='ArrowRight' ? 1 : -1
      const link=event.target.closest('a')
      if(!link) return move(direction)
      const neighbor=direction===1 ? link.nextElementSibling : link.previousElementSibling
      if(neighbor) {
        neighbor.focus({preventScroll:true})
        neighbor.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
      }
    })
    show('All')
    new ResizeObserver(measure).observe(rail)
  }

  function setupCatalog() {
    const id = new URLSearchParams(location.search).get('category')
    const current = topics.find(topic => topic.id === id)
    const select = $('#category')
    const search = $('#search')
    const grid = $('#project-grid')
    for (const topic of topics) select.add(new Option(topic.title,topic.id))
    select.value = current?.id || ''
    select.onchange = () => {
      const topic = topics.find(item => item.id === select.value)
      location.href = topic ? categoryURL(topic) : 'projects.html'
    }
    if (current) {
      document.title = current.title + ' — XEN64 Technologies'
      $('#catalog-title').textContent = current.title
      $('#catalog-label').textContent = current.type + ' / Project catalog'
      search.placeholder = 'Search this category'
    }

    const cards = []
    for (const topic of current ? [current] : topics) {
      topic.projects.forEach(([title,summary],index) => {
        const card = document.createElement('article')
        card.className = 'project-card'
        card.innerHTML = `
          ${photo(topic,index)}
          <div class="card-label">${topic.type}<span>/ ${number(topics.indexOf(topic)+1)}.${number(index+1)}</span></div>
          <h2>${title}</h2>
          <p>${summary}</p>
          <button class="card-link" aria-haspopup="dialog">Apply for this project ${arrow}</button>`
        const apply = card.querySelector('button')
        apply.setAttribute('aria-label','Apply for ' + title)
        apply.onclick = () => start(topic.type, '', title)
        cards.push({card, text:[title,summary,topic.type,topic.title].join(' ').toLowerCase()})
        grid.append(card)
      })
    }
    function filter() {
      const terms = search.value.trim().toLowerCase().split(/\s+/)
      let count = 0
      for (const {card,text} of cards) {
        card.hidden = !terms.every(term => text.includes(term))
        if (!card.hidden) count++
      }
      $('#results').textContent = count ? count + (count === 1 ? ' project' : ' projects') : 'No matching projects. Try another term or change the category.'
      $('#clear').hidden = count !== 0
    }
    search.value = new URLSearchParams(location.search).get('q') || ''
    search.form.onsubmit = event => {
      event.preventDefault()
      filter()
      $('#results').scrollIntoView({block:'start'})
    }
    search.oninput = filter
    $('#clear').onclick = () => {
      search.value = ''
      filter()
      search.focus()
    }
    window.addEventListener('pageshow', () => {
      select.value = current?.id || ''
      filter()
    })
    filter()
  }
  if ($('#categories')) setupRail($('#categories'))
  if ($('#catalog-page')) setupCatalog()
})()
