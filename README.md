# 🔐 Generator Haseł

Prosty, ładny generator haseł działający w przeglądarce. Generuje silne, losowe hasła z kryptograficznie bezpiecznego źródła (`crypto.getRandomValues`).

## ✨ Funkcje

- 🔒 **Bezpieczne generowanie** — używa `crypto.getRandomValues`, nie `Math.random()`
- 🎚️ **Regulacja długości** — od 6 do 64 znaków
- 🔤 **Wybór znaków** — wielkie/małe litery, cyfry, znaki specjalne
- 📊 **Wskaźnik siły hasła** — na podstawie entropii (bitów)
- 📋 **Kopiowanie jednym kliknięciem**
- 🎨 **Nowoczesny design** — ciemny motyw, glassmorphism, animowane tło
- 📱 **Responsywność** — działa na telefonie i komputerze
- 🌐 **W 100% lokalnie** — nic nie jest wysyłane na serwer

## 🚀 Demo

Otwórz `index.html` w przeglądarce lub wejdź na GitHub Pages:
`https://twoj-nick.github.io/generator-hasel/`

## 🛠️ Uruchomienie lokalne

```bash
git clone https://github.com/twoj-nick/generator-hasel.git
cd generator-hasel
# Otwórz index.html w przeglądarce