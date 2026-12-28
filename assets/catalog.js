// Categories and projects share one illustration sheet per category.
(() => {
  const topics = window.xenProjects
  const categoryURL = topic => 'projects.html?category=' + encodeURIComponent(topic.id)
  const number = n => String(n).padStart(2,'0')
  const arrow = '<svg aria-hidden="true"><use href="#up"/></svg>'

  function illustration(topic, index) {
    const x = index % 5 * 25
    const y = index < 5 ? 0 : 100
    const sheet = topics.indexOf(topic) + 1
    return `<div class="illustration" aria-hidden="true" style="background-image:url(assets/series-${sheet}.webp);background-position:${x}% ${y}%"></div>`
  }

  function setupRail(rail) {
    const stage = rail.parentElement
    const motion = $('#category-motion')
    const counter = $('#category-count')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let cards = []
    let position = 0, target = 0, frame, timer
    let visible = false, paused = reduced.matches, hovering = false
    let drag = null, suppressClick = false

    // Wrap behind the outer cards, including the five-item Software group.
    function distance(index) {
      const n = cards.length
      return ((index - position + n / 2) % n + n) % n - n / 2
    }
    function paint() {
      cards.forEach(({tile,caption,shade},index) => {
        const offset = distance(index)
        const depth = Math.abs(offset)
        const hidden = depth >= 2.5
        tile.hidden = hidden
        if (hidden) return
        // The gaps narrow toward the edges as each panel turns away.
        const x = Math.sign(offset) * (104 * depth - 9 * depth * depth)
        const angle = -Math.sign(offset) * (32 * depth - 6 * depth * depth)
        const scale = 1 - depth * .123
        tile.style.transform = `translateX(${x}%) perspective(900px) rotateY(${angle}deg) scale(${scale})`
        tile.style.setProperty('--side',Math.min(1,Math.max(0,(depth-.55)*2.3)))
        tile.style.zIndex = Math.round(100 - depth * 30)
        tile.style.opacity = Math.min(1, (2.5 - depth) * 2)
        shade.style.opacity = Math.min(.64,depth * .32)
        caption.style.opacity = Math.max(0,1 - depth * 2.2)
        caption.style.transform = `translateY(${offset * 50}px)`
      })
    }
    function updateCurrent() {
      const active = (target % cards.length + cards.length) % cards.length
      for (const [i,{tile}] of cards.entries()) {
        tile.tabIndex = i === active ? 0 : -1
        tile.classList.toggle('current',i === active)
      }
      counter.textContent = number(active + 1) + ' / ' + number(cards.length)
      if (rail.contains(document.activeElement)) cards[active].tile.focus({preventScroll:true})
    }
    function schedule() {
      clearTimeout(timer)
      if (!paused && visible && !hovering && !document.hidden && !drag && !$('dialog[open]')) {
        timer = setTimeout(() => go(target + 1), 5000)
      }
    }
    function setPaused(value) {
      paused = value
      motion.hidden = reduced.matches
      motion.setAttribute('aria-label',paused ? 'Start category rotation' : 'Pause category rotation')
      motion.querySelector('path').setAttribute('d',paused ? 'M6 4L19 12L6 20Z' : 'M8 5v14M16 5v14')
      schedule()
    }
    function go(index) {
      cancelAnimationFrame(frame)
      const start = position
      const time = performance.now()
      target = index
      const duration = reduced.matches ? 0 : 760
      function animate(now) {
        const t = duration ? Math.min(1, (now - time) / duration) : 1
        const eased = t < .5 ? 2*t*t : 1 - 2*(1-t)**2
        position = start + (target - start) * eased
        paint()
        if (t < 1) frame = requestAnimationFrame(animate)
        else {
          updateCurrent()
          schedule()
        }
      }
      clearTimeout(timer)
      animate(time)
    }
    function move(step) {
      setPaused(true)
      go(target + step)
    }
    function show(filter) {
      cancelAnimationFrame(frame)
      for (const button of $$('[data-filter]')) {
        button.setAttribute('aria-pressed',button.dataset.filter === filter)
      }
      position = target = 0
      cards = []
      rail.replaceChildren()
      for (const topic of topics) {
        if (filter !== 'All' && topic.type !== filter) continue
        const tile = document.createElement('a')
        tile.className = 'topic'
        tile.href = categoryURL(topic)
        tile.draggable = false
        tile.setAttribute('aria-label',topic.title + ' — ' + topic.projects.length + ' projects')
        tile.innerHTML = `
          <div class="topic-face">
            <div class="card-label">${topic.type}<span>/ ${number(topics.indexOf(topic)+1)}</span></div>
            ${illustration(topic,topic.cover)}
            <span class="topic-name">${topic.title}</span>
            <div class="topic-shade"></div>
          </div>
          <div class="topic-caption">
            <h3>${topic.title}</h3>
            <span>Explore ${topic.projects.length} projects ${arrow}</span>
          </div>`
        rail.append(tile)
        cards.push({tile, caption:tile.querySelector('.topic-caption'), shade:tile.querySelector('.topic-shade')})
      }
      paint()
      updateCurrent()
      schedule()
    }
    for (const button of $$('[data-filter]')) button.onclick = () => show(button.dataset.filter)
    $('#category-prev').onclick = () => move(-1)
    $('#category-next').onclick = () => move(1)
    motion.onclick = () => setPaused(!paused)
    stage.onkeydown = event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      move(event.key === 'ArrowRight' ? 1 : -1)
    }
    stage.onfocusin = () => setPaused(true)
    stage.onpointerenter = event => {
      hovering = event.pointerType === 'mouse'
      schedule()
    }
    stage.onpointerleave = () => {
      hovering = false
      schedule()
    }
    // Keep native vertical scrolling and link clicks until a horizontal drag wins.
    rail.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0) return
      suppressClick = false
      drag = {id:event.pointerId, x:event.clientX, y:event.clientY, moving:false}
      clearTimeout(timer)
    }
    rail.onpointermove = event => {
      if (drag?.id !== event.pointerId) return
      const dx = event.clientX - drag.x
      if (!drag.moving) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(event.clientY - drag.y)) return
        rail.setPointerCapture(event.pointerId)
        drag.moving = true
        drag.from = position
        drag.step = rail.querySelector('.topic:not([hidden])').offsetWidth
        cancelAnimationFrame(frame)
        setPaused(true)
        suppressClick = true
      }
      if (!reduced.matches) {
        position = drag.from - dx / drag.step
        paint()
      }
    }
    function release(event) {
      if (drag?.id !== event.pointerId) return
      const {x,moving,from,step} = drag
      drag = null
      if (!moving) return schedule()
      const delta = (x - event.clientX) / step
      const advance = Math.abs(delta) > .16 ? Math.sign(delta) * Math.max(1,Math.round(Math.abs(delta))) : 0
      go(event.type === 'pointercancel' ? Math.round(position) : Math.round(from) + advance)
    }
    window.addEventListener('pointerup',release)
    window.addEventListener('pointercancel',release)
    rail.onclick = event => {
      if (suppressClick && event.detail) event.preventDefault()
      suppressClick = false
    }
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5
      schedule()
    },{threshold:.5}).observe(stage)
    document.addEventListener('visibilitychange',schedule)
    for (const dialog of $$('dialog')) dialog.addEventListener('toggle',schedule)
    reduced.addEventListener('change',() => {
      setPaused(true)
      go(target)
    })
    setPaused(paused)
    show('All')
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
          <div class="card-label">${topic.type}<span>/ ${number(topics.indexOf(topic)+1)}.${number(index+1)}</span></div>
          ${illustration(topic,index)}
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
