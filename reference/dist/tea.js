const find = selector => document.querySelector(selector)
const ordinal = number => String(number).padStart(2,'0')
const price = amount => '¥ '+amount
const invalid = 'x 请输入 1 至 7 的整数'

function validate(data) {
  if (!data || !Object.hasOwn(data,'x')) throw Error('x 缺少')
  if (!Number.isInteger(data.x) || data.x < 1 || data.x > 7) throw Error(invalid)
  if (!Array.isArray(data.teas) || data.teas.length !== 7) throw Error('teas 必须为 7 个')
  data.teas.forEach((tea,index)=>{
    const path = 'teas['+index+'].'
    for (const [key,limit] of Object.entries({name:10,type:3,origin:8,note:20})) {
      const value = tea?.[key]
      if (typeof value !== 'string' || !value.trim() || [...value].length > limit)
        throw Error(path+key+' 不能为空，最多 '+limit+' 个字符')
    }
    if (!Number.isInteger(tea.yuan) || tea.yuan < 1 || tea.yuan > 99)
      throw Error(path+'yuan 请输入 1 至 99 的整数')
  })
  return data
}

async function loadCase(){
  let data
  try {
    const response = await fetch('./case.json',{cache:'no-store'})
    if(!response.ok) throw Error()
    data = await response.json()
  } catch { throw Error('case.json 无法读取') }
  return validate(data)
}

function start({teas,x:initial}) {
  const field = find('#x')
  const output = find('#y')
  const basket = find('#basket')
  const dialog = find('dialog')
  const add = find('#add')
  const quantities = new Array(teas.length).fill(0)
  let current, feedbackTimer

  const rows = teas.map((tea,index)=>{
    const row = find('#entry').content.firstElementChild.cloneNode(true)
    row.querySelector('.no').textContent = ordinal(index+1)
    row.querySelector('.tea').textContent = tea.name
    row.querySelector('.type').textContent = tea.type
    const button = row.querySelector('.tag')
    button.querySelector('span').textContent = price(tea.yuan)
    button.setAttribute('aria-label',tea.name+' '+price(tea.yuan))
    button.addEventListener('click',()=>select(index+1))
    find('#list').append(row)
    return row
  })

  function clearFeedback() {
    clearTimeout(feedbackTimer)
    add.classList.remove('added')
    add.querySelector('span').textContent = '加入茶篮'
  }

  function error(message='') {
    field.setAttribute('aria-invalid', String(Boolean(message)))
    find('#error').textContent = message
  }

  // Commit every visible part of a valid selection in one synchronous turn.
  function select(x) {
    clearFeedback()
    error()
    current = x
    const tea = teas[x-1]
    field.value = x
    rows.forEach((row,i)=>{
      row.classList.toggle('chosen', i === x-1)
      row.querySelector('.tag').setAttribute('aria-pressed', String(i === x-1))
    })
    find('#selected').textContent = '已选 / '+ordinal(x)
    find('#name').textContent = tea.name
    find('#name').classList.toggle('long',[...tea.name].length > 7)
    find('#price').textContent = price(tea.yuan)
    find('#origin').textContent = tea.origin
    find('#note').textContent = tea.note
    const center = 84+(x-1)*56
    output.dataset.raw = String(center)
    output.value = String(Math.round(center))
  }

  find('#position').addEventListener('submit',event=>{
    event.preventDefault()
    const draft = field.value.trim()
    if(!draft) return error('x 不能为空')
    if(!/^\d+$/.test(draft)||Number(draft)<1||Number(draft)>7) return error(invalid)
    select(Number(draft))
  })
  field.addEventListener('input',()=>error())
  find('#reset').addEventListener('click',()=>{
    quantities.fill(0)
    find('#count').textContent = '0'
    find('#items').replaceChildren()
    find('#total').textContent = ''
    select(initial)
  })
  add.addEventListener('click',()=>{
    clearFeedback()
    quantities[current-1]++
    find('#count').textContent = quantities.reduce((a,b)=>a+b,0)
    add.classList.add('added')
    add.querySelector('span').textContent = '已加入'
    feedbackTimer = setTimeout(clearFeedback,1200)
  })
  basket.addEventListener('click',()=>{
    const items = find('#items')
    items.replaceChildren()
    let amount = 0
    teas.forEach(({name,yuan},i)=>{
      const count = quantities[i]
      if (!count) return
      const item = document.createElement('li')
      item.textContent = name+'  '+count+' 壶'
      items.append(item)
      amount += count*yuan
    })
    find('#total').textContent = amount ? '合计 '+price(amount) : '茶篮为空'
    dialog.showModal()
  })
  select(initial)
  basket.disabled = false
  find('#experience').hidden = false
}

loadCase().then(start).catch(reason=>{
  find('#fatal').textContent = '加载失败  '+reason.message
  find('#fatal').hidden = false
})
