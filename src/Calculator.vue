<script setup>
import { ref } from 'vue'

const display = ref('0')
const previousValue = ref('')
const operator = ref('')
const waitingForNewNumber = ref(false)

const numbers = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0']
const operators = [
  { key: '/', label: '÷' },
  { key: '*', label: '×' },
  { key: '-', label: '-' },
  { key: '+', label: '+' }
]

const pressNumber = (num) => {
  if (waitingForNewNumber.value) {
    display.value = num
    waitingForNewNumber.value = false
  } else {
    display.value = display.value === '0' ? num : display.value + num
  }
}

const pressOperator = (op) => {
  const current = parseFloat(display.value)

  if (previousValue.value !== '' && operator.value && !waitingForNewNumber.value) {
    const result = calculate(previousValue.value, current, operator.value)
    display.value = String(result)
    previousValue.value = result
  } else {
    previousValue.value = current
  }

  operator.value = op
  waitingForNewNumber.value = true
}

const calculate = (a, b, op) => {
  switch (op) {
    case '+': return a + b
    case '-': return a - b
    case '*': return a * b
    case '/': return b !== 0 ? a / b : 'Error'
    default: return b
  }
}

const pressEqual = () => {
  if (previousValue.value === '' || operator.value === '') return

  const current = parseFloat(display.value)
  const result = calculate(previousValue.value, current, operator.value)
  display.value = String(result)

  previousValue.value = ''
  operator.value = ''
  waitingForNewNumber.value = true
}

const pressClear = () => {
  display.value = '0'
  previousValue.value = ''
  operator.value = ''
  waitingForNewNumber.value = false
}

const pressDecimal = () => {
  if (waitingForNewNumber.value) {
    display.value = '0.'
    waitingForNewNumber.value = false
  } else if (!display.value.includes('.')) {
    display.value += '.'
  }
}
</script>

<template>
  <div class="calculator">
    <div class="display">{{ display }}</div>
    <div class="buttons">
      <button class="btn btn-operator btn-clear" @click="pressClear">C</button>
      <button class="btn btn-operator" @click="pressOperator('/')">÷</button>
      <button class="btn btn-operator" @click="pressOperator('*')">×</button>
      <button class="btn btn-operator" @click="pressOperator('-')">−</button>

      <button v-for="num in numbers" :key="num" class="btn btn-number" @click="pressNumber(num)">
        {{ num }}
      </button>
      <button class="btn btn-operator" @click="pressOperator('+')">+</button>
      <button class="btn btn-number" @click="pressDecimal">.</button>
      <button class="btn btn-equal" @click="pressEqual">=</button>
    </div>
  </div>
</template>

<style scoped>
.calculator {
  background: #1a1a2e;
  border-radius: 20px;
  padding: 25px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  width: 320px;
}

.display {
  background: #16213e;
  color: #fff;
  font-size: 2.5rem;
  padding: 25px 20px;
  border-radius: 12px;
  text-align: right;
  margin-bottom: 20px;
  font-weight: 300;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  overflow-x: auto;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.btn {
  padding: 20px;
  font-size: 1.4rem;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 500;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

.btn:active {
  transform: translateY(0);
}

.btn-number {
  background: #3a3a5e;
  color: #fff;
}

.btn-number:hover {
  background: #4a4a7e;
}

.btn-operator {
  background: #e94560;
  color: #fff;
}

.btn-operator:hover {
  background: #ff6b6b;
}

.btn-clear {
  background: #ff9f43;
  grid-column: span 1;
}

.btn-clear:hover {
  background: #ffb366;
}

.btn-equal {
  background: #00d9ff;
  color: #1a1a2e;
  grid-column: span 2;
}

.btn-equal:hover {
  background: #00e5ff;
}
</style>
