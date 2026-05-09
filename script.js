let cart = []
let total = 0
let countdownInterval = null

// Кнопка "Купить сейчас" для растения месяца
document.getElementById("buyBtn").addEventListener("click", function() {
  addToCart("Агава голубая", 3800)
})

// БАГ ИСПРАВЛЕН: добавлена точка перед классом — ".add-btn" вместо "add-btn"
document.querySelectorAll(".add-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    const name = this.dataset.name
    const price = parseInt(this.dataset.price)
    addToCart(name, price)
    // Скрываем сообщение об успехе если оно висит (БАГ #3 исправлен)
    document.getElementById("successMsg").style.display = "none"
    this.textContent = "✓ Добавлено"
    this.classList.add("added")
    const self = this
    setTimeout(function() {
      self.textContent = "В корзину"
      self.classList.remove("added")
    }, 1500)
  })
})

function addToCart(name, price) {
  cart.push({ name, price })
  total += price
  renderCart()
}

function renderCart() {
  const cartItems = document.getElementById("cartItems")
  const cartEmpty = document.getElementById("cartEmpty")
  const cartFooter = document.getElementById("cartFooter")

  if (cart.length === 0) {
    cartEmpty.style.display = "block"
    cartFooter.style.display = "none"
    cartItems.innerHTML = ""
    return
  }

  cartEmpty.style.display = "none"
  cartFooter.style.display = "flex"

  cartItems.innerHTML = cart.map(function(item) {
    return "<div class='cart-item'><span>" + item.name + "</span><span>₽" + item.price.toLocaleString("ru-RU") + "</span></div>"
  }).join("")

  document.getElementById("totalPrice").textContent = "₽" + total.toLocaleString("ru-RU")
}

// --- Countdown timer ---
function startCountdown() {
  const target = new Date()
  target.setDate(target.getDate() + 1)
  target.setHours(target.getHours() + 12)

  if (countdownInterval) clearInterval(countdownInterval)

  function tick() {
    const now = new Date()
    const diff = target - now

    if (diff <= 0) {
      clearInterval(countdownInterval)
      document.getElementById("countdownTimer").textContent = "Вечеринка уже идёт! 🌵"
      return
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((diff % (1000 * 60)) / 1000)

    document.getElementById("cdDays").textContent = String(days).padStart(2, "0")
    document.getElementById("cdHours").textContent = String(hours).padStart(2, "0")
    document.getElementById("cdMinutes").textContent = String(minutes).padStart(2, "0")
    document.getElementById("cdSeconds").textContent = String(seconds).padStart(2, "0")
  }

  tick()
  countdownInterval = setInterval(tick, 1000)
}

document.getElementById("checkoutBtn").addEventListener("click", function() {
  document.getElementById("cartFooter").style.display = "none"
  document.getElementById("cartItems").innerHTML = ""
  document.getElementById("cartEmpty").style.display = "none"
  const successMsg = document.getElementById("successMsg")
  successMsg.style.display = "block"
  startCountdown()
  cart = []
  total = 0
})
